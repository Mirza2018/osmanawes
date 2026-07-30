"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  BriefcaseIcon,
  ChevronDownIcon,
  UploadCloudIcon,
} from "@/components/icons";
import { AuthShell } from "@/components/auth-shell";
import { buttonClasses } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { CloudUpload } from "lucide-react";
import { AllImages } from "@/asset/Images/AllImages";

const CATEGORIES = [
  "Restaurant",
  "Hotel",
  "Café",
  "Bakery",
  "Fast Food",
  "Grocery & Supermarket",
  "Pharmacy",
  "Salon & Beauty",
  "Gym & Fitness",
  "Spa & Wellness",
  "Retail Shop",
  "Electronics",
  "Clothing & Fashion",
  "Bookstore",
  "Florist",
  "Photography",
  "Auto Services",
  "Legal Services",
  "Other",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ["image/png", "image/jpeg"];

const schema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  category: z.string().min(1, "Please select a category"),
  businessAddress: z.string().min(1, "Business address is required"),
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters")
    .max(300, "Bio must be 300 characters or fewer"),
  coverPhoto: z
    .custom<File>()
    .refine((file) => file instanceof File, "Cover photo is required")
    .refine(
      (file) => file?.size <= MAX_FILE_SIZE,
      "File must be 5 MB or smaller",
    )
    .refine(
      (file) => ACCEPTED_TYPES?.includes(file?.type),
      "Only PNG or JPEG files are accepted",
    ),
});

type FormValues = z.infer<typeof schema>;

export default function BusinessDetailsPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      businessName: "",
      category: "",
      bio: "",
      coverPhoto: undefined as any, // Temporary workaround for default
    },
  });

  const bio = watch("bio", "");
  const selectedCategory = watch("category");

  function handleFile(file: File | undefined) {
    if (!file) return;
    setValue("coverPhoto", file, { shouldValidate: true });
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  async function onSubmit(_data: FormValues) {
    // TODO: send data to your API
    router.push("/business/plan");
  }

  return (
    <AuthShell
      className="max-w-[760px] p-8 md:p-14"
      subtitle="This is what customers will see when they find you on Q Skip."
      title="Set up your business profile"
      backGround={AllImages.details}
    >
      <div className=" mx-auto  rounded-[18px] border border-line bg-white soft-shadow w-[600px] py-10">
        <div>
          <form
            className="space-y-5  max-w-lg mx-auto"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Business Name */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-muted">
                Business name
              </label>

              <Input
                className=""
                placeholder="Enter Your Business Name"
                aria-invalid={!!errors.businessName}
                {...register("businessName")}
              />

              {errors.businessName && (
                <p className="mt-2 text-[14px] text-destructive">
                  {errors.businessName.message}
                </p>
              )}
            </div>
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-muted">
                Address
              </label>
              {/* <div className="relative"> */}
              {/* <BriefcaseIcon
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-placeholder"
                  size={24}
                /> */}
              <Input
                className=""
                placeholder="Enter Business Address"
                aria-invalid={!!errors.businessName}
                {...register("businessAddress")}
              />
              {/* </div> */}
              {errors.businessName && (
                <p className="mt-2 text-[14px] text-destructive">
                  {errors.businessName.message}
                </p>
              )}
            </div>

            {/* Category dropdown */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-muted">
                Category
              </label>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <div className="relative">
                    <button
                      className={`flex h-12 w-full items-center justify-between rounded-[10px] border bg-white px-5 text-left text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20 ${
                        errors.category
                          ? "border-destructive"
                          : "border-inputline"
                      } ${field.value ? "text-title" : "text-placeholder"}`}
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                    >
                      {field.value || "Select Category"}
                      <ChevronDownIcon
                        className={`text-[#222] transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                        size={26}
                      />
                    </button>

                    {dropdownOpen && (
                      <ul className="absolute z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-[10px] border border-inputline bg-white shadow-lg">
                        {CATEGORIES.map((cat) => (
                          <li key={cat}>
                            <button
                              type="button"
                              className={`w-full px-5 py-3 text-left text-[17px] transition hover:bg-primary/5 ${
                                field.value === cat
                                  ? "font-semibold text-primary"
                                  : "text-title"
                              }`}
                              onClick={() => {
                                field.onChange(cat);
                                setDropdownOpen(false);
                              }}
                            >
                              {cat}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              />
              {errors.category && (
                <p className="mt-2 text-[14px] text-destructive">
                  {errors.category.message}
                </p>
              )}
            </div>

            {/* Short Bio */}
            <div className="block">
              <div className="mb-3 flex items-end justify-between">
                <label className="text-sm font-semibold text-muted">
                  Short bio
                </label>
                <span
                  className={`text-[13px] ${bio.length > 300 ? "text-destructive" : "text-muted"}`}
                >
                  {bio.length}/300
                </span>
              </div>
              <Textarea
                placeholder="Give your short description"
                aria-invalid={!!errors.bio}
                {...register("bio")}
              />
              {errors.bio && (
                <p className="mt-2 text-[14px] text-destructive">
                  {errors.bio.message}
                </p>
              )}
            </div>

            {/* Cover Photo */}
            <div className="block">
              <label className="mb-3 block text-sm font-semibold text-muted">
                Upload a cover photo
              </label>
              <Controller
                control={control}
                name="coverPhoto"
                render={() => (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`grid min-h-40  cursor-pointer place-items-center rounded-[10px] border-2 border-dashed bg-white p-3 text-center transition ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : errors.coverPhoto
                          ? "border-destructive"
                          : "border-inputline hover:border-primary hover:bg-primary/5"
                    }`}
                  >
                    {preview ? (
                      <div className="relative w-full">
                        <img
                          src={preview}
                          alt="Cover preview"
                          className="mx-auto max-h-48 rounded-[8px] object-cover"
                        />
                        <p className="mt-3 text-[14px] text-muted">
                          Click or drag to replace
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#F3F6FA] text-muted">
                          <CloudUpload size={28} />
                        </div>
                        <p className="text-sm font-medium text-primary">
                          Click to upload
                        </p>
                        <p className="mt-1 text-[14px] text-muted">
                          or drag and drop
                        </p>
                        <p className="mt-2 text-[14px] font-medium text-review">
                          PNG or JPEG · max 5 MB
                        </p>
                      </div>
                    )}
                  </div>
                )}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              {errors.coverPhoto && (
                <p className="mt-2 text-[14px] text-destructive">
                  {errors.coverPhoto.message as string}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={buttonClasses({
                className: "mt-7 w-full",
                size: "lg",
              })}
            >
              {isSubmitting ? "Saving…" : "Continue"}
            </button>
          </form>
        </div>
      </div>
    </AuthShell>
  );
}
