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
      className="max-w-[1360px] p-8 md:p-12"
      subtitle={
        <>
          Already have an account?{" "}
          <Link className="font-semibold text-link" href="/login">
            Log in
          </Link>
        </>
      }
      title="Create your business account"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="block">
            <label className="mb-3 block text-[18px] font-semibold text-title">
              Full Name
            </label>
            <Input
              placeholder="Alex Thompson"
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="mt-2 text-[14px] text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="block">
            <label className="mb-3 block text-[18px] font-semibold text-title">
              Email Address
            </label>
            <Input
              placeholder="alex@coffeecorner.co.uk"
              type="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-2 text-[14px] text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="block">
            <label className="mb-3 block text-[18px] font-semibold text-title">
              Phone Number
            </label>
            <Input
              placeholder="+44 7700 900123"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-2 text-[14px] text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="block">
            <label className="mb-3 block text-[18px] font-semibold text-title">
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
          <div className="space-y-4 pt-1 text-[18px]">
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

          <p className="pt-5 text-center text-[16px] text-muted md:text-[18px]">
            I agree to the{" "}
            <Link className="font-semibold text-link" href="#">
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link className="font-semibold text-link" href="#">
              Privacy Policy
            </Link>
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClasses({ className: "w-full", size: "lg" })}
          >
            <CheckIcon size={22} />
            {isSubmitting ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <aside className="rounded-[12px] border border-primary/35 bg-[#F3F8FF] p-8 md:p-12">
          <div className="mb-12 flex h-52 items-end justify-center rounded-[18px] bg-[#DFEEFF] px-16">
            <div className="h-28 w-24 rounded-t-[12px] bg-primary/55" />
            <div className="h-36 w-32 rounded-t-[12px] bg-[#4678F5]" />
            <div className="h-24 w-20 rounded-t-[12px] bg-primary/30" />
          </div>
          <h2 className="text-[28px] font-black text-title">
            One account for everything
          </h2>
          <ul className="mt-8 space-y-5 text-[18px] font-medium text-muted">
            {benefits.map((benefit) => (
              <li className="flex items-center gap-4" key={benefit}>
                <CircleCheckIcon className="text-link" size={24} />
                {benefit}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </AuthShell>
  );
}
