import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const benefits = [
  ["Increase revenue", "Earn from every pass sale."],
  ["Reduce walk-aways", "Customers stay when they can skip."],
  ["Sell Q Skip Passes", "Set your own price and keep 85%."],
  ["Understand demand", "See exactly when you get busy."],
  ["Boost visibility", "Appear on the Q Skip map and app."],
  ["Get analytics", "Track passes, revenue, and peak hours."],
];

const venues = ["Restaurants", "Cafes", "Food Trucks", "Markets", "Pop-up Shops", "Events", "Retail"];

const setupSteps = [
  "Sign Up",
  "Choose plan",
  "Set queue settings",
  "Go live",
  "Manage queue",
  "Verify passes",
  "View analytics",
];

export default function ForBusinessPage() {
  return (
    <main className="min-h-screen bg-page">
      <SiteHeader active="/for-business" />
      <section className="bg-[#F8FAFC] py-24 text-center">
        <div className="container-q">
          <p className="section-eyebrow">For Businesses</p>
          <h1 className="mx-auto mt-5 max-w-5xl text-[44px] font-black leading-tight text-primary md:text-[72px]">
            Turn your queue into revenue
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-[20px] font-semibold text-review">
            Join venues already earning more and reducing walk-aways with Q Skip.
          </p>
          <Link
            className={buttonClasses({ size: "md", className: "mt-7" })}
            href="/business/signup"
          >
            List your Business
          </Link>
        </div>
      </section>

      <section className="container-q py-14">
        <h2 className="mb-10 text-center text-[36px] font-black text-primary">
          Why venues choose Q Skip
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map(([title, description]) => (
            <article className="rounded-[12px] bg-white p-8 soft-shadow" key={title}>
              <h3 className="text-[24px] font-black text-title">{title}</h3>
              <p className="mt-3 text-[18px] text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-q py-8 text-center">
        <h2 className="text-[36px] font-black text-primary">Works for any venue</h2>
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-5">
          {venues.map((venue) => (
            <span
              className="rounded-full border border-line bg-[#F7F9FC] px-7 py-3 text-sm font-medium text-title soft-shadow"
              key={venue}
            >
              {venue}
            </span>
          ))}
        </div>
      </section>

      <section className="container-q py-14 text-center">
        <h2 className="text-[36px] font-black text-primary">
          Live in under 10 minutes
        </h2>
        <div className="mt-14 grid gap-3 md:grid-cols-7">
          {setupSteps.map((step, index) => (
            <article className="rounded-lg bg-white px-6 py-3 soft-shadow" key={step}>
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-primary text-[18px] font-black text-white">
                {index + 1}
              </div>
              <h3 className="text-sm font-semibold text-title">{step}</h3>
            </article>
          ))}
        </div>
      </section>

      <div className="h-24" />
      <SiteFooter />
    </main>
  );
}

