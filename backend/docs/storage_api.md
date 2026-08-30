# Storage API

Base path: `/api/v1`  
Auth: `Authorization: Bearer <access_token>`  
Refresh: httpOnly cookie `refresh_token` on path `/api/v1/auth`

Envelope:

```json
{ "data": { } }
{ "data": { }, "meta": { } }
{ "error": { "code": "...", "message": "...", "details": [] } }
```

## Auth

| Method | Path | Interactor | Notes |
|--------|------|------------|-------|
| POST | `/auth/sign_in` | `Auth::Login` | Body: `{ email, password }` |
| DELETE | `/auth/sign_out` | `Auth::Logout` | Revokes access jti + refresh |
| POST | `/auth/refresh` | `Auth::RefreshToken` | Cookie-based rotation |
| GET | `/auth/me` | `Users::ShowProfile` | User + permissions |

## Storage endpoints

| Method | Path | Interactor / Organizer | Permission |
|--------|------|------------------------|------------|
| GET | `/storage/overview` | `Storage::ComputeUsage` | `storage.view` |
| GET | `/storage/files` | `Storage::ListFiles` | `storage.view` |
| POST | `/storage/files` | `Storage::Upload` | `storage.upload` |
| POST | `/storage/files/:id/signed_url` | `Storage::GenerateSignedUrl` | `storage.view` |
| POST | `/storage/files/:id/archive` | `Storage::Archive` | `storage.manage` |
| POST | `/storage/files/:id/restore` | `Storage::Restore` | `storage.manage` |
| PATCH | `/storage/files/:id` | `Storage::Rename` | `storage.manage` |
| DELETE | `/storage/files/:id` | `Storage::Delete` | `storage.delete` |
| GET | `/storage/buckets` | `Storage::ListBuckets` | `storage.view` |
| GET | `/storage/usage` | `Storage::ComputeUsage` | `storage.view` |
| GET | `/storage/cleanup/recommendations` | `Storage::RunCleanupAnalysis` | `storage.manage` |
| POST | `/storage/cleanup/execute` | `Storage::Cleanup` | `storage.delete` |
| GET | `/storage/settings/lifecycle` | `Storage::ShowLifecycleRules` | `storage.manage` |
| PATCH | `/storage/settings/lifecycle` | `Storage::UpdateLifecycleRules` | `storage.manage` |

### Upload

`multipart/form-data` with fields:

- `file` — binary
- `type` — `video` \| `image` \| `audio` \| `subtitle` \| `thumbnail` \| `temporary`
- `source` — optional (`upload` \| `ai_render` \| `publish`)

### List files query params

`q`, `file_type`, `status`, `bucket`, `sort` (`created_at`\|`size_bytes`\|`filename`), `direction`, `page`, `per_page`

Response:

```json
{
  "data": {
    "files": [{ "id": 1, "filename": "...", "size_bytes": 123, "size": 123, "status": "ready" }],
    "meta": { "page": 1, "per_page": 25, "total": 10, "total_pages": 1 }
  }
}
```

### Cleanup execute

```json
{ "file_ids": [1, 2], "action": "delete" }
```

`action` is `delete` or `archive`. Analysis never auto-deletes; execute is always explicit.

## Interactor contracts

### `Storage::Upload`

**In:** `organization`, `file`, `type`, optional `source`  
**Out:** `storage_file`  
Uses `StorageKeyBuilder`, `StorageBucketResolver`, `Minio::Client#put_object`.

### `Storage::RunCleanupAnalysis` (Organizer)

```text
DetectDuplicates → DetectUnusedRenders → DetectStaleTemporaryFiles
  → ScoreCleanupCandidates → BuildRecommendation
```

**In:** `organization`  
**Out:** `recommendations` (persisted `StorageCleanupRecommendation` rows)

### `Storage::Cleanup`

**In:** `organization`, `file_ids`, `action`, optional `recommendation_ids`  
**Out:** `files`

### `Minio::Client`

Low-level only: `put_object`, `delete_object`, `copy_object`, `stat_object`, `list_objects`, `presigned_get_url`. No business rules.

## Jobs

- `StorageCleanupAnalysisJob` → `Storage::RunCleanupAnalysis`
- `StorageLifecycleJob` (cron 03:00) → analysis; auto-apply cleanup only when `auto_apply` is true
