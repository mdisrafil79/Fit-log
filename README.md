
footer

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#26282d] bg-[#0c0d0f]">
      <div className="container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" aria-label="FitLog home" className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          <span className="font-display text-xl font-bold tracking-wide text-white">
            FIT<span className="text-[#ccff00]">LOG</span>
          </span>
        </Link>
        <p className="text-xs leading-relaxed text-gray-500 sm:text-right">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}
