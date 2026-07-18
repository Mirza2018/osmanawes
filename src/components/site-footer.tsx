import Link from "next/link";
import { QLogo } from "@/components/q-logo";
import Image from "next/image";
import { AllImages } from "@/asset/Images/AllImages";

const footerGroups = [
  {
    title: "Product",
    links: [
      "How It Works",
      "Q Skip Pass",
      "Rewards & Points",
      "Queue Technology",
      "Learn",
      "Trust & Safety"
    ],
  },
  {
    title: "Business",
    links: [
      "For Business",
      "Pricing",
      "Book a demo"
    ],
  },
  {
    title: "Support",
    links: [
      "FAQs",
      "Contact Us",
      "Book a demo",
      "Help centre",
      "Tutorials",
      "Support"
    ],
  },
  {
    title: "Legal",
    links: [
      "Terms",
      "Privacy",
      "Cookies",
      "Contact"
    ],
  },
];

function StoreBadge({ label }: { label: string }) {
  return (
    <div className="flex h-10 w-36 items-center justify-center rounded-[6px] border border-white/85 text-[12px] font-semibold leading-tight text-white">
      {label}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-360 gap-12 px-8 py-20 md:grid-cols-[1.3fr_repeat(5,1fr)] md:px-24">
        <div className="space-y-8">
          {/* <QLogo inverted markClassName="h-14 w-14" /> */}
          <Image src={AllImages.logowhite} alt="Q Skip" className="h-14 w-14" />
          <p className="text-[18px]">Just Q Skip it</p>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 text-[14px] font-bold">{group.title}</h3>
            <ul className="space-y-4 text-[16px] font-medium">
              {group.links.map((item) => (
                <li key={item}>
                  <Link className="hover:underline" href="#">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-6 text-[14px] font-bold">Get the app</h3>
          <div className="space-y-3">
            {/* <StoreBadge label="Download on the App Store" />
            <StoreBadge label="Get it on Google Play" /> */}
            <Image src={AllImages.googleBadge} alt="Download on the App Store" className="w-40" />
            <Image src={AllImages.appStorBadge} alt="Get it on Google Play" className="w-40" />
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-360 items-center justify-between px-8 pb-10 text-[16px] md:px-28">
        <p>&copy; 2026 Q Skip. All rights reserved.</p>
        <div className="flex gap-6 text-[22px] font-black">
          <span>t</span>
          <span>in</span>
          <span>f</span>
        </div>
      </div>
    </footer>
  );
}

