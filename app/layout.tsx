
export const metadata = {
  title: "SISA — South Indian Student Association",
  description: "SISA sign-up form and Instagram redirect"
};

import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
