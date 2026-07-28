import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { AllImages } from "@/asset/Images/AllImages";

export function AuthShell({
  children,
  className,
  bare = false,
  subtitle,
  title,
  backGround,
}: {
  bare?: boolean;
  children: ReactNode;
  className?: string;
  subtitle?: ReactNode;
  title?: string;
  backGround?: string | any;
}) {
  return (
    <main
      style={{
        backgroundImage: `url(${backGround?.src || AllImages.signIn.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="min-h-screen bg-page px-6 py-10"
    >
      {/* <Link
        className="ml-0 inline-flex items-center gap-3 text-[24px] font-bold text-[#555] md:ml-20"
        href="/"
      >
        <ChevronLeftIcon className="text-[#0B788A]" size={26} />
        Back
      </Link> */}
      <section className="mx-auto flex min-h-[calc(100vh-120px)] max-w-[1500px] flex-col items-center justify-center">
        {title ? (
          <div className="mb-10 text-center">
            <h1 className="text-[36px] font-black leading-tight text-white md:text-[48px]">
              {title}
            </h1>
            {subtitle ? (
              <div className="mt-3 text-white text-lg">{subtitle}</div>
            ) : null}
          </div>
        ) : null}
        <div
          className={
            bare
              ? cn("w-full", className)
              : cn(
                  "",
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
