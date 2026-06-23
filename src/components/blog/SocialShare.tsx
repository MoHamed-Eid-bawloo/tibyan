import { useLocale } from "@/i18n/LocaleProvider";
import { absoluteUrl } from "@/i18n/paths";
import { getUI } from "@/i18n/ui";

export function SocialShare({ title, path }: { title: string; path: string }) {
  const { locale } = useLocale();
  const ui = getUI(locale);
  const url = encodeURIComponent(absoluteUrl(locale, path));
  const text = encodeURIComponent(title);

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${text}%20${url}`,
      className: "hover:bg-[var(--color-whatsapp)] hover:text-white",
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      className: "hover:bg-foreground hover:text-background",
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      className: "hover:bg-primary hover:text-white",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-foreground">{ui.blog.share}:</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          className={`rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors ${l.className}`}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
