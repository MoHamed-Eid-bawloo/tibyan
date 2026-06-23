import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconLock, IconMedal, IconClock } from "./Icons";

export function Features() {
  const { locale } = useLocale();
  const ui = getUI(locale);

  const items = [
    { icon: IconLock, ...ui.features.privacy },
    { icon: IconMedal, ...ui.features.quality },
    { icon: IconClock, ...ui.features.speed },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.title}
            className="glass-card flex items-center justify-between gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
          >
            <div className="text-start">
              <div className="text-base font-bold text-foreground">{it.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{it.desc}</div>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <it.icon className="h-6 w-6" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
