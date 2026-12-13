import type { Metadata } from "next";
import { Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "paste.bin — Share code cleanly",
  description: "Minimal developer pastebin with instant shareable links.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceCodePro.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#161618",
              color: "#f4f4f5",
              border: "1px solid #27272a",
              borderRadius: "0.625rem",
              fontSize: "12px",
              fontFamily: "var(--font-source-code), monospace",
              padding: "10px 14px",
              boxShadow: "0 16px 40px -12px rgba(0, 0, 0, 0.8)",
            },
            success: {
              iconTheme: {
                primary: "#10b981",
                secondary: "#09090b",
              },
            },
            error: {
              iconTheme: {
                primary: "#f43f5e",
                secondary: "#09090b",
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
