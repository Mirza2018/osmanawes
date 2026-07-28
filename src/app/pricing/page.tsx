"use client"
import Link from "next/link";
import { ReactNode, useState } from "react";
import { CircleCheckIcon, PlusIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MinusIcon } from "lucide-react";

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

const customerFeatures = [
  "Earn points on every visit",
  "Unlock rewards and discounts",
  "Priority pass notification",
  "Membership card",
];

const faqs = [
  [
    "How does the passcode work?",
    "When a customer buys a pass, they receive a unique 4-digit code that expires every 30 seconds. Staff enter the code on their business app to verify it.",
  ],
  [
    "What happens if a code expires?",
    "If the code expires before verification, the customer will need to generate a new code. This security measure prevents code sharing and ensures real-time validation.",
  ],
  [
    "How do payouts work?",
    "Payouts are processed weekly directly to your linked bank account. You can track all transactions and earnings in real-time through the business dashboard.",
  ],
  [
    "Can I cancel my subscription?",
    "Yes, you can cancel your subscription anytime from your account settings. There are no long-term contracts. Your subscription will remain active until the end of the current billing period.",
  ],
  [
    "What is the 15% commission?",
    "We charge a 15% service fee on each pass purchased through our platform. This covers payment processing, customer support, and platform maintenance.",
  ],
  [
    "What is the difference between Basic and Pro?",
    "Basic plan includes core queue management and pass verification. Pro plan adds advanced analytics, priority support, custom branding, and unlimited staff accounts.",
  ],
];

function PricingCard({
  featured = false,
  features,
  name,
  price,
}: {
  featured?: boolean;
  features: string[];
  name: string;
  price: ReactNode;
}) {
  return (
    <article
      className={`rounded-[12px] bg-white p-7 soft-shadow h-fit ${
        featured ? "border-3 border-primary" : "border border-transparent"
      }`}
    >
      <h3 className="text-[18px] font-bold text-title">{name}</h3>
      <div className="mt-3 flex items-end gap-1 text-primary">
        <span className="text-[50px] font-black leading-none">{price}</span>
        <span className="pb-2 text-[18px] font-black">/mo</span>
      </div>
      <ul className="mt-6 space-y-4 text-[16px] font-medium text-title">
        {features.map((feature) => (
          <li className="flex items-center gap-3" key={feature}>
            <CircleCheckIcon className="text-primary" size={18} />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href="/business/signup"
        className={buttonClasses({ className: "mt-7 w-full", size: "sm" })}
      >
        Get Started
      </Link>
    </article>
  );
}

export default function PricingPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <main className="min-h-screen bg-page">
      <SiteHeader active="/pricing" />
      <section className="bg-[#F8FAFC] py-20 text-center">
        <p className="section-eyebrow">Pricing</p>
        <h1 className="mt-5 text-[44px] font-black leading-tight text-primary md:text-[56px]">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-[18px] font-semibold text-review">
          No hidden fees. No surprise charges. Cancel at end of contract.
        </p>
      </section>

      <section className="container-q py-14">
        <p className="section-eyebrow text-center text-[20px]">For Business</p>
        <div className="mx-auto mt-8 grid max-w-5xl gap-10 md:grid-cols-2">
          <PricingCard
            features={basicFeatures}
            name="Basic"
            price={<>&pound;14.99</>}
          />
          <PricingCard
            featured
            features={proFeatures}
            name="Pro"
            price={<>&pound;29.99plan</>}
          />
        </div>

        <p className="section-eyebrow mt-16 text-center text-[20px]">
          For Customers
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <PricingCard
            features={customerFeatures}
            name="For Customers"
            price={<>&pound;5.99</>}
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="container-q text-center">
          <h2 className="text-[32px] font-black text-primary">
            Contract options
          </h2>
          <p className="mt-3 text-[18px] text-muted">
            Choose the term that works best for your business.
          </p>
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 text-left md:grid-cols-2">
            {[
              ["12 Months", "15%", "Standard", "Standard"],
              ["24 Months", "12%", "Priority", "Yes"],
            ].map(([length, commission, ranking, passFee]) => (
              <article
                className="rounded-[8px] border border-line bg-white"
                key={length}
              >
                <div className="border-b border-line p-5">
                  <h3 className="text-[18px] font-black text-title">
                    {length}
                  </h3>
                  <p className="text-[14px] text-muted">Standard contract</p>
                </div>
                <dl className="space-y-4 p-5 text-[14px]">
                  <div className="flex justify-between">
                    <dt className="text-muted">Commission rate</dt>
                    <dd className="font-black text-title">{commission}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Map ranking</dt>
                    <dd className="font-black text-title">{ranking}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">
                      {length === "24 Months"
                        ? "Extension benefits"
                        : "Pass fee"}
                    </dt>
                    <dd className="font-black text-title">{passFee}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-q py-20">
        <div className="text-center">
          <h2 className="text-[36px] font-black text-primary">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-[18px] text-review">
            Everything you need to know about the product and billing.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          {faqs.map(([question, answer], index) => (
            <div
              className="border-b border-line py-7 cursor-pointer"
              key={question}
              onClick={() => toggleFaq(index)}
            >
              <div className="flex items-center justify-between gap-8">
                <h3 className="text-[18px] font-black text-title pr-8">
                  {question}
                </h3>

                {openIndex === index ? (
                  <MinusIcon
                    className="shrink-0 text-primary border rounded-full"
                    size={22}
                  />
                ) : (
                  <PlusIcon
                    className="shrink-0 text-primary border rounded-full"
                    size={22}
                  />
                )}
              </div>

              {openIndex === index && answer && (
                <p className="mt-4 max-w-4xl text-[14px] leading-6 text-review">
                  {answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
