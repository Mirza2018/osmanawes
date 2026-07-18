"use client";

import { Clock, Ticket, Gift, MapPin, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Clock,
    title: "Live Queue Times",
    description: "See real-time queue estimates",
  },
  {
    icon: Ticket,
    title: "Skip with a Pass",
    description: "Buy a pass and skip the line",
  },
  {
    icon: Gift,
    title: "Earn Rewards",
    description: "Collect points and unlock exclusive offers",
  },
  {
    icon: MapPin,
    title: "Nearby Places",
    description: "Discover restaurants, cafes, events & more near you",
  },
];

function FeatureItem({ icon: Icon, title, description }: Feature) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/95 shadow-sm">
        <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <div className="text-[14px] font-semibold text-white">{title}</div>
        <div className="mt-0.5 text-xs leading-snug text-white/80">
          {description}
        </div>
      </div>
    </div>
  );
}

export default function FeatureHighlights() {
  return (
    <section className="bg-[#7BA9FF]  py-10 sm:px-10 md:py-12">
      <div className=" grid  grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 max-w-[1440px]  mx-auto">
        {FEATURES.map((feature) => (
          <FeatureItem key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
