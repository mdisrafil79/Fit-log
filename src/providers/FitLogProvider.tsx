"use client";

import type { ReactNode } from "react";
import { FitLogProvider } from "@/context/FitLogContext";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return <FitLogProvider>{children}</FitLogProvider>;
}