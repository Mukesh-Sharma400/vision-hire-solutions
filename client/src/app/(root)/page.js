import HomeContent from "./HomeContent";
import { serverApi } from "@/app/lib/server-api";

export const dynamic = "force-dynamic";

// The rest of the home page is still useful if the jobs can't be loaded
const loadJobs = async (sort) => {
  try {
    return (await serverApi(`/jobs?sort=${sort}`)).items;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export default async function HomePage() {
  const [newest, popular] = await Promise.all([
    loadJobs("recent"),
    loadJobs("trending"),
  ]);
  return (
    <HomeContent newest={newest.slice(0, 3)} popular={popular.slice(0, 6)} />
  );
}
