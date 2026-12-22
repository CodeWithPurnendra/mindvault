import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "./components/SideBar/page";
import SidebarUser from "./components/SideBar/SidebarUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MindVault",
    template: "%s | MindVault",
  },
  description: "Your second brain. Your ideas, organized.",
  applicationName: "MindVault",
};

export const viewport: Viewport = {
  themeColor: "#6D4AFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex min-h-screen">
          <SideBar
            footer={
              <Suspense
                fallback={
                  <div className="h-[58px] animate-pulse rounded-xl bg-[var(--color-surface-muted)]" />
                }
              >
                <SidebarUser />
              </Suspense>
            }
          />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}