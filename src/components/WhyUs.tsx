import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconCheck } from "./Icons";

export function WhyUs() {
  const { locale } = useLocale();
  const ui = getUI(locale);

  return (
    <section id="why" className="border-y border-border bg-[var(--color-surface)]/40">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.why.title}</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ui.why.items.map((r) => (
            <div key={r.t} className="glass-card rounded-2xl p-6 transition-transform hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <IconCheck className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-foreground">{r.t}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
