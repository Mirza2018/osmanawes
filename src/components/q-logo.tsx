import { cn } from "@/lib/utils";

export function QLogo({
  className,
  markClassName,
  inverted = false,
  scale = "md",
}: {
  className?: string;
  inverted?: boolean;
  markClassName?: string;
  scale?: "md" | "lg";
}) {
  return (
    <div
      className={cn("inline-flex items-center gap-3 text-title", className)}
      aria-label="Q Skip"
    >
      <div
        className={cn(
          "relative grid h-12 w-12 place-items-center rounded-full",
          inverted ? "bg-white text-primary" : "bg-primary text-white",
          markClassName,
        )}
      >
        <span
          className={cn(
            "font-black leading-none",
            scale === "lg" ? "text-[78px]" : "text-[30px]",
          )}
        >
          Q
        </span>
        <span
          className={cn(
            "absolute -right-2 bottom-1 rotate-45 rounded-[3px] px-1 py-[1px] text-[8px] font-black tracking-wide",
            scale === "lg" && "-right-5 bottom-4 px-2 py-1 text-[14px]",
            inverted ? "bg-primary text-white" : "bg-white text-primary",
          )}
        >
          SKIP
        </span>
      </div>
    </div>
  );
}
