import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

// Loads something from the API and keeps it until `path` changes or `reload` runs
export const useApi = (path) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    api(path)
      .then((result) => {
        if (!isCurrent) return;
        setData(result);
        setError(null);
      })
      .catch((problem) => isCurrent && setError(problem));
    return () => {
      isCurrent = false;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);
  return { data, error, reload };
};
