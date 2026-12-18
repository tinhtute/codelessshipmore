"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BracesIcon,
  DatabaseIcon,
  FileCodeIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SettingsIcon,
  LoginIcon,
  LogoutIcon,
  KeyIcon,
  GithubIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  PageHeaderProvider,
  usePageHeader,
} from "@/components/layout/page-header-context";
import { useAuth } from "@/contexts/auth-context";
import { LoginDialog } from "@/components/auth/login-dialog";
import { SidebarLogo } from "@/components/layout/sidebar-logo";
import { Background } from "@/components/ui/background";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

const navigation = [
  { name: "JSON Viewer", href: "/json-viewer", icon: BracesIcon },
  { name: "SQL Placeholder", href: "/sql-placeholder", icon: DatabaseIcon },
  {
    name: "Properties Converter",
    href: "/properties-converter",
    icon: SlidersHorizontalIcon,
  },
  { name: "Record to Protobuf", href: "/record-protobuf", icon: FileCodeIcon },
  { name: "TOTP Generator", href: "/totp-generator", icon: KeyIcon },
  { name: "GitHub Directory", href: "/github-directory", icon: GithubIcon },
];

const protectedNavigation = [
  { name: "Enhance Prompt", href: "/enhance-prompt", icon: SparklesIcon },
  { name: "Settings", href: "/settings", icon: SettingsIcon },
];

export function AppSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, logout, isLoading } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleThemeHotkey = (event: KeyboardEvent) => {
      const isShortcut =
        (event.metaKey || event.ctrlKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === "d";
      if (!isShortcut) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      setTheme(theme === "dark" ? "light" : "dark");
    };

    window.addEventListener("keydown", handleThemeHotkey);
    return () => window.removeEventListener("keydown", handleThemeHotkey);
  }, [theme, setTheme]);

  return (
    <PageHeaderProvider>
      <SidebarProvider collapsible="icon" peekable className="h-dvh">
        <SidebarContentInner
          pathname={pathname}
          isAuthenticated={isAuthenticated}
          isLoading={isLoading}
          logout={logout}
          setLoginOpen={setLoginOpen}
        >
          {children}
        </SidebarContentInner>
        <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
      </SidebarProvider>
    </PageHeaderProvider>
  );
}

function SidebarContentInner({
  pathname,
  isAuthenticated,
  isLoading,
  logout,
  setLoginOpen,
  children,
}: {
  pathname: string;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => void;
  setLoginOpen: (open: boolean) => void;
  children: React.ReactNode;
}) {
  const { state, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <>
      <Sidebar>
        <Sidebar.Header className={cn(isCollapsed && "justify-center")}>
          <Link href="/" className="flex min-w-0 items-center gap-2.5 no-underline">
            <SidebarLogo collapsed={isCollapsed} />
            {!isCollapsed && (
              <span className="truncate font-serif text-xl italic text-kumo-default">
                CodelessShipMore
              </span>
            )}
          </Link>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Developer tools</Sidebar.GroupLabel>
            <Sidebar.Menu>
              {navigation.map((item) => (
                <Sidebar.MenuButton
                  key={item.name}
                  href={item.href}
                  icon={item.icon}
                  active={pathname === item.href}
                  tooltip={item.name}
                >
                  {item.name}
                </Sidebar.MenuButton>
              ))}
            </Sidebar.Menu>
          </Sidebar.Group>
          {!isLoading && isAuthenticated && (
            <Sidebar.Group>
              <Sidebar.GroupLabel>Pro features</Sidebar.GroupLabel>
              <Sidebar.Menu>
                {protectedNavigation.map((item) => (
                  <Sidebar.MenuButton
                    key={item.name}
                    href={item.href}
                    icon={item.icon}
                    active={pathname === item.href}
                    tooltip={item.name}
                  >
                    {item.name}
                  </Sidebar.MenuButton>
                ))}
              </Sidebar.Menu>
            </Sidebar.Group>
          )}
        </Sidebar.Content>
        <Sidebar.Footer className="justify-between gap-2">
          {!isLoading &&
            (isAuthenticated ? (
              <button
                onClick={logout}
                className="flex min-h-7 cursor-pointer items-center gap-2 rounded-md px-2 text-sm font-medium text-kumo-default hover:bg-kumo-tint focus-visible:outline-2 focus-visible:outline-kumo-focus"
              >
                <HugeiconsIcon icon={LogoutIcon} className="size-4" />
                <span className="group-data-[state=collapsed]/sidebar:hidden">Logout</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setOpenMobile(false);
                  setLoginOpen(true);
                }}
                className="flex min-h-7 cursor-pointer items-center gap-2 rounded-md px-2 text-sm font-medium text-kumo-default hover:bg-kumo-tint focus-visible:outline-2 focus-visible:outline-kumo-focus"
              >
                <HugeiconsIcon icon={LoginIcon} className="size-4" />
                <span className="group-data-[state=collapsed]/sidebar:hidden">Login</span>
              </button>
            ))}
          <ThemeToggle />
        </Sidebar.Footer>
      </Sidebar>
      <SidebarInsetContent>{children}</SidebarInsetContent>
    </>
  );
}

function SidebarInsetContent({ children }: { children: React.ReactNode }) {
  const { title, description, setPageHeader } = usePageHeader();
  const pathname = usePathname();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
    if (pathname === "/") {
      setPageHeader({ title: "" });
    }
  }, [pathname, setPageHeader]);

  return (
    <div className="relative isolate flex min-h-dvh min-w-0 flex-1 flex-col overflow-hidden bg-kumo-canvas text-kumo-default">
      <Background
        variant="dither-depth"
        animated={false}
        aria-hidden="true"
        className="absolute inset-0 z-0 min-h-0 rounded-none opacity-30"
      />
      <header className="relative z-10 flex min-h-20 shrink-0 items-center gap-4 border-b border-kumo-line bg-kumo-base px-6">
        <Sidebar.Trigger className="-ml-1" />
        {title && (
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-semibold text-kumo-default">{title}</h1>
            {description && (
              <p className="mt-1 truncate text-sm text-kumo-subtle">{description}</p>
            )}
          </div>
        )}
      </header>
      <main ref={mainRef} className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</main>
    </div>
  );
}
