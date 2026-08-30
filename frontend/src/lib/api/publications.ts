import { api } from "./client";
import type { Id } from "./schemas/common";
import {
    CreatePublicationInputSchema,
    PublicationListSchema,
    PublicationSchema,
    type CreatePublicationInput,
    type Publication,
} from "./schemas/publications";

export type { Publication, CreatePublicationInput, PublicationStatus } from "./schemas/publications";
export {
    CreatePublicationInputSchema,
    PUBLICATION_STATUSES,
    PublicationSchema,
} from "./schemas/publications";

export const publicationsApi = {
    list: (): Promise<Publication[]> =>
        api.get("/publications", PublicationListSchema, "publications list"),
    get: (id: Id): Promise<Publication> =>
        api.get(`/publications/${id}`, PublicationSchema, "publication detail"),
    create: (input: CreatePublicationInput): Promise<Publication> =>
        api.post(
            "/publications",
            PublicationSchema,
            CreatePublicationInputSchema.parse(input),
            "publication create",
        ),
};
