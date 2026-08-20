import {
  HomeHeroSection,
  HomeBrandsMarquee,
  HomeRecentlyViewedSection,
  HomeCategoriesSection,
  HomeSegmentSection,
  HomeBestSellersSection,
  HomeTrustStrip,
  HomeTestimonialsSection,
} from "@/components/home-sections";
import { getStorefrontProducts } from "@/lib/product-repository";
import { getSiteContent } from "@/lib/content-repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const catalogProducts = await getStorefrontProducts();
  const { hero, settings } = getSiteContent();

  return (
    <>
      <HomeHeroSection hero={hero} />
      <HomeBrandsMarquee />
      <HomeRecentlyViewedSection />
      <HomeCategoriesSection />
      <HomeSegmentSection />
      <HomeBestSellersSection catalogProducts={catalogProducts} />
      <HomeTrustStrip />
      <HomeTestimonialsSection contact={settings} />
    </>
  );
}
