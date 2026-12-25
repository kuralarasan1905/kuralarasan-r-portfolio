import type { Metadata } from "next";
import "./globals.css";
import ErrorReporter from "@/components/ErrorReporter";
import { Toaster } from "@/components/ui/sonner";
import { Schibsted_Grotesk } from "next/font/google";

const body = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-body" });

const title = "Kuralarasan R, full stack developer for business software";
const description =
  "I build procurement, billing, ordering and booking software with ASP.NET Core, Angular, SQL Server and FastAPI, from requirements to deployment and support.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={body.variable}>
      <body className="antialiased">
          <ErrorReporter />
          {children}
          <Toaster theme="light" />
      </body>
    </html>
  );
}