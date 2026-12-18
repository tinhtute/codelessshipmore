import type { Metadata } from "next";
import { Familjen_Grotesk, Google_Sans_Code, Literata } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/contexts/auth-context";
import { AISettingsProvider } from "@/contexts/ai-settings-context";
import { AppSidebar } from "@/components/layout/sidebar";
import { Toaster } from "@/components/ui/toaster";
import { LinkProvider } from "@/lib/link-provider";
import { AppLink } from "@/lib/next-link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CodelessShipMore - Developer Tools",
  description:
    "Browser-native developer utilities for JSON, SQL, Protobuf, TOTP, and prompt work",
};

const fontSans = Familjen_Grotesk({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const fontMono = Google_Sans_Code({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const fontSerif = Literata({
  subsets: ["latin", "vietnamese"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          fontSans.variable,
          fontMono.variable,
          fontSerif.variable,
          "min-h-dvh bg-kumo-canvas font-sans text-kumo-default antialiased",
        )}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LinkProvider component={AppLink}>
            <AuthProvider>
              <AISettingsProvider>
                <AppSidebar>{children}</AppSidebar>
              </AISettingsProvider>
            </AuthProvider>
          </LinkProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
