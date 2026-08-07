import { LocaleHtml, localeMetadata, localeViewport } from "@/lib/root-locale";

export const metadata = localeMetadata("de");
export const viewport = localeViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocaleHtml lang="de">{children}</LocaleHtml>;
}
