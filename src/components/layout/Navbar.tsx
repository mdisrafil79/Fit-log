"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import useFitLog from "@/hooks/useFitLog";

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = useFitLog();

  const isHome = pathname === "/";
  const isPlan = pathname === "/my-plan";

  return (
    <header className="sticky top-0 z-50 border-b border-[#26282d] bg-[#0c0d0f]/95 backdrop-blur-md">
      <div className="container">
        <nav className="flex min-h-[76px] items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="FitLog"
              width={140}
              height={44}
              className="h-11 w-auto"
              priority
            />
            <span className="font-display text-2xl font-bold tracking-wide text-white">
              FIT<span className="text-[#ccff00]">LOG</span>
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/"
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isHome
                  ? "bg-[#ccff00] text-black"
                  : "text-gray-400 hover:bg-[#1c1c1c] hover:text-white"
              }`}
            >
              Workout
            </Link>

            <Link
              href="/my-plan"
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isPlan
                  ? "bg-[#ccff00] text-black"
                  : "text-gray-400 hover:bg-[#1c1c1c] hover:text-white"
              }`}
            >
              My Plan
            </Link>
          </div>

          {/* Right side badges */}
          <div className="flex items-center gap-2">
            <Link
              href="/my-plan"
              className="flex items-center gap-2 rounded-full bg-[#ccff00] px-3 py-1.5 text-xs font-bold text-black transition hover:opacity-80"
            >
              <span>Plan</span>
              <span>{plan.length}</span>
            </Link>

            <Link
              href="/my-plan"
              className="flex items-center gap-2 rounded-full border border-[#414141] px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#ccff00]"
            >
              <span>Saved</span>
              <span>{saved.length}</span>
            </Link>

            {/* Mobile menu shortcut */}
            <Link
              href="/my-plan"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#333] text-white sm:hidden"
              aria-label="Open My Plan"
            >
              <Menu size={18} />
            </Link>
          </div>
        </nav>

        {/* Mobile navigation */}
        <div className="flex gap-2 pb-3 sm:hidden">
          <Link
            href="/"
            className={`flex-1 rounded-lg px-3 py-2 text-center text-sm font-semibold ${
              isHome
                ? "bg-[#ccff00] text-black"
                : "bg-[#1c1c1c] text-gray-400"
            }`}
          >
            Workout
          </Link>

          <Link
            href="/my-plan"
            className={`flex-1 rounded-lg px-3 py-2 text-center text-sm font-semibold ${
              isPlan
                ? "bg-[#ccff00] text-black"
                : "bg-[#1c1c1c] text-gray-400"
            }`}
          >
            My Plan
          </Link>
        </div>
      </div>
    </header>
  );
}