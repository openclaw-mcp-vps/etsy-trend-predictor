import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Trend Predictor – Spot Trends Before They Peak",
  description: "Analyzes Etsy search data, Pinterest trends, and seasonal patterns to predict which product categories will trend next. Built for Etsy sellers and handmade creators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6d92398f-4fbf-430c-85cb-21e95411a8e0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
