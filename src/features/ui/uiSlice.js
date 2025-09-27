// // src/features/ui/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Keeps track of the view mode: 'pattern' or 'practice'
  viewMode: 'pattern', 
  // NEW: Manages the visibility of the statistics modal across the app
  isStatisticsModalOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // This action toggles the view mode
    toggleViewMode: (state) => {
      state.viewMode = state.viewMode === 'pattern' ? 'practice' : 'pattern';
    },
    // NEW: This action opens the statistics modal
    openStatisticsModal: (state) => {
      state.isStatisticsModalOpen = true;
    },
    // NEW: This action closes the statistics modal
    closeStatisticsModal: (state) => {
      state.isStatisticsModalOpen = false;
    },
  },
});

// Export all the actions
export const { 
  toggleViewMode, 
  openStatisticsModal, 
  closeStatisticsModal 
} = uiSlice.actions;

export default uiSlice.reducer;