import type { Metadata } from "next";
import { Inter, Fraunces, Space_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Re-Move — RehabAssist-ESP32 · Wearable Rehabilitation Platform",
  description:
    "Re-Move is a wearable AI-ready rehabilitation platform that assists patients through prescribed arm exercises while keeping therapists in full clinical control. Record · Assist · Calibrate.",
  keywords: [
    "Re-Move",
    "RehabAssist-ESP32",
    "wearable rehabilitation",
    "arm exercises",
    "physiotherapy",
    "ESP32",
    "BLE",
    "therapist-in-the-loop",
    "medical device",
    "rehab robotics",
  ],
  authors: [{ name: "Re-Move Clinical Team" }],
  openGraph: {
    title: "Re-Move — RehabAssist-ESP32",
    description:
      "A wearable AI-ready rehabilitation platform that assists patients through prescribed arm exercises while keeping therapists in full clinical control.",
    siteName: "Re-Move",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${spaceMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
