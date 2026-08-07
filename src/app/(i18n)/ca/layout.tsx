import { LocaleHtml, localeMetadata, localeViewport } from "@/lib/root-locale";

export const metadata = localeMetadata("ca");
export const viewport = localeViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocaleHtml lang="ca">{children}</LocaleHtml>;
}
