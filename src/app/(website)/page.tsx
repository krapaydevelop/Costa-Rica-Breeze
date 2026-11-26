import { getSiteSettings } from "@/lib/site-settings";
import { Hero } from "@/components/homepage/hero";
import { Intro } from "@/components/homepage/intro";
import { ExperiencesGrid } from "@/components/homepage/experiences-grid";
import { RestaurantHighlights } from "@/components/homepage/restaurant-highlights";
import { BarEntertainment } from "@/components/homepage/bar-entertainment";
import { LeisureWellness } from "@/components/homepage/leisure-wellness";
import { UpcomingEvents } from "@/components/homepage/upcoming-events";
import { GalleryPreview } from "@/components/homepage/gallery-preview";
import { Location } from "@/components/homepage/location";
import { ContactCta } from "@/components/homepage/contact-cta";

export const revalidate = 0;

export default async function HomePage() {
  const settings = await getSiteSettings();
  return (
    <main>
      <Hero heading={settings.hero_heading} description={settings.hero_description} />
      <Intro
        brandName={settings.display_name}
        description={settings.description}
        address={settings.address}
      />
      <ExperiencesGrid />
      <RestaurantHighlights />
      <BarEntertainment />
      <LeisureWellness />
      <UpcomingEvents />
      <GalleryPreview />
      <Location address={settings.address} />
      <ContactCta phone={settings.phone} />
    </main>
  );
}
