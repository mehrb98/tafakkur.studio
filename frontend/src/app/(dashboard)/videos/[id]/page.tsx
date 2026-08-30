import { VideoDetailPage } from "@/features/videos/VideosPages";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <VideoDetailPage id={id} />; }
