import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function AuthShell({
  children,
  className,
  bare = false,
  subtitle,
  title,
}: {
  bare?: boolean;
  children: ReactNode;
  className?: string;
  subtitle?: ReactNode;
  title?: string;
}) {
  return (
    <main className="min-h-screen bg-page px-6 py-10">
      <Link
        className="ml-0 inline-flex items-center gap-3 text-[24px] font-bold text-[#555] md:ml-20"
        href="/"
      >
        <ChevronLeftIcon className="text-[#0B788A]" size={26} />
        Back
      </Link>
      <section className="mx-auto flex min-h-[calc(100vh-120px)] max-w-[1500px] flex-col items-center justify-center py-10">
        {title ? (
          <div className="mb-10 text-center">
            <h1 className="text-[36px] font-black leading-tight text-title md:text-[48px]">
              {title}
            </h1>
            {subtitle ? (
              <div className="mt-3 text-[20px] text-muted md:text-[24px]">
                {subtitle}
              </div>
            ) : null}
          </div>
        ) : null}
        <div
          className={
            bare
              ? cn("w-full", className)
              : cn(
                  "w-full rounded-[18px] border border-line bg-white soft-shadow",
                  className,
                )
          }
        >
          {children}
        </div>
      </section>
    </main>
  );
}
