import { api } from "./client";
import {
    MeResponseSchema,
    SignInRequestSchema,
    SignInResponseSchema,
    type SignInRequest,
    type User,
} from "./schemas/auth";
import { tokenStore } from "@/lib/auth/token-store";

export type { User, SignInRequest } from "./schemas/auth";
export { SignInRequestSchema, UserSchema } from "./schemas/auth";

export async function signIn(credentials: SignInRequest): Promise<User> {
    const input = SignInRequestSchema.parse(credentials);
    const data = await api.post("/auth/sign_in", SignInResponseSchema, input, "auth sign in");
    tokenStore.set(data.access_token);
    return data.user;
}

export async function signOut(): Promise<void> {
    try {
        await api.delete("/auth/sign_out");
    } finally {
        tokenStore.clear();
    }
}

export async function getMe(): Promise<User> {
    const data = await api.get("/auth/me", MeResponseSchema, "auth me");
    return data.user;
}
