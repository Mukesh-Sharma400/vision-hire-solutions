import { useState } from "react";
import { useToast } from "@/app/components/Providers";
import { api } from "./api";

// For forms: sends a change and keeps track of progress and field errors.
// Returns the answer, or undefined if it failed.
export const useSave = () => {
  const showToast = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [fields, setFields] = useState({});

  const save = async (method, path, body, message) => {
    setIsSaving(true);
    setFields({});
    try {
      const data = await api(path, { method, body });
      showToast(message);
      return data ?? {};
    } catch (error) {
      setFields(error.fields ?? {});
      showToast(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return { save, isSaving, fields };
};

// Splits what was typed in a box into a list, leaving out blanks
export const toList = (text, separator) =>
  text
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);
