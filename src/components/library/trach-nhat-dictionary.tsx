"use client";

import { useState } from "react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import {
  TWELVE_TRUC,
  TWENTY_EIGHT_MANSIONS,
} from "@/data/trach-nhat-tables";
import { cn } from "@/lib/utils";

export function TrachNhatDictionary() {
  const [sub, setSub] = useState<"truc" | "sao">("truc");

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setSub("truc")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "truc"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          12 Trực Kiến Trừ
        </button>
        <button
          type="button"
          onClick={() => setSub("sao")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "sao"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          28 Sao Nhị Thập Bát Tú
        </button>
      </div>

      {sub === "truc" && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {TWELVE_TRUC.map((t, idx) => (
            <Card key={t.name}>
              <CardContent className="space-y-1.5 p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-bold text-foreground">
                    {idx + 1}. Trực {t.name}
                  </h3>
                  <Badge
                    className={cn(
                      "text-[11px]",
                      t.tier === "Cát" &&
                        "border-emerald-300 bg-emerald-50 text-emerald-800",
                      t.tier === "Bình" &&
                        "border-amber-300 bg-amber-50 text-amber-900",
                      t.tier === "Hung" &&
                        "border-rose-300 bg-rose-50 text-rose-800"
                    )}
                  >
                    {t.tier}
                  </Badge>
                </div>
                <p className="leading-relaxed text-muted-foreground">
                  {t.summary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {sub === "sao" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Bảng Tra 28 Sao Nhị Thập Bát Tú
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">#</th>
                  <th className="py-2 pr-3 font-semibold">Tên Sao</th>
                  <th className="py-2 pr-3 font-semibold">Con vật · Hành</th>
                  <th className="py-2 pr-3 font-semibold">Tính chất</th>
                  <th className="py-2 font-semibold">Ý nghĩa ứng dụng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {TWENTY_EIGHT_MANSIONS.map((m) => (
                  <tr key={m.name} className="hover:bg-muted/30">
                    <td className="py-2 pr-3 text-muted-foreground">
                      {m.index + 1}
                    </td>
                    <td className="py-2 pr-3 font-semibold text-foreground">
                      Sao {m.name}
                    </td>
                    <td className="py-2 pr-3 text-muted-foreground">
                      {m.animal} ({m.element})
                    </td>
                    <td className="py-2 pr-3">
                      <Badge
                        className={cn(
                          "text-[10px]",
                          m.isAuspicious
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                            : "border-rose-300 bg-rose-50 text-rose-800"
                        )}
                      >
                        {m.isAuspicious ? "Cát tinh" : "Hung tinh"}
                      </Badge>
                    </td>
                    <td className="py-2 text-muted-foreground">{m.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
