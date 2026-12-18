import { cn } from "@/lib/utils";
import { LOGO_MARK_PATH, LOGO_VIEW_BOX } from "@/lib/logo-mark";

interface SidebarLogoProps {
  collapsed: boolean;
}

export function SidebarLogo({ collapsed }: SidebarLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={LOGO_VIEW_BOX}
      className={cn("h-7 w-auto shrink-0", collapsed && "h-6")}
      role="img"
      aria-label="CodelessShipMore logo"
    >
      <defs>
        <linearGradient id="logoGradient" x1="18%" y1="15%" x2="88%" y2="82%">
          <stop offset="0%" stopColor="#0789B2" />
          <stop offset="55%" stopColor="#0BA8C8" />
          <stop offset="100%" stopColor="#18C6E1" />
        </linearGradient>
      </defs>
      <path d={LOGO_MARK_PATH} fill="url(#logoGradient)" />
    </svg>
  );
}
