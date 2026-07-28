import { AllImages } from "@/asset/Images/AllImages";
import HeroSection from "@/components/HeroSection";
import { CircleCheckIcon, StarIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import {
  Building,
  ChevronRightIcon,
  Cpu,
  LucideIcon,
  MapPin,
  Star,
  Ticket,
  User,
  Zap,
} from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type Venue = [
  string, // venue
  number, // rating
  number, // distance
  StaticImageData | string, // image
];
const steps = [
  [
    "Find a venue",
    "Open the app and see live wait times on the map. Green means short, red means long.",
    MapPin,
  ],
  [
    "Find a venue",
    "Join the free queue and track your position, or buy a Q Skip pass and walk straight in.",
    Ticket,
  ],
  [
    "Earn as you go",
    "Every visit earns you points. Subscribers unlock rewards, discounts, and perks.",
    Star,
  ],
];
type Step2 = [string, LucideIcon];
const steps2: Step2[] = [
  ["Skip the queue", Zap],
  ["Exclusive discounts", Ticket],
  ["Earn rewards points", Star],
  ["Instant digital code", MapPin],
];



type FeatureCard = {
  icon: LucideIcon;
  color: string;
  title: string;
  items: string[];
};

const featureCards: FeatureCard[] = [
  {
    icon: User,
    color: "#75B3FF",
    title: "For Customers",
    items: [
      "Customer education",
      "Queue discovery",
      "Pass purchasing",
      "Rewards & points",
    ],
  },
  {
    icon: Building,
    color: "#F59E0B",
    title: "For Businesses",
    items: [
      "Onboarding system",
      "Subscription management",
      "Operational tools",
      "Analytics & finance",
    ],
  },
  {
    icon: Cpu,
    color: "#22C55E",
    title: "The Technology",
    items: [
      "Real-time queue engine",
      "Sensor integration",
      "GPS validation",
      "Live status monitoring",
    ],
  },
];
const testimonials = [
  '"Saved me 45 minutes at my favourite restaurant."',
  '"We\'ve added a whole new revenue stream overnight."',
  '"The dashboard is incredibly easy to use."',
];

const venues: Venue[] = [
  ["Burger House", 4.8, 1.2, AllImages.burger],
  ["Night Club X", 4.5, 1.2, AllImages.burger],
  ["The Taco Stand", 4.8, 0.3, AllImages.burger],
  ["Coffee Roasters", 4.8, 1.2, AllImages.burger],
  ["Burger House", 4.8, 1.5, AllImages.burger],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-page">
      <SiteHeader active="/" />

      {/* <section className="bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-360 overflow-hidden md:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col justify-center px-8 py-20 md:px-24">
            <p className="section-eyebrow mb-4">Live queue times, near you</p>
            <h1 className="max-w-xl text-[44px] font-black leading-none text-primary md:text-[72px]">
              Just Q Skip It !!!
            </h1>
            <p className="mt-6 max-w-lg text-[18px] leading-8 text-muted">
              Q Skip shows you real wait times at restaurants, bars, clubs and
              venues near you before you even leave home.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/business/signup"
                className={buttonClasses({ size: "md", className: "min-w-90" })}
              >
                Apply For Business
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-start gap-3">
              <a href="#" className="">
                <Image
                  src={AllImages.appleIcon}
                  alt="Download on the App Store"
                  className="w-40"
                />
              </a>
              <a href="#" className="">
                <Image
                  src={AllImages.googleIcon}
                  alt="Download on the App Store"
                  className="w-46"
                />
              </a>
            </div>
          </div>
          <HeroMap />
        </div>
      </section> */}

      <HeroSection />

      {/* <section className="bg-white py-10">
        <div className="container-q text-center">
          <p className="mb-6  font-medium text-muted">
            Official partner of these companies
          </p>
          <div className="grid grid-cols-2 items-center gap-8 md:grid-cols-5">
            {partners.map((partner, index) => (
              <div className=" font-black text-primary/80" key={index + 1}>
                <Image className="w-36" src={partner} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="container-q py-16 text-center">
        <p className="section-eyebrow">How it works</p>
        <h2 className="mt-2 text-[32px] font-black text-primary">
          Queue smarter in 3 steps
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const title = step[0] as string;
            const description = step[1] as string;
            const Icon = step[2] as React.ElementType;

            return (
              <div className="space-y-4" key={index}>
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-primary">
                  <Icon size={22} />
                </div>

                <h3 className="text-[18px] font-black text-title">{title}</h3>

                <p className="mx-auto max-w-xs text-[14px] leading-6 text-muted">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-q grid items-center gap-14 py-14 md:grid-cols-2">
        <div className="flex justify-center ">
          {/* <PhoneMockup /> */}
          <Image src={AllImages.foodApp} alt="" />
        </div>
        <div>
          <p className="section-eyebrow">For Customers</p>
          <h2 className="mt-3 max-w-lg text-[36px] font-black leading-tight text-primary">
            Be prepared before standing in the Queue again.
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted">
            See live queues, skip the line, and earn rewards at your favourite
            places.
          </p>
          <ul className="mt-7 space-y-4 text-[16px] text-muted">
            {[
              "Live wait times on a map",
              "Buy a skip pass in seconds",
              "Join the free queue and track your position",
              "Earn points and unlock rewards",
            ].map((item) => (
              <li className="flex items-center gap-3" key={item}>
                <CircleCheckIcon className="text-primary" size={20} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-q grid items-center gap-14 py-14 md:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="section-eyebrow">For Businesses</p>
          <h2 className="mt-3 max-w-lg text-[36px] font-black leading-tight text-primary">
            Turn your queue into a revenue stream
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted">
            Everything you need to manage your door and grow your income.
          </p>
          <ul className="mt-7 space-y-4 text-[16px] text-muted">
            {[
              "Sell skip passes and earn 85% of every sale",
              "Manage your queue in real time",
              "Get insights on peak hours and customers",
              "Two plans: Basic and Pro",
            ].map((item) => (
              <li className="flex items-center gap-3" key={item}>
                <CircleCheckIcon className="text-primary" size={20} />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/business/signup"
            className={buttonClasses({ size: "sm", className: "mt-7" })}
          >
            List your Business
          </Link>
        </div>
        <div>
          {/* <StatStrip /> */}
          <div className="mt-5">
            {/* <DashboardMockup /> */}
            <Image src={AllImages.tab} alt="" />
          </div>
        </div>
      </section>

      <section className="container-q py-16 text-center">
        <h2 className="text-[32px] font-black text-primary">
          What people are saying
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((quote) => (
            <article
              className="rounded-[8px] bg-white p-6 text-left soft-shadow"
              key={quote}
            >
              <div className="mb-4 flex gap-1 text-[#F7B955]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon fill="currentColor" key={index} size={20} />
                ))}
              </div>
              <p className="text-xl font-semibold leading-6 text-title">
                {quote}
              </p>
              <div className="flex gap-2.5 justify-start items-center  mt-6">
                <Avatar size="lg">
                  <AvatarImage src={AllImages.profile.src} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className=" font-semibold text-title">Kelly Williams</p>
                  <p className="text-sm font-medium text-review">
                    Customer
                  </p>{" "}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-q py-10 text-center">
        <p className="section-eyebrow">How it works</p>
        <h2 className="mt-2 text-[32px] font-black text-primary">
          Live venues on Q Skip
        </h2>
        <div className="mt-8 flex flex-wrap  gap-5">
          {venues.map(([venue, rating, distance, image], index) => (
            <article
              key={index}
              className="overflow-hidden rounded-lg bg-white text-left soft-shadow min-w-60"
            >
              <div className="h-28 bg-gray-100">
                <Image
                  src={image}
                  alt={venue}
                  width={400}
                  height={200}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="font-bold text-title">{venue}</h3>

                <div className="flex items-center gap-1 text-xs text-review">
                  Restaurant
                  <div className="size-1 rounded-full bg-[#E5E7EB]" />
                  <StarIcon
                    fill="currentColor"
                    className="text-[#F59E0B]"
                    size={11}
                  />
                  {rating}
                </div>

                <p className="text-xs text-review">{distance}mi away</p>

                <Link
                  href="#"
                  className="mt-3 block w-fit rounded-sm bg-[#75B3FF1A] px-2 py-1 text-[11px] font-bold text-primary"
                >
                  Pass available
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-q py-12">
        <div className="rounded-[18px] bg-[#F8FAFC] px-8 py-14 text-center">
          <h2 className="text-[32px] font-black text-primary">
            What you get with a Q Skip Pass
          </h2>
          <p className="mt-2 text-[16px] text-muted">
            Every pass comes with exclusive benefits.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-4 ">
            {steps2.map(([title, Icon], index) => (
              <div
                className="space-y-4 bg-white border border-[#E5E7EB] py-6 rounded-lg"
                key={index + 1}
              >
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#75B3FF1A] text-primary ">
                  <Icon size={22} className="" />
                </div>
                <h3 className=" font-bold text-title">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-q py-14 text-center">
        <h2 className="text-[32px] font-black text-primary">
          One platform.
          <br />
          Everything you need.
        </h2>
        <p className="mt-3 text-[16px] text-muted">
          Q Skip powers the full queue experience for customers, businesses, and
          operations.
        </p>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
          {featureCards.map(({ icon: Icon, color, title, items }) => (
            <article
              className="rounded-[8px] bg-white p-8 soft-shadow"
              key={title}
            >
              <Icon className="mb-6 text-current" size={24} style={{ color }} />

              <h3 className="text-[18px] font-black text-primary">{title}</h3>

              <ul className="mt-5 space-y-3 text-[14px] text-muted">
                {items.map((item) => (
                  <li className="flex items-center gap-2" key={item}>
                    <ChevronRightIcon className="text-[#6B7280]" size={14} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="overflow-hidden bg-white">
        <div className="container-q grid items-center gap-10 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-[36px] font-black text-primary">
              Ready to skip the wait?
            </h2>
            <p className="mt-4 max-w-md text-[18px] leading-8 text-muted">
              Join thousands of venues and customers already using Q Skip.
            </p>
            {/* <div className="mt-6 flex gap-3">
              <span className="rounded-[6px] bg-black px-4 py-2 text-[12px] font-bold text-white">
                App Store
              </span>
              <span className="rounded-[6px] bg-black px-4 py-2 text-[12px] font-bold text-white">
                Google Play
              </span>
            </div> */}
            <div className="mt-8 flex flex-wrap justify-start gap-3">
              <a href="#" className="">
                <Image
                  src={AllImages.appleIcon}
                  alt="Download on the App Store"
                  className="w-40"
                />
              </a>
              <a href="#" className="">
                <Image
                  src={AllImages.googleIcon}
                  alt="Download on the App Store"
                  className="w-46"
                />
              </a>
            </div>
          </div>
          {/* <PhoneMockup compact /> */}
          <Image src={AllImages.app} alt="phone mockup" className="w-full" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
