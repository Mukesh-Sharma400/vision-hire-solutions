import HomeContent from "./HomeContent";
import { serverApi } from "@/app/lib/server-api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // The rest of the home page is still useful if the jobs can't be loaded
  const jobs = await serverApi("/jobs?sort=trending").catch((error) => {
    console.error(error);
    return null;
  });
  return <HomeContent jobs={jobs?.items.slice(0, 3) ?? []} />;
}
