import { usePathname, useRouter } from "next/navigation";
import { useAuth, useToast } from "@/app/components/Providers";
import { api } from "./api";

// Saving only makes sense for job seekers, and for visitors, who log in first
export const useSavedJob = (jobId) => {
  const { user, isLoading, setUser } = useAuth();
  const showToast = useToast();
  const router = useRouter();
  const pathName = usePathname();
  const isSaved = Boolean(user?.savedJobs.includes(jobId));

  const toggle = async () => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(pathName)}`);
      return;
    }
    try {
      await api(`/seeker/saved/${jobId}`, {
        method: isSaved ? "DELETE" : "PUT",
      });
      setUser((current) => ({
        ...current,
        savedJobs: isSaved
          ? current.savedJobs.filter((id) => id !== jobId)
          : [...current.savedJobs, jobId],
      }));
      showToast(isSaved ? "Removed from saved jobs" : "Job saved");
    } catch (error) {
      showToast(error.message);
    }
  };

  return {
    canSave: !isLoading && (!user || user.role === "seeker"),
    isSaved,
    toggle,
  };
};
