import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-14 w-full rounded-[10px] border border-inputline bg-white px-5 text-[16px] text-title outline-none transition placeholder:text-placeholder focus:border-primary focus:ring-4 focus:ring-primary/20",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-36 w-full resize-none rounded-[10px] border border-inputline bg-white px-5 py-4 text-[16px] text-title outline-none transition placeholder:text-placeholder focus:border-primary focus:ring-4 focus:ring-primary/20",
        className,
      )}
      {...props}
    />
  );
}

