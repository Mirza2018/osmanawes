"use client";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { AllImages } from "@/asset/Images/AllImages";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
// import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, UploadCloud } from "lucide-react";
import { useState } from "react";

type StepStatus = "complete" | "active" | "pending";

interface Step {
  label: string;
  description?: string;
  date?: string;
  status: StepStatus;
  action?: React.ReactNode;
}

const steps: Step[] = [
  {
    label: "Application Received",
    description: "Your application has been received.",
    date: "12 May 2024",
    status: "complete",
  },
  {
    label: "Under Review",
    description: "Our team is reviewing your application.",
    date: "13 May 2024",
    status: "complete",
  },
  {
    label: "More Information Required",
    description: "Please upload your business licence.",
    date: "14 May 2024",
    status: "active",
  },
  { label: "Approved", status: "pending" },
  { label: "Equipment Preparing", status: "pending" },
  { label: "Equipment Shipped", status: "pending" },
  { label: "Activated", status: "pending" },
];

function StepIcon({ status }: { status: StepStatus }) {
  if (status === "complete") {
    return (
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white flex-shrink-0">
        <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-400 text-white flex-shrink-0">
        <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-200 bg-white flex-shrink-0" />
  );
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/for-business", label: "For Business" },
];

export function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[#D9DCE0] backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-360 items-center justify-between px-6 md:px-20">
        <Link href="/" aria-label="Q Skip home">
          {/* <QLogo markClassName="h-11 w-11" /> */}
          <Image src={AllImages.logo} alt="Q Skip" className="size-14" />
        </Link>
        <nav className="hidden items-center gap-8 text-[16px] font-semibold  md:flex">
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
        <div className=" flex gap-2">
          <div
            className="cursor-pointer"
            onClick={() => setOpen(true)}
            role="button"
            aria-label="View application status"
          >
            <Avatar size="lg">
              <AvatarImage
                src="https://github.com/Mirza2018.png"
                alt="@shadcn"
                className="grayscale"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <Link
            href="/business/signup"
            className={buttonClasses({ size: "sm", className: "min-w-36" })}
          >
            Get Started
          </Link>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-sm rounded-2xl p-6 bg-white border-0">
            <DialogHeader className="mb-4 mt-4">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg font-bold text-gray-900">
                  Application Status
                </DialogTitle>
                <span className="text-sm text-gray-400 font-medium">
                  ID: #QS-78291
                </span>
              </div>
            </DialogHeader>

            <ol className="relative flex flex-col gap-0">
              {steps.map((step, i) => {
                const isLast = i === steps.length - 1;
                const isPending = step.status === "pending";

                return (
                  <li key={step.label} className="flex gap-3">
                    {/* Icon + connector line */}
                    <div className="flex flex-col items-center">
                      <StepIcon status={step.status} />
                      {!isLast && (
                        <span
                          className={`w-px flex-1 my-1 ${
                            step.status === "complete"
                              ? "bg-green-400"
                              : "bg-gray-200"
                          }`}
                          style={{ minHeight: "20px" }}
                        />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-4 flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-sm font-semibold leading-snug ${
                            isPending ? "text-gray-400" : "text-gray-800"
                          }`}
                        >
                          {step.label}
                        </span>
                        {step.date && (
                          <span className="text-xs text-gray-400 whitespace-nowrap pt-0.5">
                            {step.date}
                          </span>
                        )}
                      </div>

                      {step.description && (
                        <>
                          <p
                            className={`text-xs mt-0.5 ${
                              step.status === "active"
                                ? "text-amber-500"
                                : "text-gray-400"
                            }`}
                          >
                            {step.description}
                          </p>
                          <p
                            className={`text-xs mt-0.5 ${
                              step.status === "active"
                                ? "text-amber-500"
                                : "text-gray-400"
                            }`}
                          >
                            {step.description}
                          </p>
                        </>
                      )}

                      {step.status === "active" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 text-xs font-medium border-gray-300 bg-white hover:bg-gray-50 rounded-lg px-3 py-1.5 h-auto gap-1.5"
                        >
                          <UploadCloud className="w-3.5 h-3.5 text-gray-500" />
                          Upload Documents
                        </Button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
