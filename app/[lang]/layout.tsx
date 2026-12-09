import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { Background } from "@/components/Background";
import { CustomCursor } from "@/components/CustomCursor";
import { LangSync } from "@/components/LangSync";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Companion } from "@/components/robot/Companion";
import { Loader } from "@/components/Loader";

// Static export: only /en/ and /de/ exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = dictionaries[lang];
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: `/${lang}/`,
      languages: { en: "/en/", de: "/de/" },
    },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      locale: d.meta.ogLocale,
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <MotionProvider>
      <LangSync lang={lang} />
      <SmoothScroll />
      <Background />
      <CustomCursor />
      <ScrollProgress />
      <Loader dict={dictionaries[lang]} />
      <Companion dict={dictionaries[lang]} />
      {children}
    </MotionProvider>
  );
}
