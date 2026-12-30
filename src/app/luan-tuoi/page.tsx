import type { Metadata } from "next";
import { AgeWorkspace } from "@/components/age/age-workspace";
import { EasternSubnav } from "@/components/layout/eastern-subnav";

export const metadata: Metadata = {
  title: "Luận Tuổi Lạc Việt & Sinh Con (SCLV) | VI AN Y QUÁN",
  description:
    "Luận tương tác gia đình theo chuẩn Lạc Việt (Thiên Can & Hà Đồ, Thân Mệnh & Cung Phi Lạc Việt, Địa Chi), chọn năm sinh con, chọn tuổi kết hôn và lọc tháng cấn bầu SCLV.",
};

export default function LuanTuoiPage() {
  return (
    <div className="space-y-6">
      <EasternSubnav />

      <div className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Luận Tuổi Lạc Việt &amp; Sinh Con (SCLV)
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Giúp bạn xem mức độ hòa hợp trong gia đình, chọn năm sinh con hợp tuổi
          bố mẹ, tìm tuổi kết hôn thuận hòa và lập kế hoạch tháng cấn bầu sinh
          con trai/gái. Chọn 1 trong 4 mục bên dưới để xem hướng dẫn cụ thể.
        </p>
      </div>

      <AgeWorkspace />
    </div>
  );
}
