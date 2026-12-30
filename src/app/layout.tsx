import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Serif } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
});

const notoSerif = Noto_Serif({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  title: "Vi An Y Quán · Tử Vi Y Lý & Lý Học Đông – Tây",
  description:
    "Hệ thống Tử Vi Đẩu Số & Tử Vi Lạc Việt tích hợp AI Y Lý, cùng Trạch Nhật, Lạc Việt Độn Toán, Tam Thức, Luận Tuổi & Chiêm Tinh – Thần Số Học của Vi An Y Quán.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${notoSerif.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <main className="mx-auto max-w-7xl px-3 pb-16 pt-5 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-border bg-card/80 py-6 text-center text-xs text-muted-foreground print:hidden">
          <div className="mx-auto max-w-7xl px-4">
            <span className="font-serif font-semibold text-primary">
              VI AN Y QUÁN
            </span>{" "}
            · Hệ thống thực hành &amp; tra cứu Lý học Đông – Tây (Tử Vi Y Lý, Trạch Nhật, Lạc Việt Độn Toán, Tam Thức, Luận Tuổi, Dãy Số &amp; Chiêm Tinh).
          </div>
        </footer>
      </body>
    </html>
  );
}
