"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface ContactPrefill {
  email: string;
  setEmail: (email: string) => void;
}

const PrefillContext = createContext<ContactPrefill | null>(null);

/** Shares the email typed in the hero with the project brief form further down. */
export function ContactPrefillProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState("");
  const value = useMemo(() => ({ email, setEmail }), [email]);
  return <PrefillContext.Provider value={value}>{children}</PrefillContext.Provider>;
}

export function useContactPrefill(): ContactPrefill {
  const ctx = useContext(PrefillContext);
  if (!ctx) throw new Error("useContactPrefill must be used inside ContactPrefillProvider");
  return ctx;
}
