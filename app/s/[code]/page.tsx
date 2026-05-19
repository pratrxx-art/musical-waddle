import { redirect } from "next/navigation";
export default async function ShortPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  redirect(`/api/r/${code}`);
}
