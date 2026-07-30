import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { QLogo } from "@/components/q-logo";
import { buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AllImages } from "@/asset/Images/AllImages";
import Image from "next/image";

export default function LoginPage() {
  return (
    <AuthShell
      className="max-w-[680px] px-10 py-14 md:px-16 md:py-16"
      backGround={AllImages.login}
    >
      {/* <QLogo markClassName="h-32 w-32" scale="lg" /> */}
      <div className=" mx-auto  rounded-[18px] border border-line bg-white soft-shadow w-[600px] py-10">
        <div className="space-y-5  max-w-lg mx-auto">
          <Image src={AllImages.logo} alt="Q Skip" className="h-32 w-32" />
          <h1 className="mt-12 text-[40px] font-black text-title">
            Welcome back
          </h1>
          <p className="mt-3 text-[22px] text-muted">
            Log in to your Q Skip account
          </p>
          <form className="space-y-5  max-w-lg mx-auto">
            <label className="block">
              <span className="mb-3 block text-smfont-semibold text-title">
                Email Address
              </span>
              <Input placeholder="alex@coffeecorner.co.uk" type="email" />
            </label>
            <label className="block">
              <span className="mb-3 block text-smfont-semibold text-title">
                Password
              </span>
              <Input
                placeholder={"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}
                type="password"
              />
            </label>
            {/* <div className="text-right">
              <Link className="text-[16px] font-semibold text-primary" href="#">
                Forgot password?
              </Link>
            </div> */}
            <Link
              href="/"
              className={buttonClasses({ className: "w-full", size: "lg" })}
            >
              Log in
            </Link>
          </form>
          <p className="mt-6 text-center text-[16px] text-muted">
            Don&apos;t have an account?{" "}
            <Link
              className="font-semibold text-primary"
              href="/business/signup"
            >
              Sign up
            </Link>
          </p>{" "}
        </div>
      </div>
    </AuthShell>
  );
}
