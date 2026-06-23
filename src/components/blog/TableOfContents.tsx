import type { ArticleSection } from "@/content/blog/types";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";

export function TableOfContents({ sections }: { sections: ArticleSection[] }) {
  const { locale } = useLocale();
  const ui = getUI(locale);
  const headings = sections.filter((s) => s.level === 2);

  if (!headings.length) return null;

  return (
    <nav
      aria-label={ui.blog.toc}
      className="glass-card sticky top-24 rounded-2xl p-5 md:p-6"
    >
      <h2 className="text-sm font-bold uppercase tracking-wide text-foreground">
        {ui.blog.toc}
      </h2>
      <ul className="mt-4 space-y-2">
        {headings.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="block text-sm text-muted-foreground transition-colors hover:text-[var(--color-gold)]"
            >
              {s.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
