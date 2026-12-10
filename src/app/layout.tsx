import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premchand Dasari — Full-Stack Software Engineer",
  description:
    "Full-stack software engineer in Greater Nottingham, UK. Shipping Next.js web apps, Java remote-desktop systems, Chrome MV3 extensions, React Native apps and serverless AWS pipelines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
