import Image from "next/image";
import { classNames } from "@/lib/format";

export function Logo({
  compact = false,
  dark = false,
  footer = false
}: {
  compact?: boolean;
  dark?: boolean;
  footer?: boolean;
}) {
  return (
    <div className={classNames("flex items-center", footer ? "gap-6" : "gap-4")}>
      <div
        className={classNames(
          "relative shrink-0 overflow-visible",
          compact ? "h-14 w-14" : footer ? "h-28 w-40 sm:h-36 sm:w-52" : "h-16 w-24 sm:h-[6.25rem] sm:w-40"
        )}
        aria-label="VANTA"
      >
        <Image src="/images/vanta-logo.png" alt="VANTA" fill className="object-contain" priority />
      </div>
      {!compact && (
        <span className={classNames("display-text hidden text-[1.7rem] font-black italic leading-none tracking-[0.16em] sm:inline sm:text-[2.55rem]", dark ? "text-black" : "text-white")}>
          VANTA
        </span>
      )}
    </div>
  );
}
