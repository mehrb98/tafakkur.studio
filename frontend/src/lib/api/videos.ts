import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    GenerateVideoInputSchema,
    UpdateVideoInputSchema,
    VideoListSchema,
    VideoSchema,
    type GenerateVideoInput,
    type UpdateVideoInput,
    type Video,
} from "./schemas/videos";

export type { Video, GenerateVideoInput, UpdateVideoInput, VideoStatus } from "./schemas/videos";
export {
    GenerateVideoInputSchema,
    UpdateVideoInputSchema,
    VIDEO_STATUSES,
    VideoSchema,
    VideoStatusSchema,
} from "./schemas/videos";

export const videosApi = {
    list: (): Promise<Video[]> => api.get("/videos", VideoListSchema, "videos list"),
    get: (id: Id): Promise<Video> => api.get(`/videos/${id}`, VideoSchema, "video detail"),
    generate: (input: GenerateVideoInput): Promise<Video> =>
        api.post(
            "/videos/generate",
            VideoSchema,
            GenerateVideoInputSchema.parse(input),
            "video generate",
        ),
    update: (id: Id, input: UpdateVideoInput): Promise<Video> =>
        api.patch(
            `/videos/${id}`,
            VideoSchema,
            UpdateVideoInputSchema.parse(input),
            "video update",
        ),
    archive: (id: Id): Promise<Video> => api.post(`/videos/${id}/archive`, VideoSchema, {}, "video archive"),
    restore: (id: Id): Promise<Video> => api.post(`/videos/${id}/restore`, VideoSchema, {}, "video restore"),
    remove: (id: Id): Promise<void> => api.delete(`/videos/${id}`),
};
