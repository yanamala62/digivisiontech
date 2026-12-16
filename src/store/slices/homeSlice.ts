import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DomainKey, ProductTabKey } from '../../types/site';

interface HomeState {
  heroSlideIndex: number;
  activeSolutionTab: DomainKey;
  solutionCarouselOffset: number;
  activeProductTab: ProductTabKey;
  productCarouselOffset: number;
  caseStudyOffset: number;
  testimonialIndex: number;
  clientLogoOffset: number;
  megaMenuCategoryTab: Record<string, string>;
}

const initialState: HomeState = {
  heroSlideIndex: 0,
  activeSolutionTab: 'video-surveillance',
  solutionCarouselOffset: 0,
  activeProductTab: 'access-control-time-attendance',
  productCarouselOffset: 0,
  caseStudyOffset: 0,
  testimonialIndex: 0,
  clientLogoOffset: 0,
  megaMenuCategoryTab: {
    solution: 'video-surveillance',
    products: 'access-control',
    support: 'support-center',
  },
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    setHeroSlide(state, action: PayloadAction<number>) {
      state.heroSlideIndex = action.payload;
    },
    nextHeroSlide(state, action: PayloadAction<number>) {
      state.heroSlideIndex = (state.heroSlideIndex + 1) % action.payload;
    },
    prevHeroSlide(state, action: PayloadAction<number>) {
      state.heroSlideIndex = (state.heroSlideIndex - 1 + action.payload) % action.payload;
    },
    setActiveSolutionTab(state, action: PayloadAction<DomainKey>) {
      state.activeSolutionTab = action.payload;
      state.solutionCarouselOffset = 0;
    },
    shiftSolutionCarousel(state, action: PayloadAction<{ delta: number; total: number }>) {
      const { delta, total } = action.payload;
      if (total <= 0) return;
      state.solutionCarouselOffset = (state.solutionCarouselOffset + delta + total) % total;
    },
    setActiveProductTab(state, action: PayloadAction<ProductTabKey>) {
      state.activeProductTab = action.payload;
      state.productCarouselOffset = 0;
    },
    shiftProductCarousel(state, action: PayloadAction<{ delta: number; total: number }>) {
      const { delta, total } = action.payload;
      if (total <= 0) return;
      state.productCarouselOffset = (state.productCarouselOffset + delta + total) % total;
    },
    shiftCaseStudies(state, action: PayloadAction<{ delta: number; total: number }>) {
      const { delta, total } = action.payload;
      if (total <= 0) return;
      state.caseStudyOffset = (state.caseStudyOffset + delta + total) % total;
    },
    setTestimonialIndex(state, action: PayloadAction<number>) {
      state.testimonialIndex = action.payload;
    },
    shiftTestimonials(state, action: PayloadAction<{ delta: number; total: number }>) {
      const { delta, total } = action.payload;
      if (total <= 0) return;
      state.testimonialIndex = (state.testimonialIndex + delta + total) % total;
    },
    shiftClientLogos(state, action: PayloadAction<{ delta: number; total: number }>) {
      const { delta, total } = action.payload;
      if (total <= 0) return;
      state.clientLogoOffset = (state.clientLogoOffset + delta + total) % total;
    },
    setMegaMenuCategoryTab(state, action: PayloadAction<{ menuId: string; categoryKey: string }>) {
      state.megaMenuCategoryTab[action.payload.menuId] = action.payload.categoryKey;
    },
  },
});

export const {
  setHeroSlide,
  nextHeroSlide,
  prevHeroSlide,
  setActiveSolutionTab,
  shiftSolutionCarousel,
  setActiveProductTab,
  shiftProductCarousel,
  shiftCaseStudies,
  setTestimonialIndex,
  shiftTestimonials,
  shiftClientLogos,
  setMegaMenuCategoryTab,
} = homeSlice.actions;

export default homeSlice.reducer;
