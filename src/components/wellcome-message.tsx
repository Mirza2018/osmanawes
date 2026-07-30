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
import { Layers, LucideIcon, Star, Users, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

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
  title,
  details,
  Logo,
}: {
  title: string;
  details: string;
  Logo: LucideIcon;
}) {
  return (
    <article className="flex  flex-col justify-center items-center rounded-[14px] bg-primary p-8 soft-shadow">
      <div className="flex items-center justify-center size-12 bg-white/20 rounded-full">
        <Logo className="text-white" />
      </div>
      <h1 className=" text-lg font-bold text-white pt-4">{title}</h1>
      <p className="text-sm text-white/80 pt-2">{details}</p>
    </article>
  );
}

export function WellcomeMessage() {

  const [sensors, setSensors] = useState(2);
  const router=useRouter();


  return (
    <div>
      <div className="grid w-full max-w-[1500px] gap-8 md:grid-cols-[1fr_1fr_.78fr]">
        <PlanCard
          title="Get started"
          details="Set up your business and preferences"
          Logo={Zap}
        />
        <PlanCard
          title="Invite your team"
          details="Add team members and manage permissions"
          Logo={Users}
        />
        <PlanCard
          title="Explore features"
          details="Discover all the powerful tools in Q Skip"
          Logo={Layers}
        />
      </div>

      <div  className="flex justify-center items-center  w-full mt-10">
        <Button onClick={()=>router.push("/")} className="px-20 cursor-pointer">Explore</Button>
      </div>
    </div>
  );
}
