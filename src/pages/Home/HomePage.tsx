import { HeroSection } from '@widgets/sections/Hero/HeroSection';
import { AboutSection } from '@widgets/sections/About/AboutSection';
import { ProjectsSection } from '@widgets/sections/Projects/ProjectsSection';
import { ApartmentsSection } from '@widgets/sections/Apartments/ApartmentsSection';
import { ProgressSection } from '@widgets/sections/Progress/ProgressSection';
import { GallerySection } from '@widgets/sections/Gallery/GallerySection';
import { TestimonialsSection } from '@widgets/sections/Testimonials/TestimonialsSection';
import { StatsSection } from '@widgets/sections/Stats/StatsSection';
import { ContactSection } from '@widgets/sections/Contact/ContactSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ApartmentsSection />
      <ProgressSection />
      <GallerySection />
      <StatsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
