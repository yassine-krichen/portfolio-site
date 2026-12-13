import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { Hero } from '@/components/sections/hero';
import { Work } from '@/components/sections/work';
import { Experience } from '@/components/sections/experience';
import { About } from '@/components/sections/about';
import { Stack } from '@/components/sections/stack';
import { Credentials } from '@/components/sections/credentials';
import { Services } from '@/components/sections/services';
import { Recommendations } from '@/components/sections/recommendations';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Stack />
        <Credentials />
        <Services />
        <Recommendations />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
