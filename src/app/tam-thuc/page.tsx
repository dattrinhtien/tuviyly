import type { Metadata } from "next";
import { EasternSubnav } from "@/components/layout/eastern-subnav";
import { TamThucWorkspace } from "@/components/tam-thuc/tam-thuc-workspace";

export const metadata: Metadata = {
  title: "Tam Thức Cổ Điển (Kỳ Môn · Đại Lục Nhâm · Thái Ất) | VI AN Y QUÁN",
  description:
    "Lập bàn Thời Gia Kỳ Môn Độn Giáp 9 cung, Đại Lục Nhâm Tứ Khóa – Tam Truyền và Thái Ất Thần Số theo Tiết khí thiên văn, hỗ trợ đối chiếu Hệ Lạc Việt & Hệ Truyền Thống.",
};

export default function TamThucPage() {
  return (
    <div className="space-y-6">
      <EasternSubnav />

      <div className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Tam Thức Cổ Điển (Kỳ Môn · Đại Lục Nhâm · Thái Ất)
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Ba bộ môn dự báo uyên thâm nhất của Lý học Phương Đông — lập bàn tự
          động theo 24 Tiết khí &amp; Tứ Trụ, hỗ trợ đối chiếu Hệ Lạc Việt và Hệ
          Truyền Thống.
        </p>
      </div>

      <TamThucWorkspace />
    </div>
  );
}
