"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
const FranchiseModal = dynamic(() => import("./FranchiseModal"), { ssr: false });
import { useLocale } from "./LocaleProvider";

const DEFAULT_CLASS =
  "group inline-flex items-center gap-2.5 rounded-full bg-sky-600 border-2 border-yellow-400 px-8 py-4 text-sm font-black uppercase tracking-wider text-white shadow-xl shadow-sky-600/30 transition hover:-translate-y-0.5 hover:bg-sky-700";

export default function EnquiryButton({ label, className = DEFAULT_CLASS }: { label?: string; className?: string }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label ?? t.home.cta.getDetails}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
      <FranchiseModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
