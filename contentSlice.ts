import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Service, Benefit, ContactInfo, SiteContent } from '@shared/schema';

interface ContentState {
  services: Service[];
  benefits: Benefit[];
  aboutText: string;
  contactInfo: ContactInfo;
  isLoading: boolean;
  error: string | null;
}

const initialState: ContentState = {
  services: [],
  benefits: [],
  aboutText: '',
  contactInfo: {
    address: '',
    phone: [],
    email: '',
  },
  isLoading: false,
  error: null,
};

export const fetchSiteContent = createAsyncThunk('content/fetchSiteContent', async () => {
  const response = await fetch('/api/content');
  if (!response.ok) {
    throw new Error('Failed to fetch site content');
  }
  return response.json() as Promise<SiteContent>;
});

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setServices: (state, action: PayloadAction<Service[]>) => {
      state.services = action.payload;
    },
    setBenefits: (state, action: PayloadAction<Benefit[]>) => {
      state.benefits = action.payload;
    },
    setAboutText: (state, action: PayloadAction<string>) => {
      state.aboutText = action.payload;
    },
    setContactInfo: (state, action: PayloadAction<ContactInfo>) => {
      state.contactInfo = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSiteContent.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSiteContent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.services = action.payload.services;
        state.benefits = action.payload.benefits;
        state.aboutText = action.payload.aboutText;
        state.contactInfo = action.payload.contactInfo;
      })
      .addCase(fetchSiteContent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch content';
      });
  },
});

export const { 
  setServices, 
  setBenefits, 
  setAboutText, 
  setContactInfo,
} = contentSlice.actions;

export default contentSlice.reducer;
