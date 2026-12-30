"use client";

import { HexagramLines } from "@/components/divination/hexagram-lines";
import { IChingScripturePanel } from "@/components/divination/iching-scripture-panel";
import { getHexagramScripture } from "@/data/iching-texts";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { NumberAnalysisResult } from "@/types/number-divination";

interface NumberDetailLayersProps {
  result: NumberAnalysisResult;
}

export function NumberDetailLayers({ result }: NumberDetailLayersProps) {
  const { layer1MaiHoa, layer2DonToan, layer3BatCuc, layer4YinYangHaDo } = result;
  const mh = layer1MaiHoa.maiHoaResult;

  return (
    <div className="space-y-4">
      {/* Lớp 1: Mai Hoa & Thể–Dụng */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">
            Lớp 1 (30%) · Quẻ Mai Hoa &amp; Thể–Dụng (
            {result.school === "lac-viet"
              ? "Mai Hoa Việt Dịch"
              : "Mai Hoa Thiệu Khang Tiết"}
            )
          </CardTitle>
          <Badge>{layer1MaiHoa.score}/100</Badge>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          <p className="text-muted-foreground">
            Nửa đầu <strong className="text-foreground">{layer1MaiHoa.firstHalfDigits}</strong> (tổng{" "}
            {layer1MaiHoa.firstSum}) → Thượng quái · Nửa sau{" "}
            <strong className="text-foreground">{layer1MaiHoa.secondHalfDigits}</strong> (tổng{" "}
            {layer1MaiHoa.secondSum}) → Hạ quái · Tổng {layer1MaiHoa.totalSum} →{" "}
            <strong className="text-foreground">Hào {mh.movingLine} động</strong>.
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "Quẻ Chủ (Hiện tại)",
                hex: mh.mainHexagram,
                lines: mh.mainLines,
                moving: mh.movingLine,
              },
              {
                title: "Quẻ Hỗ (Quá trình)",
                hex: mh.nuclearHexagram,
                lines: mh.nuclearLines,
                moving: null,
              },
              {
                title: "Quẻ Biến (Kết quả)",
                hex: mh.changedHexagram,
                lines: mh.changedLines,
                moving: null,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-lg border border-border bg-muted/20 p-3 text-center"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {item.title}
                </span>
                <div className="mt-1 font-serif text-sm font-bold text-foreground">
                  #{item.hex.kingWen}. {item.hex.name}
                </div>
                <div className="my-2">
                  <HexagramLines
                    lines={item.lines}
                    movingLines={item.moving ? [item.moving] : []}
                    compact
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {item.hex.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-1 rounded-lg border border-border bg-card p-3">
            <div>
              <strong>Thể–Dụng Quẻ Chủ:</strong> {layer1MaiHoa.mainTiYongLabel}
            </div>
            <div>
              <strong>Thể–Dụng Quẻ Biến:</strong>{" "}
              {layer1MaiHoa.changedTiYongLabel}
            </div>
            {layer1MaiHoa.ownerFitNote && (
              <div className="text-primary">
                <strong>Đối chiếu bản mệnh chủ nhân:</strong>{" "}
                {layer1MaiHoa.ownerFitNote}
              </div>
            )}
          </div>

          <IChingScripturePanel
            hexagramName={mh.mainHexagram.name}
            scripture={getHexagramScripture(mh.mainHexagram.kingWen)}
            movingLines={[mh.movingLine]}
          />
        </CardContent>
      </Card>

      {/* Lớp 2: Bát Môn – Lục Nhâm */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">
            Lớp 2 (25%) · Bát Môn – Lục Nhâm (Ngoại – Nội)
          </CardTitle>
          <Badge>{layer2DonToan.score}/100</Badge>
        </CardHeader>
        <CardContent className="space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-base font-bold text-primary">
              {layer2DonToan.fullName}
            </span>
            <Badge variant="outline">
              Bát Môn: {layer2DonToan.batMon} ({layer2DonToan.batMonElement})
            </Badge>
            <Badge variant="outline">
              Lục Nhâm: {layer2DonToan.lucNham} ({layer2DonToan.lucNhamElement})
            </Badge>
          </div>
          <p className="text-muted-foreground">
            <strong>Hệ quy chiếu:</strong> {layer2DonToan.batMonNote} ·{" "}
            <strong className="text-foreground">
              {layer2DonToan.outerInnerRelation}
            </strong>
          </p>
          <div className="rounded-lg border border-border bg-muted/20 p-3 leading-relaxed text-foreground">
            {layer2DonToan.dictionaryMeaning}
          </div>
        </CardContent>
      </Card>

      {/* Lớp 3: Bát Cực Linh Số */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">
            Lớp 3 (25%) · Bát Cực Linh Số (Du Niên 8 Sao)
          </CardTitle>
          <Badge>{layer3BatCuc.score}/100</Badge>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <p className="text-muted-foreground">{layer3BatCuc.summary}</p>
          {layer3BatCuc.pairs.length > 0 && (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {layer3BatCuc.pairs.map((p, idx) => {
                const isLast = idx === layer3BatCuc.pairs.length - 1;
                return (
                  <div
                    key={`${p.rawPair}-${idx}`}
                    className={cn(
                      "rounded-lg border p-2.5",
                      p.isAuspicious
                        ? "border-emerald-200 bg-emerald-50/60"
                        : "border-rose-200 bg-rose-50/50"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-foreground">
                        {p.rawPair}
                        {isLast && (
                          <span className="ml-1.5 rounded bg-primary/15 px-1.5 py-0.5 font-sans text-[10px] text-primary">
                            Cặp đuôi
                          </span>
                        )}
                      </span>
                      <span
                        className={cn(
                          "font-semibold",
                          p.isAuspicious ? "text-emerald-800" : "text-rose-800"
                        )}
                      >
                        {p.star} (Cấp {p.level})
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {p.meaning}
                      {p.hasZeroHidden ? " (Có số 0 ẩn khí)." : ""}
                      {p.hasFiveBridge ? " (Có số 5 khuếch đại/cầu nối)." : ""}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lớp 4: Âm Dương & Hà Đồ */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">
            Lớp 4 (20%) · Cân Bằng Âm Dương &amp; Độ Số Hà Đồ
          </CardTitle>
          <Badge>{layer4YinYangHaDo.score}/100</Badge>
        </CardHeader>
        <CardContent className="space-y-1.5 text-xs text-muted-foreground">
          <p>
            <strong className="text-foreground">Tỷ lệ Âm – Dương:</strong>{" "}
            {layer4YinYangHaDo.oddCount} số Lẻ (Dương) /{" "}
            {layer4YinYangHaDo.evenCount} số Chẵn (Âm) →{" "}
            <strong className="text-foreground">
              {layer4YinYangHaDo.balanceLabel}
            </strong>
            .
          </p>
          <p>
            <strong className="text-foreground">Hành nổi trội:</strong>{" "}
            {layer4YinYangHaDo.dominantElement}
            {layer4YinYangHaDo.missingElements.length > 0
              ? ` · Khuyết hành: ${layer4YinYangHaDo.missingElements.join(", ")}.`
              : " · Đủ cả 5 hành (Ngũ hành tuần hoàn)."}
          </p>
          {layer4YinYangHaDo.ownerFitNote && (
            <p className="text-primary">
              <strong>Hợp bản mệnh chủ nhân:</strong>{" "}
              {layer4YinYangHaDo.ownerFitNote}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
