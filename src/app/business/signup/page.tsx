"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckIcon, CircleCheckIcon } from "@/components/icons";
import { AuthShell } from "@/components/auth-shell";
import { buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AllImages } from "@/asset/Images/AllImages";
import { Checkbox } from "@/components/ui/checkbox";

const benefits = [
  "Apply your business",
  "Track application status",
  "Manage subscriptions",
  "Access your dashboard",
  "Get support",
];

const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[a-zA-Z]/, "Password must include a letter"),
});

type FormValues = z.infer<typeof schema>;

export default function BusinessSignupPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched", // validate on blur, then live after first touch
  });

  const password = watch("password", "");
  const hasMinLength = password.length >= 8;
  const hasNumberAndLetter =
    /[0-9]/.test(password) && /[a-zA-Z]/.test(password);

  // Three-state colour for password hint rows
  // - fulfilled   → green
  // - error exists (submitted with failure) → red
  // - untouched / typing → muted
  function getRuleClass(fulfilled: boolean) {
    if (fulfilled) return "text-success";
    if (errors.password) return "text-destructive";
    return "text-muted";
  }

  async function onSubmit(_data: FormValues) {
    // TODO: call your API here
    router.push("/business/details");
  }

  return (
    <AuthShell
      className=" p-2 md:p-3 "
      backGround={AllImages.signIn}
      subtitle={<>Create your account and start managing queues like a pro.</>}
      title="Let's get started with your business"
    >
      <div className=" mx-auto  rounded-[18px] border border-line bg-white soft-shadow w-[600px] py-10">
        <div>
          <form
            className="space-y-5  max-w-lg mx-auto"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Full Name */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-title">
                Full Name
              </label>
              <Input
                placeholder="Alex Thompson"
                aria-invalid={!!errors.fullName}
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="mt-2 text-xs text-destructive">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="block">
              <label className="mb-3 block  text-sm font-semibold text-title">
                Email Address
              </label>
              <Input
                placeholder="alex@coffeecorner.co.uk"
                type="email"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-2 text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-title">
                Phone Number
              </label>
              <Input
                placeholder="+44 7700 900123"
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="mt-2 text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-title">
                Password
              </label>
              <Input
                placeholder={"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}
                type="password"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
            </div>

            {/* Password hint rows */}
            <div className="space-y-2 pt-1 text-sm">
              <p
                className={`flex items-center gap-4 ${getRuleClass(hasMinLength)}`}
              >
                {hasMinLength && <CheckIcon size={20} />}
                Password must be at least 8 characters
              </p>
              <p
                className={`flex items-center gap-4 ${getRuleClass(hasNumberAndLetter)}`}
              >
                {hasNumberAndLetter && <CheckIcon size={20} />}
                Include a number and a letter
              </p>
            </div>

            <div className=" text-center text-sm text-muted flex gap-2 justify-start items-center">
              <Checkbox />I agree to the
              <div className="flex gap-1.5">
                <Link className="font-semibold text-link" href="#">
                  Terms &amp; Conditions
                </Link>
                and
                <Link className="font-semibold text-link" href="#">
                  Privacy Policy
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={buttonClasses({ className: "w-full", size: "lg" })}
            >
              {/* <CheckIcon className="text-white" size={22} /> */}
              {isSubmitting ? "Creating account…" : "Create Account"}
            </button>
          </form>
          <p className="mt-6  text-sm text-muted px-10">Already have an account?
            <span onClick={()=>router.push("/login")} className="font-semibold text-primary cursor-pointer "> Sign In</span> 

          </p>
        </div>
      </div>
    </AuthShell>
  );
}
