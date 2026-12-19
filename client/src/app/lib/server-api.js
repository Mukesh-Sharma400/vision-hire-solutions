// Reads public data from the API while a page is prepared on the server

const apiUrl = process.env.API_URL ?? "http://localhost:4000";

// Returns null when there is no such thing
export const serverApi = async (path) => {
  const response = await fetch(`${apiUrl}/api${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`The API answered ${response.status}`);
  return response.json();
};
