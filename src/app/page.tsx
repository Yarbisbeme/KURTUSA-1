import { TopBanners } from '@/components/TopBanners';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { CategoryIndex } from '@/components/CategoryIndex';
import { LayersSection } from '@/components/LayersSection';
import { SuitLineup } from '@/components/SuitLineup';
import { MarqueeBar } from '@/components/MarqueeBar';
import { LoadoutBuilder } from '@/components/LoadoutBuilder';
import { FieldArchive } from '@/components/FieldArchive';
import { CustomShop } from '@/components/CustomShop';
import { TrustPillars } from '@/components/TrustPillars';
import { SiteFooter } from '@/components/SiteFooter';
import { CartDrawer } from '@/components/CartDrawer';
import { Toast } from '@/components/Toast';
import { ScrollCoordinator } from '@/components/ScrollCoordinator';

export default function HomePage() {
  return (
    <>
      <TopBanners />
      <SiteHeader />

      <main id="top">
        <HeroSection />
        <CategoryIndex />
        <LayersSection />
        <SuitLineup />
        <MarqueeBar />
        <LoadoutBuilder />
        <FieldArchive />
        <CustomShop />
        <TrustPillars />
      </main>

      <SiteFooter />
      <CartDrawer />
      <Toast />
      <ScrollCoordinator />
    </>
  );
}
