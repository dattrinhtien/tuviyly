import type { Metadata } from "next";
import { DivinationWorkspace } from "@/components/divination/workspace";
import { EasternSubnav } from "@/components/layout/eastern-subnav";

export const metadata: Metadata = {
  title: "Lập Quẻ Đa Phương Pháp | VI AN Y QUÁN",
  description:
    "Lập quẻ Lạc Việt Độn Toán, Mai Hoa Việt Dịch, Mai Hoa Dịch Số, Lục Nhâm Tiểu Độn, Bát Môn Miền Nam và Gieo Quẻ 3 Đồng Xu.",
};

export default function LapQuePage() {
  return (
    <div className="space-y-6">
      <EasternSubnav />
      <DivinationWorkspace />
    </div>
  );
}
