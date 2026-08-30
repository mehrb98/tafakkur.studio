import { z } from "zod";
import { IdSchema, IsoDateSchema, JsonObjectSchema } from "./common";

export const PlatformCommentSchema = z.object({
    id: IdSchema,
    publication_id: IdSchema,
    social_account_id: IdSchema.nullable().optional(),
    platform: z.string().nullable().optional(),
    external_comment_id: z.string().nullable().optional(),
    author_name: z.string().nullable().optional(),
    author_external_id: z.string().nullable().optional(),
    body: z.string(),
    replied: z.boolean(),
    reply_body: z.string().nullable().optional(),
    replied_at: IsoDateSchema.nullable().optional(),
    posted_at: IsoDateSchema.nullable().optional(),
    metadata: JsonObjectSchema.nullable().optional(),
});
export type PlatformComment = z.infer<typeof PlatformCommentSchema>;

export const PlatformCommentListSchema = z.array(PlatformCommentSchema);

export const ReplyCommentInputSchema = z.object({
    body: z.string().min(1, "Enter a reply"),
});
export type ReplyCommentInput = z.infer<typeof ReplyCommentInputSchema>;
