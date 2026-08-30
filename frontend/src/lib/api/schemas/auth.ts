import { z } from "zod";
import { IdSchema, IsoDateSchema } from "./common";

export const UserSchema = z.object({
    id: IdSchema,
    name: z.string(),
    email: z.string().email(),
    organization_id: IdSchema.optional(),
    permissions: z.array(z.string()).optional(),
});
export type User = z.infer<typeof UserSchema>;

export const SignInRequestSchema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});
export type SignInRequest = z.infer<typeof SignInRequestSchema>;

export const SignInResponseSchema = z.object({
    access_token: z.string(),
    token_type: z.string(),
    expires_in: z.number(),
    user: UserSchema,
});
export type SignInResponse = z.infer<typeof SignInResponseSchema>;

export const MeResponseSchema = z.object({
    user: UserSchema,
});

export const RefreshResponseSchema = z.object({
    access_token: z.string(),
});
