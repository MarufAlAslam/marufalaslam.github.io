import { notFound } from "next/navigation";
import { dictionaries } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Skills } from "@/components/Skills";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = dictionaries[lang];

  return (
    <>
      <Navbar dict={dict} locale={lang} />
      <main>
        <Hero dict={dict} />
        <About dict={dict} />
        <Experience dict={dict} />
        <Skills dict={dict} />
        <Education dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
