import { redirect } from "next/navigation";

export default async function LegacyAuthLoginRedirect({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const suffix = params.callbackUrl
    ? `?callbackUrl=${encodeURIComponent(params.callbackUrl)}`
    : "";
  redirect(`/login${suffix}`);
}
