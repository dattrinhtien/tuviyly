import { CheckCircle2, Compass, ListChecks } from "lucide-react";

interface TabGuideBoxProps {
  title?: string;
  purpose: string;
  steps: string;
  goodResult: string;
}

export function TabGuideBox({
  title,
  purpose,
  steps,
  goodResult,
}: TabGuideBoxProps) {
  return (
    <div className="rounded-xl border border-[#b8cfb9] border-l-4 border-l-primary bg-[#eaf2ea] p-3.5 shadow-xs">
      {title && (
        <div className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">
          Hướng dẫn nhanh · {title}
        </div>
      )}
      <div className="grid gap-3 text-xs leading-relaxed sm:grid-cols-3">
        <div className="flex items-start gap-2 rounded-lg bg-white/75 p-2.5">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <div className="font-semibold text-foreground">Mục đích</div>
            <p className="mt-0.5 text-muted-foreground">{purpose}</p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-white/75 p-2.5">
          <ListChecks className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <div className="font-semibold text-foreground">
              Các bước thực hiện
            </div>
            <p className="mt-0.5 text-muted-foreground">{steps}</p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-white/75 p-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <div>
            <div className="font-semibold text-foreground">Thế nào là tốt?</div>
            <p className="mt-0.5 text-muted-foreground">{goodResult}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
