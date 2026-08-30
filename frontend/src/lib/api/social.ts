import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    ConnectSocialAccountSchema,
    SocialAccountListSchema,
    SocialAccountSchema,
    type ConnectSocialAccountInput,
    type SocialAccount,
} from "./schemas/social";

export type { SocialAccount, SocialPlatform, ConnectSocialAccountInput } from "./schemas/social";
export {
    ConnectSocialAccountSchema,
    SOCIAL_PLATFORMS,
    SocialAccountSchema,
    SocialPlatformSchema,
} from "./schemas/social";

export const socialApi = {
    list: (): Promise<SocialAccount[]> =>
        api.get("/social/accounts", SocialAccountListSchema, "social accounts"),
    connect: (input: ConnectSocialAccountInput): Promise<SocialAccount> =>
        api.post(
            "/social/accounts",
            SocialAccountSchema,
            ConnectSocialAccountSchema.parse(input),
            "social connect",
        ),
    disconnect: (id: Id): Promise<void> => api.delete(`/social/accounts/${id}`),
    refresh: (id: Id): Promise<SocialAccount> =>
        api.post(`/social/accounts/${id}/refresh`, SocialAccountSchema, {}, "social refresh"),
};
