"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  CheckIcon,
  CircleCheckIcon,
  InfoIcon,
  MinusIcon,
  PlusIcon,
  XIcon,
} from "@/components/icons";
import { buttonClasses, Button } from "@/components/ui/button";
import { BusinessKitMockup } from "@/components/visuals";

const basicFeatures = [
  "Manual queue updates",
  "Sell Q Skip passes",
  "Customer messaging",
  "Standard support",
];

const proFeatures = [
  "Everything in Basic",
  "1 Sensor included",
  "Auto queue updates",
  "Smart pricing suggestions",
  "Priority map visibility",
  "Faster payouts",
  "Priority support",
];

function PlanCard({
  action,
  features,
  name,
  price,
}: {
  action: ReactNode;
  features: string[];
  name: string;
  price: React.ReactNode;
}) {
  return (
    <article className="flex min-h-[620px] flex-col rounded-[14px] bg-white p-8 soft-shadow">
      <h2 className="text-[28px] font-bold text-[#222]">{name}</h2>
      <div className="mt-5 flex items-end gap-1 text-primary">
        <span className="text-[64px] font-black leading-none">{price}</span>
        <span className="pb-2 text-[24px] font-black">/mo</span>
      </div>
      <ul className="mt-8 space-y-5 text-[24px] text-[#222]">
        {features.map((feature) => (
          <li className="flex items-center gap-4" key={feature}>
            <CircleCheckIcon className="shrink-0 text-primary" size={24} />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-10">{action}</div>
    </article>
  );
}

export function PlanSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [sensors, setSensors] = useState(2);
  const total = 30 + sensors * 15;

  return (
    <>
      <div className="grid w-full max-w-[1500px] gap-8 md:grid-cols-[1fr_1fr_.78fr]">
        <PlanCard
          action={
            <Link
              href="/business/review"
              className={buttonClasses({ className: "w-full", size: "lg" })}
            >
              Select Basic
            </Link>
          }
          features={basicFeatures}
          name="Basic"
          price={<>&pound;14.99</>}
        />
        <PlanCard
          action={
            <Button
              className="w-full"
              onClick={() => setIsOpen(true)}
              size="lg"
            >
              Select Pro
            </Button>
          }
          features={proFeatures}
          name="Pro"
          price={<>&pound;29.99</>}
        />
        <BusinessKitMockup />
      </div>

      {isOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/35 p-4">
          <div className="max-h-[94vh] w-full max-w-[640px] overflow-auto rounded-[16px] border border-line bg-white p-6 shadow-2xl md:p-8">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[24px] font-black leading-tight text-[#222] md:text-[30px]">
                  Customize your Pro Plan
                </h2>
                <p className="mt-1.5 text-[15px] text-[#222] md:text-[17px]">
                  Add extra sensors if you need them
                </p>
              </div>
              <button
                aria-label="Close modal"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-[#111] hover:bg-[#F8FAFC]"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                <XIcon size={18} />
              </button>
            </div>

            {/* Info banner */}
            <div className="mt-5 flex gap-3 rounded-[10px] bg-[#E8F4FF] p-4 text-[#295A8B]">
              <InfoIcon className="mt-0.5 shrink-0 text-primary" size={18} />
              <p className="text-[14px] leading-relaxed md:text-[15px]">
                Pro comes with 1 sensor included. Add more sensors to cover
                larger venues — each one auto-tracks queue activity in a
                different area.
              </p>
            </div>

            {/* Sensor counter */}
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-wide text-review">
              How many extra sensors do you need?
            </p>
            <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#F4F4F5] p-4">
              <div>
                <h3 className="text-[16px] font-black text-title">
                  Extra sensors
                </h3>
                <p className="mt-0.5 text-[13px] text-review">
                  £15/month each · added to subscription
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  aria-label="Decrease extra sensors"
                  className="grid h-10 w-10 place-items-center rounded-[8px] border border-line bg-white text-review disabled:opacity-40"
                  disabled={sensors === 0}
                  onClick={() => setSensors((v) => Math.max(0, v - 1))}
                  type="button"
                >
                  <MinusIcon size={18} />
                </button>
                <span className="min-w-6 text-center text-[24px] font-black text-title">
                  {sensors}
                </span>
                <button
                  aria-label="Increase extra sensors"
                  className="grid h-10 w-10 place-items-center rounded-[8px] bg-primary text-white"
                  onClick={() => setSensors((v) => v + 1)}
                  type="button"
                >
                  <PlusIcon size={18} />
                </button>
              </div>
            </div>

            {/* Plan summary */}
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-wide text-review">
              Your plan
            </p>
            <div className="mt-3 rounded-[10px] border border-line p-4">
              <div className="grid gap-2 text-[14px] text-review">
                <div className="flex justify-between gap-4">
                  <span>Pro plan (1 sensor included)</span>
                  <span className="text-title">£30.00</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>{sensors} x extra sensors</span>
                  <span className="text-title">
                    £{(sensors * 15).toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="my-4 h-px bg-line" />
              <div className="flex items-end justify-between gap-4">
                <span className="text-[16px] font-black text-title">
                  Total monthly
                </span>
                <span className="text-[24px] font-black leading-none text-primary">
                  £{total.toFixed(2)}/mo
                </span>
              </div>
            </div>

            {/* Tip */}
            <div className="mt-4 flex items-start gap-3 rounded-[10px] bg-[#F0EEFF] p-4 text-[13px] text-[#39348D]">
              <span className="font-bold">!</span>
              Not sure how many you need? You can always add or remove sensors
              later from your billing settings.
            </div>

            {/* Actions */}
            <div className="mt-6 grid gap-3 md:grid-cols-[auto_1fr]">
              <Button
                className="h-12 px-6 text-[15px]"
                onClick={() => setIsOpen(false)}
                variant="secondary"
              >
                Cancel
              </Button>
              <Link
                href="/business/review"
                className={buttonClasses({
                  className: "h-12 w-full text-[15px]",
                  size: "lg",
                })}
              >
                Continue with Pro
                <CheckIcon size={18} />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
