import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NavigationState {
  activeDropdown: string | null;
  mobileMenuOpen: boolean;
  mobileExpandedId: string | null;
  searchOpen: boolean;
  searchQuery: string;
}

const initialState: NavigationState = {
  activeDropdown: null,
  mobileMenuOpen: false,
  mobileExpandedId: null,
  searchOpen: false,
  searchQuery: '',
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
} = navigationSlice.actions;

export default navigationSlice.reducer;
