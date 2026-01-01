import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { CarouselSlide } from '@shared/schema';

interface CarouselState {
  slides: CarouselSlide[];
  activeIndex: number;
  isAutoPlaying: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: CarouselState = {
  slides: [],
  activeIndex: 0,
  isAutoPlaying: true,
  isLoading: false,
  error: null,
};

export const fetchSlides = createAsyncThunk('carousel/fetchSlides', async () => {
  const response = await fetch('/api/slides');
  if (!response.ok) {
    throw new Error('Failed to fetch slides');
  }
  return response.json();
});

const carouselSlice = createSlice({
  name: 'carousel',
  initialState,
  reducers: {
    setActiveIndex: (state, action: PayloadAction<number>) => {
      state.activeIndex = action.payload;
    },
    nextSlide: (state) => {
      if (state.slides.length > 0) {
        state.activeIndex = (state.activeIndex + 1) % state.slides.length;
      }
    },
    prevSlide: (state) => {
      if (state.slides.length > 0) {
        state.activeIndex = state.activeIndex === 0 
          ? state.slides.length - 1 
          : state.activeIndex - 1;
      }
    },
    setAutoPlaying: (state, action: PayloadAction<boolean>) => {
      state.isAutoPlaying = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlides.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSlides.fulfilled, (state, action) => {
        state.isLoading = false;
        state.slides = action.payload;
      })
      .addCase(fetchSlides.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch slides';
      });
  },
});

export const { 
  setActiveIndex, 
  nextSlide, 
  prevSlide, 
  setAutoPlaying,
} = carouselSlice.actions;

export default carouselSlice.reducer;
