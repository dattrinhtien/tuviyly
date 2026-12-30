import type { Metadata } from "next";
import { WesternWorkspace } from "@/components/western/western-workspace";

export const metadata: Metadata = {
  title: "Dự Đoán Phương Tây (Thần Số Học · Chiêm Tinh Học) | VI AN Y QUÁN",
  description:
    "Tra cứu Thần Số Học Pythagoras đầy đủ (Đường Đời, Sứ Mệnh, Linh Hồn, Biểu đồ Ngày Sinh, 4 Đỉnh Cao) và Chiêm Tinh Học Phương Tây (Mặt Trời, Mặt Trăng, Cung Mọc, Synastry).",
};

export default function PhuongTayPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Dự Đoán Phương Tây
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Khám phá bản thân và độ tương hợp theo 2 hệ thống kinh điển của Phương
          Tây: Thần Số Học Pythagoras và Chiêm Tinh Học 12 Cung Hoàng Đạo.
        </p>
      </div>

      <WesternWorkspace />
    </div>
  );
}
