import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { QLogo } from "@/components/q-logo";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { AllImages } from "@/asset/Images/AllImages";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/for-business", label: "For Business" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:px-20">
        <Link href="/" aria-label="Q Skip home">
          {/* <QLogo markClassName="h-11 w-11" /> */}
          <Image src={AllImages.logo} alt="Q Skip" className="size-14" />
        </Link>
        <nav className="hidden items-center gap-8 text-[16px] font-semibold text-[#555] md:flex">
          {navItems.map((item) => (
            <Link
              className={cn(
                "transition hover:text-primary",
                active === item.href && "text-primary",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/business/signup"
          className={buttonClasses({ size: "sm", className: "min-w-36" })}
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}
