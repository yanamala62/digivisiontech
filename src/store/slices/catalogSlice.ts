import { createSlice } from '@reduxjs/toolkit';
import { SOLUTIONS_DATA } from '../../data/solutionsData';
import { PRODUCTS_DATA } from '../../data/productsData';
import {
  CASE_STUDIES_DATA,
  CLIENT_LOGOS,
  HERO_SLIDES,
  INDUSTRIES_DATA,
  INFO_PAGES,
  MEDIA_HIGHLIGHTS,
  STATS_COUNTERS,
  TESTIMONIALS_DATA,
} from '../../data/homeExtraData';
import {
  CaseStudyItem,
  HeroSlide,
  IndustryItem,
  InfoPageData,
  ProductItem,
  SolutionItem,
  TestimonialItem,
} from '../../types/site';

interface CatalogState {
  heroSlides: HeroSlide[];
  solutions: SolutionItem[];
  products: ProductItem[];
  industries: IndustryItem[];
  caseStudies: CaseStudyItem[];
  testimonials: TestimonialItem[];
  clientLogos: string[];
  stats: typeof STATS_COUNTERS;
  mediaHighlights: typeof MEDIA_HIGHLIGHTS;
  infoPages: Record<string, InfoPageData>;
}

const initialState: CatalogState = {
  heroSlides: HERO_SLIDES,
  solutions: SOLUTIONS_DATA,
  products: PRODUCTS_DATA,
  industries: INDUSTRIES_DATA,
  caseStudies: CASE_STUDIES_DATA,
  testimonials: TESTIMONIALS_DATA,
  clientLogos: CLIENT_LOGOS,
  stats: STATS_COUNTERS,
  mediaHighlights: MEDIA_HIGHLIGHTS,
  infoPages: INFO_PAGES,
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
});

export default catalogSlice.reducer;
