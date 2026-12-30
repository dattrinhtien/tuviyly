import {
  EARTHLY_BRANCHES,
  getSolarHourTableForMonth,
} from "@/data/solar-hours";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";

const FIRST_HALF = [1, 2, 3, 4, 5, 6];
const SECOND_HALF = [7, 8, 9, 10, 11, 12];

function MonthHalfTable({ months }: { months: number[] }) {
  const tables = months.map((m) => getSolarHourTableForMonth(m));

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[640px] border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-muted/60">
            <th className="px-3 py-2.5 font-semibold text-foreground">Giờ</th>
            {months.map((m) => (
              <th
                key={m}
                className="px-3 py-2.5 text-center font-semibold text-foreground"
              >
                Tháng {m}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {EARTHLY_BRANCHES.map((branch, rowIdx) => (
            <tr
              key={branch.index}
              className="border-b border-border last:border-b-0 hover:bg-muted/30"
            >
              <td className="px-3 py-2 font-semibold text-primary">
                {branch.name}
              </td>
              {tables.map((monthSlots, colIdx) => (
                <td
                  key={months[colIdx]}
                  className="px-3 py-2 text-center font-mono text-[11px] text-foreground/90"
                >
                  {monthSlots[rowIdx]?.label ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SolarHourTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bảng Tra Giờ Mặt Trời Tương Ứng Tại Việt Nam</CardTitle>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Trích từ trang 22 tài liệu Lạc Việt Độn Toán (đã hiệu chỉnh theo giờ
          quy ước của nhà nước để phản ánh chênh lệch giờ mặt trời thực tế theo
          từng tháng Dương lịch).
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <MonthHalfTable months={FIRST_HALF} />
        <MonthHalfTable months={SECOND_HALF} />
      </CardContent>
    </Card>
  );
}
