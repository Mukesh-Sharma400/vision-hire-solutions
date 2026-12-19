// Calls the API from the browser. Throws an error whose `message` can be shown to
// the visitor, and whose `fields` says what is wrong with each form field.
export const api = async (path, { method = "GET", body } = {}) => {
  const isFile = body instanceof FormData;
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body && !isFile ? { "Content-Type": "application/json" } : {},
      body: isFile ? body : body && JSON.stringify(body),
    });
  } catch {
    throw new Error("No connection. Please check your internet and try again.");
  }
  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const error = new Error(
      data?.message ?? "Something went wrong. Please try again.",
    );
    error.status = response.status;
    error.fields = data?.fields ?? {};
    throw error;
  }
  return data;
};
