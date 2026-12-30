import type { Metadata } from "next";
import { EasternSubnav } from "@/components/layout/eastern-subnav";
import { NumberWorkspace } from "@/components/number/number-workspace";

export const metadata: Metadata = {
  title: "Phân Tích Dãy Số (SIM · Tài Khoản · Biển Số) | VI AN Y QUÁN",
  description:
    "Phân tích và so sánh dãy số theo 4 lớp tỷ trọng: Mai Hoa Thể–Dụng, Bát Môn – Lục Nhâm, Bát Cực Linh Số và Âm Dương – Hà Đồ theo cả Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh) và Hệ Phổ Biến.",
};

export default function DaySoPage() {
  return (
    <div className="space-y-6">
      <EasternSubnav />

      <div className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Phân Tích &amp; Chấm Điểm Dãy Số
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Xem mức độ cát hung của số điện thoại, tài khoản ngân hàng, biển số xe
          và so sánh nhiều số ứng viên cùng lúc — hỗ trợ đối chiếu tức thì giữa
          Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh) và Hệ Phổ Biến.
        </p>
      </div>

      <NumberWorkspace />
    </div>
  );
}
