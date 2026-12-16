import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NavigationState {
  activeDropdown: string | null;
  mobileMenuOpen: boolean;
  mobileExpandedId: string | null;
  searchOpen: boolean;
  searchQuery: string;
  quickInquiryOpen: boolean;
  quickInquiryContext: string;
  cookieStatus: 'pending' | 'accepted' | 'declined';
}

const initialState: NavigationState = {
  activeDropdown: null,
  mobileMenuOpen: false,
  mobileExpandedId: null,
  searchOpen: false,
  searchQuery: '',
  quickInquiryOpen: false,
  quickInquiryContext: 'General Inquiry',
  cookieStatus: 'pending',
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setActiveDropdown(state, action: PayloadAction<string | null>) {
      state.activeDropdown = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
      state.mobileExpandedId = null;
    },
    setMobileExpandedId(state, action: PayloadAction<string | null>) {
      state.mobileExpandedId = state.mobileExpandedId === action.payload ? null : action.payload;
    },
    openSearch(state) {
      state.searchOpen = true;
      state.activeDropdown = null;
    },
    closeSearch(state) {
      state.searchOpen = false;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    openQuickInquiry(state, action: PayloadAction<string | undefined>) {
      state.quickInquiryOpen = true;
      state.quickInquiryContext = action.payload || 'General Inquiry';
      state.activeDropdown = null;
      state.mobileMenuOpen = false;
    },
    closeQuickInquiry(state) {
      state.quickInquiryOpen = false;
    },
    setCookieStatus(state, action: PayloadAction<'accepted' | 'declined'>) {
      state.cookieStatus = action.payload;
    },
  },
});

export const {
  setActiveDropdown,
  toggleMobileMenu,
  closeMobileMenu,
  setMobileExpandedId,
  openSearch,
  closeSearch,
  setSearchQuery,
  openQuickInquiry,
  closeQuickInquiry,
  setCookieStatus,
} = navigationSlice.actions;

export default navigationSlice.reducer;
