
// // src/features/questions/questionsSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';
// import { logoutUser } from '../auth/authSlice';

// const API_URL = 'http://localhost:5000/api';

// // Fetches the initial set of all topics and the logged-in user's progress.
// export const fetchInitialData = createAsyncThunk(
//   'questions/fetchInitialData',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axios.get(`${API_URL}/data`);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message);
//     }
//   }
// );

// // Saves the user's entire progress object to the backend.
// export const saveUserProgress = createAsyncThunk(
//   'questions/saveUserProgress',
//   async (progressData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(`${API_URL}/progress`, progressData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message);
//     }
//   }
// );

// // This constant holds the default empty state for this slice.
// // It's used for initialization and for resetting the state on logout.
// const initialState = {
//   topics: [],
//   selectedTopic: null,
//   solvedQuestions: {},
//   starredQuestions: {},
//   questionNotes: {},
//   solveDates: {},
//   revisionPlan: {
//     isActive: false,
//     selectedTopics: [],
//     questionsPerDay: 5,
//     dailyQuestions: [],
//     seenToday: [],
//     planGeneratedTimestamp: null,
//   },
//   highlightedQuestion: null,
//   status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
//   error: null,
// };

// export const questionsSlice = createSlice({
//   name: 'questions',
//   initialState,
//   // Synchronous actions that modify the state directly.
//   reducers: {
//     setSelectedTopic: (state, action) => {
//       state.selectedTopic = action.payload;
//     },
//     setHighlightedQuestion: (state, action) => {
//       state.highlightedQuestion = action.payload;
//     },
//     toggleQuestionSolved: (state, action) => {
//       const questionName = action.payload;
//       if (state.solvedQuestions[questionName]) {
//         delete state.solvedQuestions[questionName];
//         delete state.solveDates[questionName];
//       } else {
//         state.solvedQuestions[questionName] = true;
//         state.solveDates[questionName] = Date.now();
//       }
//     },
//     toggleQuestionStarred: (state, action) => {
//       const questionName = action.payload;
//       if (state.starredQuestions[questionName]) {
//         delete state.starredQuestions[questionName];
//       } else {
//         state.starredQuestions[questionName] = true;
//       }
//     },
//     updateQuestionNote: (state, action) => {
//       const { questionName, note } = action.payload;
//       state.questionNotes[questionName] = note;
//     },
//     deleteQuestionNote: (state, action) => {
//       const questionName = action.payload;
//       delete state.questionNotes[questionName];
//     },
//     startRevisionPlan: (state, action) => {
//       state.revisionPlan.isActive = true;
//       state.revisionPlan.selectedTopics = action.payload.topics;
//       state.revisionPlan.questionsPerDay = action.payload.questionsPerDay;
//       state.revisionPlan.dailyQuestions = [];
//       state.revisionPlan.seenToday = [];
//       state.revisionPlan.planGeneratedTimestamp = Date.now();
//     },
//     generateNextRevisionBatch: (state) => {
//       if (!state.revisionPlan.isActive) return;
//       const allQuestionsMap = new Map();
//       state.topics.forEach(t => t.patterns.forEach(p => Object.values(p.questions).forEach(qL => qL.forEach(q => allQuestionsMap.set(q.name, { ...q, pattern: p.name, topic: t.name })))));
//       const revisionPool = [];
//       const selectedTopicsSet = new Set(state.revisionPlan.selectedTopics);
//       const seenTodaySet = new Set(state.revisionPlan.seenToday || []);
//       for (const questionName in state.solvedQuestions) {
//         if (state.solvedQuestions[questionName]) {
//           const details = allQuestionsMap.get(questionName);
//           if (details && selectedTopicsSet.has(details.topic) && !seenTodaySet.has(questionName)) {
//             revisionPool.push({ name: questionName, solveDate: state.solveDates[questionName] || 0 });
//           }
//         }
//       }
//       revisionPool.sort((a, b) => a.solveDate - b.solveDate);
//       const nextBatch = revisionPool.slice(0, state.revisionPlan.questionsPerDay);
//       state.revisionPlan.dailyQuestions = nextBatch;
//       if (!state.revisionPlan.seenToday) state.revisionPlan.seenToday = [];
//       state.revisionPlan.seenToday.push(...nextBatch.map(q => q.name));
//       state.revisionPlan.planGeneratedTimestamp = Date.now();
//     },
//     stopRevisionPlan: (state) => {
//       state.revisionPlan = initialState.revisionPlan;
//     },
//   },
//   // Handles the state changes for our asynchronous thunks.
//   extraReducers: (builder) => {
//     builder
//       // Cases for fetching data
//       .addCase(fetchInitialData.pending, (state) => {
//         state.status = 'loading';
//       })
//       .addCase(fetchInitialData.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         const { topics, userProgress } = action.payload;
//         state.topics = topics;
//         state.solvedQuestions = userProgress.solvedQuestions || {};
//         state.solveDates = userProgress.solveDates || {};
//         state.starredQuestions = userProgress.starredQuestions || {};
//         state.questionNotes = userProgress.questionNotes || {};
//         state.revisionPlan = userProgress.revisionPlan || initialState.revisionPlan;
//         if (!state.selectedTopic && topics.length > 0) {
//           state.selectedTopic = topics[0].name;
//         }
//       })
//       .addCase(fetchInitialData.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload;
//       })
//       // Cases for saving data
//       .addCase(saveUserProgress.pending, (state) => {
//         // You could add a 'isSaving' status here if needed
//       })
//       .addCase(saveUserProgress.fulfilled, (state) => {
//         console.log('Progress saved successfully.');
//       })
//       .addCase(saveUserProgress.rejected, (state, action) => {
//         console.error('Failed to save progress:', action.payload);
//       })
//       // Case for resetting state on logout
//       .addCase(logoutUser.fulfilled, () => {
//         return initialState;
//       });
//   },
// });

// export const {
//   setSelectedTopic,
//   setHighlightedQuestion,
//   toggleQuestionSolved,
//   toggleQuestionStarred,
//   updateQuestionNote,
//   deleteQuestionNote,
//   startRevisionPlan,
//   generateNextRevisionBatch,
//   stopRevisionPlan,
// } = questionsSlice.actions;

// export default questionsSlice.reducer;

// src/features/questions/questionsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { logoutUser } from '../auth/authSlice';

// --- CHANGE START ---
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api`;
// --- CHANGE END ---

export const fetchInitialData = createAsyncThunk(
  'questions/fetchInitialData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/data`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message);
    }
  }
);

export const saveUserProgress = createAsyncThunk(
  'questions/saveUserProgress',
  async (progressData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/progress`, progressData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message);
    }
  }
);

const initialState = {
  topics: [],
  selectedTopic: null,
  solvedQuestions: {},
  starredQuestions: {},
  questionNotes: {},
  solveDates: {},
  revisionPlan: {
    isActive: false,
    selectedTopics: [],
    questionsPerDay: 5,
    dailyQuestions: [],
    seenToday: [],
    planGeneratedTimestamp: null,
  },
  highlightedQuestion: null,
  status: 'idle',
  error: null,
};

export const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    setSelectedTopic: (state, action) => {
      state.selectedTopic = action.payload;
    },
    setHighlightedQuestion: (state, action) => {
      state.highlightedQuestion = action.payload;
    },
    toggleQuestionSolved: (state, action) => {
      const questionName = action.payload;
      if (state.solvedQuestions[questionName]) {
        delete state.solvedQuestions[questionName];
        delete state.solveDates[questionName];
      } else {
        state.solvedQuestions[questionName] = true;
        state.solveDates[questionName] = Date.now();
      }
    },
    toggleQuestionStarred: (state, action) => {
      const questionName = action.payload;
      if (state.starredQuestions[questionName]) {
        delete state.starredQuestions[questionName];
      } else {
        state.starredQuestions[questionName] = true;
      }
    },
    updateQuestionNote: (state, action) => {
      const { questionName, note } = action.payload;
      state.questionNotes[questionName] = note;
    },
    deleteQuestionNote: (state, action) => {
      const questionName = action.payload;
      delete state.questionNotes[questionName];
    },
    startRevisionPlan: (state, action) => {
      state.revisionPlan.isActive = true;
      state.revisionPlan.selectedTopics = action.payload.topics;
      state.revisionPlan.questionsPerDay = action.payload.questionsPerDay;
      state.revisionPlan.dailyQuestions = [];
      state.revisionPlan.seenToday = [];
      state.revisionPlan.planGeneratedTimestamp = Date.now();
    },
    generateNextRevisionBatch: (state) => {
      if (!state.revisionPlan.isActive) return;
      const allQuestionsMap = new Map();
      state.topics.forEach(t => t.patterns.forEach(p => Object.values(p.questions).forEach(qL => qL.forEach(q => allQuestionsMap.set(q.name, { ...q, pattern: p.name, topic: t.name })))));
      const revisionPool = [];
      const selectedTopicsSet = new Set(state.revisionPlan.selectedTopics);
      const seenTodaySet = new Set(state.revisionPlan.seenToday || []);
      for (const questionName in state.solvedQuestions) {
        if (state.solvedQuestions[questionName]) {
          const details = allQuestionsMap.get(questionName);
          if (details && selectedTopicsSet.has(details.topic) && !seenTodaySet.has(questionName)) {
            revisionPool.push({ name: questionName, solveDate: state.solveDates[questionName] || 0 });
          }
        }
      }
      revisionPool.sort((a, b) => a.solveDate - b.solveDate);
      const nextBatch = revisionPool.slice(0, state.revisionPlan.questionsPerDay);
      state.revisionPlan.dailyQuestions = nextBatch;
      if (!state.revisionPlan.seenToday) state.revisionPlan.seenToday = [];
      state.revisionPlan.seenToday.push(...nextBatch.map(q => q.name));
      state.revisionPlan.planGeneratedTimestamp = Date.now();
    },
    stopRevisionPlan: (state) => {
      state.revisionPlan = initialState.revisionPlan;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchInitialData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { topics, userProgress } = action.payload;
        state.topics = topics;
        state.solvedQuestions = userProgress.solvedQuestions || {};
        state.solveDates = userProgress.solveDates || {};
        state.starredQuestions = userProgress.starredQuestions || {};
        state.questionNotes = userProgress.questionNotes || {};
        state.revisionPlan = userProgress.revisionPlan || initialState.revisionPlan;
        if (!state.selectedTopic && topics.length > 0) {
          state.selectedTopic = topics[0].name;
        }
      })
      .addCase(fetchInitialData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(saveUserProgress.pending, (state) => {})
      .addCase(saveUserProgress.fulfilled, (state) => {
        console.log('Progress saved successfully.');
      })
      .addCase(saveUserProgress.rejected, (state, action) => {
        console.error('Failed to save progress:', action.payload);
      })
      .addCase(logoutUser.fulfilled, () => {
        return initialState;
      });
  },
});

export const {
  setSelectedTopic,
  setHighlightedQuestion,
  toggleQuestionSolved,
  toggleQuestionStarred,
  updateQuestionNote,
  deleteQuestionNote,
  startRevisionPlan,
  generateNextRevisionBatch,
  stopRevisionPlan,
} = questionsSlice.actions;

export default questionsSlice.reducer;