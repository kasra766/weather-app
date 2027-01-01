import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { QueryProvider } from "@/components/query-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weather Glass | Real-time Forecasts",
  description:
    "A beautiful glassmorphism weather app with real-time conditions, city search, and a 7-day forecast.",
  applicationName: "Weather Glass",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Weather Glass",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#dbeafe" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <div className="relative min-h-screen overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 60% at 18% 8%, var(--ambient-a), transparent 62%), radial-gradient(ellipse 60% 50% at 85% 18%, var(--ambient-b), transparent 58%), radial-gradient(ellipse 70% 60% at 55% 95%, var(--ambient-c), transparent 60%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)] [background-size:72px_72px] opacity-[0.16]"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
                }}
              />
              {children}
            </div>
            <ServiceWorkerRegister />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
