import { cn } from "@/lib/utils";

interface SidebarLogoProps {
  collapsed: boolean;
}

export function SidebarLogo({ collapsed }: SidebarLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 32"
      className={cn("h-7 w-auto shrink-0 text-primary", collapsed && "max-w-6")}
      role="img"
      aria-label="CodelessShipMore logo"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 7.5 4.5 16l6.5 8.5" />
      <path d="M14 9v14" strokeLinecap="butt" />
      <path d="M18 9v14" strokeLinecap="butt" />
      <path d="M22 9v14" strokeLinecap="butt" />
      <path d="M26 9v14" strokeLinecap="butt" />
      <path d="M29 7.5 35.5 16 29 24.5" />
    </svg>
  );
}
