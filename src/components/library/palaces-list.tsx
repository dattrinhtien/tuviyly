import { Card, CardContent } from "@/components/ui/primitives";
import { BAT_MON_LIST, LUC_NHAM_LIST } from "@/data/lvdt-dictionary";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";

export function PalacesList() {
  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-foreground">
          8 Cung Bát Môn (Quẻ Ngoại · Dương)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {BAT_MON_LIST.map((p) => (
            <Card key={p.name}>
              <CardContent className="space-y-2 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-bold text-foreground">
                    {p.index}. {p.name}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-xs font-medium",
                      getElementBadgeClass(p.element)
                    )}
                  >
                    {p.element} · Số {p.numbers.join(",")}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {p.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Hướng: {p.direction} · Màu: {p.color}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-foreground">
          6 Cung Lục Nhâm (Quẻ Nội · Âm)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LUC_NHAM_LIST.map((p) => (
            <Card key={p.name}>
              <CardContent className="space-y-2 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-bold text-foreground">
                    {p.index}. {p.name}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-xs font-medium",
                      getElementBadgeClass(p.element)
                    )}
                  >
                    {p.element} · Số {p.numbers.join(", ")}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {p.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Hướng: {p.direction} · Màu: {p.color}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
