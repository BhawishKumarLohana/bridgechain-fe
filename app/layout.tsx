import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BridgeChain | Blockchain and AI for invoice finance",
  description: "BridgeChain combines permissioned tokenization, automated compliance, AI agents, and rules-based allocation for construction receivables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
