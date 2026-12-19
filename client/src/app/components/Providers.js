"use client";

import styled from "styled-components";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Toast from "./Toast";
import { api } from "@/app/lib/api";

const AuthContext = createContext(null);
const ToastContext = createContext(null);

// { user, isLoading, setUser, logout }. `user` is null when nobody is logged in.
export const useAuth = () => useContext(AuthContext);

// Call the result with a message to show it for a few seconds
export const useToast = () => useContext(ToastContext);

// Where each kind of account goes after logging in
export const DASHBOARDS = {
  seeker: "/account",
  company: "/company",
  admin: "/admin",
};

export default function Providers({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const timer = useRef(null);

  const showToast = useCallback((message) => {
    clearTimeout(timer.current);
    setToast({ visible: true, message });
    timer.current = setTimeout(
      () => setToast({ visible: false, message: "" }),
      4000
    );
  }, []);

  useEffect(() => {
    api("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const auth = useMemo(
    () => ({
      user,
      isLoading,
      setUser,
      logout: async () => {
        await api("/auth/logout", { method: "POST" });
        setUser(null);
      },
    }),
    [user, isLoading]
  );

  return (
    <AuthContext.Provider value={auth}>
      <ToastContext.Provider value={showToast}>
        {children}
        <ToastWrapper $visible={toast.visible} role="status">
          {toast.message && <Toast message={toast.message} />}
        </ToastWrapper>
      </ToastContext.Provider>
    </AuthContext.Provider>
  );
}

const ToastWrapper = styled.div`
  position: fixed;
  top: ${(props) => (props.$visible ? "10%" : "-20%")};
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
`;
