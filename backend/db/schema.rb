# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_07_30_100007) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "analytics_snapshots", force: :cascade do |t|
    t.bigint "comments_count", default: 0, null: false
    t.datetime "created_at", null: false
    t.decimal "engagement_rate", precision: 10, scale: 4, default: "0.0", null: false
    t.bigint "followers", default: 0, null: false
    t.bigint "likes", default: 0, null: false
    t.date "metric_date", null: false
    t.bigint "organization_id", null: false
    t.string "platform", null: false
    t.bigint "publication_id"
    t.jsonb "raw", default: {}, null: false
    t.bigint "shares", default: 0, null: false
    t.bigint "social_account_id"
    t.datetime "updated_at", null: false
    t.bigint "views", default: 0, null: false
    t.bigint "watch_time_seconds", default: 0, null: false
    t.index ["organization_id", "platform", "metric_date", "publication_id", "social_account_id"], name: "index_analytics_snapshots_uniqueness", unique: true
    t.index ["organization_id"], name: "index_analytics_snapshots_on_organization_id"
    t.index ["publication_id"], name: "index_analytics_snapshots_on_publication_id"
    t.index ["social_account_id"], name: "index_analytics_snapshots_on_social_account_id"
  end

  create_table "comments", force: :cascade do |t|
    t.string "author_external_id"
    t.string "author_name"
    t.text "body", null: false
    t.datetime "created_at", null: false
    t.string "external_comment_id", null: false
    t.jsonb "metadata", default: {}, null: false
    t.bigint "organization_id", null: false
    t.string "platform", null: false
    t.datetime "posted_at"
    t.bigint "publication_id", null: false
    t.boolean "replied", default: false, null: false
    t.datetime "replied_at"
    t.text "reply_body"
    t.bigint "social_account_id", null: false
    t.datetime "updated_at", null: false
    t.index ["organization_id"], name: "index_comments_on_organization_id"
    t.index ["publication_id"], name: "index_comments_on_publication_id"
    t.index ["social_account_id", "external_comment_id"], name: "index_comments_on_social_account_id_and_external_comment_id", unique: true
    t.index ["social_account_id"], name: "index_comments_on_social_account_id"
  end

  create_table "organization_memberships", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "organization_id", null: false
    t.bigint "permission_id", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["organization_id"], name: "index_organization_memberships_on_organization_id"
    t.index ["permission_id"], name: "index_organization_memberships_on_permission_id"
    t.index ["user_id", "organization_id", "permission_id"], name: "index_org_memberships_on_user_org_permission", unique: true
    t.index ["user_id"], name: "index_organization_memberships_on_user_id"
  end

  create_table "organizations", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.string "slug", null: false
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_organizations_on_slug", unique: true
  end

  create_table "permissions", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "description"
    t.string "key", null: false
    t.datetime "updated_at", null: false
    t.index ["key"], name: "index_permissions_on_key", unique: true
  end

  create_table "publications", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.text "description"
    t.text "error_message"
    t.string "external_publication_id"
    t.jsonb "metadata", default: {}, null: false
    t.bigint "organization_id", null: false
    t.string "platform", null: false
    t.datetime "published_at"
    t.bigint "social_account_id", null: false
    t.bigint "social_channel_id"
    t.string "status", default: "pending", null: false
    t.string "title"
    t.datetime "updated_at", null: false
    t.bigint "video_id", null: false
    t.index ["organization_id", "status"], name: "index_publications_on_organization_id_and_status"
    t.index ["organization_id"], name: "index_publications_on_organization_id"
    t.index ["social_account_id"], name: "index_publications_on_social_account_id"
    t.index ["social_channel_id"], name: "index_publications_on_social_channel_id"
    t.index ["video_id"], name: "index_publications_on_video_id"
  end

  create_table "refresh_tokens", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "expires_at", null: false
    t.string "jti"
    t.datetime "revoked_at"
    t.string "token_digest", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["jti"], name: "index_refresh_tokens_on_jti"
    t.index ["token_digest"], name: "index_refresh_tokens_on_token_digest", unique: true
    t.index ["user_id"], name: "index_refresh_tokens_on_user_id"
  end

  create_table "social_accounts", force: :cascade do |t|
    t.text "access_token"
    t.string "account_name", null: false
    t.datetime "created_at", null: false
    t.string "external_account_id"
    t.jsonb "metadata", default: {}, null: false
    t.bigint "organization_id", null: false
    t.string "platform", null: false
    t.text "refresh_token"
    t.string "scopes", default: [], null: false, array: true
    t.string "status", default: "connected", null: false
    t.datetime "token_expires_at"
    t.datetime "updated_at", null: false
    t.index ["organization_id", "platform", "external_account_id"], name: "index_social_accounts_on_org_platform_external", unique: true
    t.index ["organization_id"], name: "index_social_accounts_on_organization_id"
  end

  create_table "social_channels", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "external_channel_id"
    t.jsonb "metadata", default: {}, null: false
    t.string "name", null: false
    t.bigint "organization_id", null: false
    t.bigint "social_account_id", null: false
    t.datetime "updated_at", null: false
    t.index ["organization_id"], name: "index_social_channels_on_organization_id"
    t.index ["social_account_id"], name: "index_social_channels_on_social_account_id"
  end

  create_table "storage_cleanup_recommendations", force: :cascade do |t|
    t.string "category", null: false
    t.datetime "created_at", null: false
    t.jsonb "file_ids", default: [], null: false
    t.jsonb "metadata", default: {}, null: false
    t.bigint "organization_id", null: false
    t.string "recommendation", null: false
    t.float "score", default: 0.0, null: false
    t.string "status", default: "pending", null: false
    t.bigint "total_bytes", default: 0, null: false
    t.datetime "updated_at", null: false
    t.index ["organization_id"], name: "index_storage_cleanup_recommendations_on_organization_id"
  end

  create_table "storage_files", force: :cascade do |t|
    t.string "bucket", null: false
    t.string "checksum"
    t.datetime "created_at", null: false
    t.string "file_type", null: false
    t.string "filename", null: false
    t.jsonb "metadata", default: {}, null: false
    t.string "mime_type"
    t.string "object_key", null: false
    t.bigint "organization_id", null: false
    t.bigint "size_bytes", default: 0, null: false
    t.string "source", default: "upload"
    t.string "status", default: "ready", null: false
    t.datetime "updated_at", null: false
    t.index ["bucket", "object_key"], name: "index_storage_files_on_bucket_and_object_key", unique: true
    t.index ["checksum"], name: "index_storage_files_on_checksum"
    t.index ["organization_id", "bucket"], name: "index_storage_files_on_organization_id_and_bucket"
    t.index ["organization_id", "status"], name: "index_storage_files_on_organization_id_and_status"
    t.index ["organization_id"], name: "index_storage_files_on_organization_id"
  end

  create_table "storage_lifecycle_rules", force: :cascade do |t|
    t.boolean "auto_apply", default: false, null: false
    t.datetime "created_at", null: false
    t.integer "failed_retention_days", default: 30, null: false
    t.bigint "organization_id", null: false
    t.integer "temporary_retention_days", default: 7, null: false
    t.integer "unused_archive_days", default: 90, null: false
    t.datetime "updated_at", null: false
    t.index ["organization_id"], name: "index_storage_lifecycle_rules_on_organization_id", unique: true
  end

  create_table "storage_usages", force: :cascade do |t|
    t.bigint "audio_bytes", default: 0, null: false
    t.datetime "created_at", null: false
    t.integer "file_count", default: 0, null: false
    t.bigint "image_bytes", default: 0, null: false
    t.bigint "organization_id", null: false
    t.bigint "subtitle_bytes", default: 0, null: false
    t.bigint "temporary_bytes", default: 0, null: false
    t.bigint "thumbnail_bytes", default: 0, null: false
    t.bigint "total_bytes", default: 0, null: false
    t.datetime "updated_at", null: false
    t.bigint "video_bytes", default: 0, null: false
    t.index ["organization_id"], name: "index_storage_usages_on_organization_id", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "current_sign_in_at"
    t.string "current_sign_in_ip"
    t.string "email", default: "", null: false
    t.string "encrypted_password", default: "", null: false
    t.datetime "last_sign_in_at"
    t.string "last_sign_in_ip"
    t.string "name", null: false
    t.bigint "organization_id", null: false
    t.datetime "reset_password_sent_at"
    t.string "reset_password_token"
    t.integer "sign_in_count", default: 0, null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["organization_id"], name: "index_users_on_organization_id"
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
  end

  create_table "video_generation_jobs", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.text "error_message"
    t.datetime "finished_at"
    t.bigint "organization_id", null: false
    t.jsonb "request_payload", default: {}, null: false
    t.jsonb "result_payload", default: {}, null: false
    t.datetime "started_at"
    t.string "status", default: "queued", null: false
    t.datetime "updated_at", null: false
    t.bigint "video_id", null: false
    t.index ["organization_id"], name: "index_video_generation_jobs_on_organization_id"
    t.index ["video_id"], name: "index_video_generation_jobs_on_video_id"
  end

  create_table "videos", force: :cascade do |t|
    t.string "category"
    t.datetime "created_at", null: false
    t.text "description"
    t.text "error_message"
    t.string "generation_job_id"
    t.string "language"
    t.bigint "organization_id", null: false
    t.datetime "published_at"
    t.text "script"
    t.jsonb "seo_metadata", default: {}, null: false
    t.string "status", default: "draft", null: false
    t.bigint "storage_file_id"
    t.jsonb "storyboard", default: {}, null: false
    t.string "style"
    t.string "tags", default: [], null: false, array: true
    t.bigint "thumbnail_storage_file_id"
    t.string "title", null: false
    t.string "topic"
    t.datetime "updated_at", null: false
    t.index ["organization_id", "created_at"], name: "index_videos_on_organization_id_and_created_at"
    t.index ["organization_id", "status"], name: "index_videos_on_organization_id_and_status"
    t.index ["organization_id"], name: "index_videos_on_organization_id"
    t.index ["storage_file_id"], name: "index_videos_on_storage_file_id"
    t.index ["thumbnail_storage_file_id"], name: "index_videos_on_thumbnail_storage_file_id"
  end

  add_foreign_key "analytics_snapshots", "organizations"
  add_foreign_key "analytics_snapshots", "publications"
  add_foreign_key "analytics_snapshots", "social_accounts"
  add_foreign_key "comments", "organizations"
  add_foreign_key "comments", "publications"
  add_foreign_key "comments", "social_accounts"
  add_foreign_key "organization_memberships", "organizations"
  add_foreign_key "organization_memberships", "permissions"
  add_foreign_key "organization_memberships", "users"
  add_foreign_key "publications", "organizations"
  add_foreign_key "publications", "social_accounts"
  add_foreign_key "publications", "social_channels"
  add_foreign_key "publications", "videos"
  add_foreign_key "refresh_tokens", "users"
  add_foreign_key "social_accounts", "organizations"
  add_foreign_key "social_channels", "organizations"
  add_foreign_key "social_channels", "social_accounts"
  add_foreign_key "storage_cleanup_recommendations", "organizations"
  add_foreign_key "storage_files", "organizations"
  add_foreign_key "storage_lifecycle_rules", "organizations"
  add_foreign_key "storage_usages", "organizations"
  add_foreign_key "users", "organizations"
  add_foreign_key "video_generation_jobs", "organizations"
  add_foreign_key "video_generation_jobs", "videos"
  add_foreign_key "videos", "organizations"
  add_foreign_key "videos", "storage_files"
  add_foreign_key "videos", "storage_files", column: "thumbnail_storage_file_id"
end
