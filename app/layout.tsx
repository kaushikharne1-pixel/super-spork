import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaushik M. Harne | Academic & Writer",
  description: "Personal portfolio and blog of Kaushik M. Harne, Assistant Professor. Essays and reflections on society, education and contemporary issues."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
