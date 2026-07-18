import { AllImages } from "@/asset/Images/AllImages";
import { buttonClasses } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import bannerImg from "../asset/Images/banner.png";
import HeroSideContainer from "./HeroSideContainer";
import FeatureHighlights from "./Featurehighlights";

export default function HeroSection() {
  return (
    <section
      className="bg-[#f0f2f5] "
      style={{
        backgroundImage: `url(${bannerImg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto grid max-w-[1440px] h-[calc(100vh-81px)] overflow-hidden md:grid-cols-[2fr_1.25fr] h-screen-70px">
        {/* Left content */}

        <div className="flex flex-col justify-center px-2 py-20 md:px-24 ">
          <p className="section-eyebrow mb-4 text-white!">
            Live queue times, near you
          </p>
          <h1 className="max-w-xl text-4xl md:text-[44px] font-black leading-none text-primary lg:text-[80px]">
            Skip the wait
          </h1>
          <h1 className="max-w-xl text-4xl md:text-[44px] font-black leading-none text-primary lg:text-[80px]">
            Save your time
          </h1>
          <p className="mt-6 max-w-lg text-[18px] leading-8 text-white">
            Q Skip shows you real wait times at restaurants, bars, clubs and
            venues near you before you even leave home.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/business/signup"
              className={buttonClasses({ size: "md", className: "min-w-44" })}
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
        <div className="flex justify-end">
          {/* <HeroMap2 /> */}
          <HeroSideContainer />
        </div>
      </div>
      <FeatureHighlights/>
    </section>
  );
}
