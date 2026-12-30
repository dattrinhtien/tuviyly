import type { Metadata } from "next";
import { EasternSubnav } from "@/components/layout/eastern-subnav";
import { TrachNhatWorkspace } from "@/components/trach-nhat/trach-nhat-workspace";

export const metadata: Metadata = {
  title: "Trạch Nhật — Xem & Lọc Ngày Giờ Tốt Xấu | VI AN Y QUÁN",
  description:
    "Xem ngày tốt xấu theo 12 Trực Kiến Trừ, 28 Sao Nhị Thập Bát Tú, Giờ Hoàng Đạo, hướng Hỷ/Tài Thần và quét lọc ngày đẹp 30–60 ngày tới theo cả Hệ Lạc Việt và Hệ Truyền Thống.",
};

export default function TrachNhatPage() {
  return (
    <div className="space-y-6">
      <EasternSubnav />

      <div className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Trạch Nhật — Xem &amp; Lọc Ngày Giờ Tốt Xấu
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Tra cứu cát hung từng ngày, 12 khung giờ Hoàng Đạo và quét tự động Top
          ngày đẹp nhất cho việc quan trọng theo tuổi gia chủ.
        </p>
      </div>

      <TrachNhatWorkspace />
    </div>
  );
}
