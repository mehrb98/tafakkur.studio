import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    PlatformCommentListSchema,
    PlatformCommentSchema,
    ReplyCommentInputSchema,
    type PlatformComment,
    type ReplyCommentInput,
} from "./schemas/comments";

export type { PlatformComment, ReplyCommentInput } from "./schemas/comments";
export { PlatformCommentSchema, ReplyCommentInputSchema } from "./schemas/comments";

export const commentsApi = {
    list: (): Promise<PlatformComment[]> =>
        api.get("/comments", PlatformCommentListSchema, "comments list"),
    sync: (publication_id: Id): Promise<void> =>
        api.postVoid("/comments/sync", { publication_id }),
    reply: (id: Id, input: ReplyCommentInput): Promise<PlatformComment> =>
        api.post(
            `/comments/${id}/reply`,
            PlatformCommentSchema,
            ReplyCommentInputSchema.parse(input),
            "comment reply",
        ),
};
