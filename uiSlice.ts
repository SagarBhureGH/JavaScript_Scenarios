import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  activeSection: string;
  isMobileMenuOpen: boolean;
  isScrolled: boolean;
  theme: 'light' | 'dark';
}

const initialState: UIState = {
  activeSection: 'home',
  isMobileMenuOpen: false,
  isScrolled: false,
  theme: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMobileMenuOpen = action.payload;
    },
    setIsScrolled: (state, action: PayloadAction<boolean>) => {
      state.isScrolled = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
  },
});

export const { 
  setActiveSection, 
  toggleMobileMenu, 
  setMobileMenuOpen,
  setIsScrolled,
  toggleTheme,
  setTheme 
} = uiSlice.actions;

export default uiSlice.reducer;
