
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/lists';

// const initialState = {
//   customLists: [],
//   selectedList: null,
//   status: 'idle',
//   error: null,
// };

// // --- ASYNC THUNKS ---

// // Fetches all lists for the logged-in user
// export const fetchLists = createAsyncThunk('lists/fetchLists', async (_, { rejectWithValue }) => {
//   try {
//     const response = await axios.get(API_URL);
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// // Creates a new, empty list
// export const createList = createAsyncThunk('lists/createList', async (listName, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(API_URL, { name: listName });
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// // Adds a question to a specific list
// export const addQuestionToList = createAsyncThunk('lists/addQuestion', async ({ listId, questionName }, { rejectWithValue }) => {
//   try {
//     const response = await axios.put(`${API_URL}/${listId}/questions`, { questionName, action: 'add' });
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// // --- 1. NEW ASYNC THUNK FOR DELETING A LIST ---
// export const deleteList = createAsyncThunk('lists/deleteList', async (listId, { rejectWithValue }) => {
//   try {
//     // We send a DELETE request to the specific list's endpoint.
//     await axios.delete(`${API_URL}/${listId}`);
//     // On success, we return the ID of the list that was deleted.
//     return listId;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });


// export const listsSlice = createSlice({
//   name: 'lists',
//   initialState,
//   reducers: {
//     selectList: (state, action) => {
//       state.selectedList = action.payload;
//     },
//     clearSelectedList: (state) => {
//       state.selectedList = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // Cases for fetching lists
//       .addCase(fetchLists.pending, (state) => { state.status = 'loading'; })
//       .addCase(fetchLists.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.customLists = action.payload;
//       })
//       .addCase(fetchLists.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload;
//       })
//       // Case for creating a list
//       .addCase(createList.fulfilled, (state, action) => {
//         state.customLists.unshift(action.payload);
//       })
//       // Case for adding a question to a list
//       .addCase(addQuestionToList.fulfilled, (state, action) => {
//         const index = state.customLists.findIndex(list => list._id === action.payload._id);
//         if (index !== -1) {
//           state.customLists[index] = action.payload;
//         }
//         if (state.selectedList?._id === action.payload._id) {
//           state.selectedList = action.payload;
//         }
//       })
//       // --- 2. NEW CASE FOR HANDLING A SUCCESSFUL DELETION ---
//       .addCase(deleteList.fulfilled, (state, action) => {
//         // The `action.payload` is the `listId` we returned from the thunk.
//         // We filter the `customLists` array, keeping only the lists that DO NOT match the deleted ID.
//         state.customLists = state.customLists.filter(list => list._id !== action.payload);
        
//         // If the list that was just deleted was the one currently being viewed,
//         // we clear the `selectedList` to remove it from the main view.
//         if (state.selectedList?._id === action.payload) {
//           state.selectedList = null;
//         }
//       });
//   }
// });

// export const { selectList, clearSelectedList } = listsSlice.actions;
// export default listsSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// --- CHANGE START ---
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/lists`;
// --- CHANGE END ---

const initialState = {
  customLists: [],
  selectedList: null,
  status: 'idle',
  error: null,
};

// --- ASYNC THUNKS ---

export const fetchLists = createAsyncThunk('lists/fetchLists', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const createList = createAsyncThunk('lists/createList', async (listName, { rejectWithValue }) => {
  try {
    const response = await axios.post(API_URL, { name: listName });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const addQuestionToList = createAsyncThunk('lists/addQuestion', async ({ listId, questionName }, { rejectWithValue }) => {
  try {
    const response = await axios.put(`${API_URL}/${listId}/questions`, { questionName, action: 'add' });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const deleteList = createAsyncThunk('lists/deleteList', async (listId, { rejectWithValue }) => {
  try {
    await axios.delete(`${API_URL}/${listId}`);
    return listId;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});


export const listsSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    selectList: (state, action) => {
      state.selectedList = action.payload;
    },
    clearSelectedList: (state) => {
      state.selectedList = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLists.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchLists.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.customLists = action.payload;
      })
      .addCase(fetchLists.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(createList.fulfilled, (state, action) => {
        state.customLists.unshift(action.payload);
      })
      .addCase(addQuestionToList.fulfilled, (state, action) => {
        const index = state.customLists.findIndex(list => list._id === action.payload._id);
        if (index !== -1) {
          state.customLists[index] = action.payload;
        }
        if (state.selectedList?._id === action.payload._id) {
          state.selectedList = action.payload;
        }
      })
      .addCase(deleteList.fulfilled, (state, action) => {
        state.customLists = state.customLists.filter(list => list._id !== action.payload);
        if (state.selectedList?._id === action.payload) {
          state.selectedList = null;
        }
      });
  }
});

export const { selectList, clearSelectedList } = listsSlice.actions;
export default listsSlice.reducer;