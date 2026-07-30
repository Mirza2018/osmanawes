import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { AuthShell } from "@/components/auth-shell";
import { buttonClasses } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AllImages } from "@/asset/Images/AllImages";

const businessInfo = [
  ["Business Name", "Coffee Corner"],
  ["Business Type", "Cafe"],
  ["Address", "123 High Street, London, SW1A 1AA"],
  ["Phone", "+44 7700 900123"],
  ["Email", "alex@coffeecorner.co.uk"],
  ["Opening Hours", "Mon - Sun: 7:00 AM - 10:00 PM"],
];

const checks = [
  "I confirm I am legally allowed to operate this business",
  "I have the necessary licences and permits",
  "I agree to take reasonable care of Q Skip equipment and return it if my subscription or contract ends.",
];

function EditLink() {
  return (
    <Link className="text-[18px] font-semibold text-link" href="#">
      Edit
    </Link>
  );
}

export default function ReviewApplicationPage() {
  return (
    <AuthShell
      className="max-w-[1180px] p-8 md:p-12"
      subtitle="Just one last step before you're all set."
      title="Review and confirm"
       backGround={AllImages.plan}
    >
      <div className=" mx-auto w-fit rounded-[18px] border border-line bg-white soft-shadow py-10 px-20">
        <div className="space-y-5   mx-auto ">
          <div className="grid gap-12 md:grid-cols-2">
            <section>
              <div className="mb-10 flex items-center justify-between">
                <h2 className="text-[24px] font-black text-title">
                  Business Information
                </h2>
                <EditLink />
              </div>
              <dl className="space-y-7">
                {businessInfo.map(([label, value]) => (
                  <div
                    className="grid gap-3 text-[18px] md:grid-cols-[170px_1fr]"
                    key={label}
                  >
                    <dt className="text-review">{label}</dt>
                    <dd className="font-semibold text-title">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <div className="mb-10 flex items-center justify-between">
                <h2 className="text-[24px] font-black text-title">
                  Plan & Contract
                </h2>
                <EditLink />
              </div>
              <dl className="space-y-7">
                <div className="grid gap-3 text-[18px] md:grid-cols-[210px_1fr]">
                  <dt className="text-review">Plan</dt>
                  <dd className="text-right font-semibold text-title">
                    Pro Plan - &pound;30/month
                  </dd>
                </div>
                <div className="grid gap-3 text-[18px] md:grid-cols-[210px_1fr]">
                  <dt className="text-review">Contract Length</dt>
                  <dd className="text-right font-semibold text-title">
                    12 Months Contract
                  </dd>
                </div>
              </dl>

              <div className="my-9 h-px bg-line" />

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-[20px] font-black text-title">
                  Payment Method
                </h2>
                <EditLink />
              </div>
              <p className="text-[18px] font-semibold text-title">
                Visa ending 4242
              </p>

              <h2 className="mt-10 text-[20px] font-black text-title">
                Legal & Compliance
              </h2>
              <ul className="mt-6 space-y-5">
                {checks.map((check) => (
                  <li
                    className="flex items-start gap-3 text-[18px] leading-7 text-review"
                    key={check}
                  >
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-[7px] ">
                      <Checkbox />
                    </span>
                    {check}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="mt-20 flex justify-center">
            <Link
              href="/login"
              className={buttonClasses({
                className: "min-w-[300px]",
                size: "lg",
              })}
            >
              Submit Application
            </Link>
          </div>{" "}
        </div>
      </div>
    </AuthShell>
  );
}
