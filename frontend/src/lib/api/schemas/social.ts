import { z } from "zod";
import { IdSchema, IsoDateSchema, JsonObjectSchema } from "./common";

export const SOCIAL_PLATFORMS = [
    "youtube",
    "tiktok",
    "instagram",
    "linkedin",
    "facebook",
    "x",
] as const;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export const SocialPlatformSchema = z.enum(SOCIAL_PLATFORMS);

export const SocialAccountSchema = z.object({
    id: IdSchema,
    platform: SocialPlatformSchema,
    account_name: z.string(),
    external_account_id: z.string().nullable().optional(),
    token_expires_at: IsoDateSchema.nullable().optional(),
    scopes: z.array(z.string()).nullable().optional(),
    status: z.string().nullable().optional(),
    metadata: JsonObjectSchema.nullable().optional(),
    created_at: IsoDateSchema,
    updated_at: IsoDateSchema.nullable().optional(),
});
export type SocialAccount = z.infer<typeof SocialAccountSchema>;

export const ConnectSocialAccountSchema = z.object({
    platform: SocialPlatformSchema,
    account_name: z.string().min(2, "Enter an account name"),
});
export type ConnectSocialAccountInput = z.infer<typeof ConnectSocialAccountSchema>;

export const SocialAccountListSchema = z.array(SocialAccountSchema);
