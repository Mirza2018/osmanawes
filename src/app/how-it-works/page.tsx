import { AllImages } from "@/asset/Images/AllImages";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DashboardMockup, PassPhoneMockup } from "@/components/visuals";
import Image from "next/image";

const customerSteps = [
  ["Open the app", "See a live map of nearby venues with colour-coded wait time pins."],
  ["Choose a venue", "View live queue size, occupancy, reviews, and opening hours."],
  ["Buy a skip pass", "Pay securely and receive a unique 4-digit passcode instantly."],
  ["Show your code", "Present the passcode at the door within the 30-second window."],
  ["Rate your experience", "Was the wait time accurate? One tap rating."],
];

const businessSteps = [
  ["Sign up and get approved", "Submit your venue details for review."],
  ["Configure your queue", "Set capacity, wait times, and pass prices."],
  ["Go live on the map", "Appear to customers searching nearby."],
  ["Verify passes at the door", "Staff enter the code, instant result."],
  ["Get paid", "Receive 85% of every pass sale directly to your account."],
];

function Timeline({ items }: { items: string[][] }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {items.map(([title, description], index) => (
        <div className="grid grid-cols-[44px_1fr] gap-5" key={title}>
          <div className="relative flex justify-center">
            <div className="z-10 grid h-8 w-8 place-items-center rounded-full bg-primary text-[14px] font-black text-white">
              {index + 1}
            </div>
            {index !== items.length - 1 ? (
              <div className="absolute top-8 h-[calc(100%+24px)] w-px bg-line" />
            ) : null}
          </div>
          <article className="rounded-[16px] bg-white p-7 soft-shadow">
            <h3 className="text-[18px] font-black text-title">{title}</h3>
            <p className="mt-2 text-[14px] leading-6 text-muted">{description}</p>
          </article>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-page">
      <SiteHeader active="/how-it-works" />
      <section className="bg-[#F8FAFC] py-24 text-center">
        <p className="section-eyebrow">How it works</p>
        <h1 className="mx-auto mt-4 max-w-4xl text-[44px] font-black leading-tight text-primary md:text-[56px]">
          Everything you need to know
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[18px] leading-8 text-review">
          Q Skip works for customers who hate waiting and businesses who want to
          earn more from their queues.
        </p>
      </section>

      <section className="container-q py-16">
        <div className="text-center">
          <p className="section-eyebrow">For Customers</p>
          <h2 className="mt-3 text-[32px] font-black text-primary">
            How Q Skip works for customers
          </h2>
        </div>
        <div className="mt-10">
          <Timeline items={customerSteps} />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="container-q">
          <div className="text-center">
            <p className="section-eyebrow">For Business</p>
            <h2 className="mt-3 text-[32px] font-black text-primary">
              How Q Skip works for businesses
            </h2>
          </div>
          <div className="mt-10">
            <Timeline items={businessSteps} />
          </div>
        </div>
      </section>

      <section className="container-q py-20 text-center">
        <p className="section-eyebrow">Passcode system</p>
        <h2 className="mt-3 text-[32px] font-black text-primary">
          Simple. Secure. Instant.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-7 text-muted">
          Every skip pass generates a unique one-time 4-digit passcode.
          Customers see the code in the app; staff verify it at the door in
          under 5 seconds.
        </p>
        <div className="mt-14 grid items-center gap-12 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="mb-5 text-[14px] font-bold text-primary">
              Customer Side
            </p>
            <div className="flex justify-center">
              {/* <PassPhoneMockup /> */}
              <Image src={AllImages.iPhone} alt="Passcode mockup" />
            </div>
          </div>
          <div>
            <p className="mb-5 text-[14px] font-bold text-primary">
              Business Side
            </p>
            {/* <DashboardMockup wide /> */}
            <Image src={AllImages.ipad} alt="Passcode mockup" />
          </div>
        </div>
      </section>

      <section className="container-q py-16 text-center">
        <p className="section-eyebrow">Business dashboard</p>
        <h2 className="mt-3 text-[32px] font-black text-primary">
          Powerful tools for your business
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[16px] text-muted">
          An iPad-first dashboard built for the counter. Track queues, sales and
          trends in one place.
        </p>
        <div className="mt-12 flex justify-center">
          {/* <DashboardMockup wide /> */}
          <Image src={AllImages.ipad} alt="Ipad Images" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

