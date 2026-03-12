import { Hero } from '../components/Hero';
import { CategoryGrid } from '../components/CategoryGrid';
import { UniversityFilter } from '../components/UniversityFilter';
import { PopularResources } from '../components/PopularResources';
import { UploadCallout } from '../components/UploadCallout';
import { Features } from '../components/Features';
import { HowItWorks } from '../components/HowItWorks';

export function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <HowItWorks />
      <PopularResources />
      <UploadCallout />
      <UniversityFilter />
      <Features />
    </>
  );
}