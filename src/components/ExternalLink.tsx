import { useLang } from '../i18n/LanguageContext';

/** Renders a link only for a real https address, so an empty or mistyped one is never clickable. */
export function ExternalLink({ url, label, className = 'btn' }: { url: string; label: string; className?: string }) {
  const { t } = useLang();
  if (!/^https:\/\//i.test(url)) return null;
  return <a className={className} href={url} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> ({t.ui.opensNewTab})</span></a>;
}
