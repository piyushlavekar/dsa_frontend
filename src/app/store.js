//src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import questionsReducer, { saveUserProgress } from '../features/questions/questionsSlice';
import uiReducer from '../features/ui/uiSlice';
import authReducer from '../features/auth/authSlice';
import listsReducer from '../features/lists/listsSlice'; // <-- 1. IMPORT THE NEW REDUCER

// This list defines which Redux actions should trigger a save-to-database event.
const actionsToSave = [
  'questions/toggleQuestionSolved',
  'questions/toggleQuestionStarred',
  'questions/updateQuestionNote',
  'questions/deleteQuestionNote',
  'questions/startRevisionPlan',
  'questions/generateNextRevisionBatch',
  'questions/stopRevisionPlan'
];

// This middleware listens for the actions defined above.
// After an action completes, it dispatches the `saveUserProgress` thunk.
const saveProgressMiddleware = store => next => action => {
  // First, let the original action pass through and update the state
  const result = next(action);

  // If the action is one we want to save, dispatch the saveUserProgress thunk
  if (actionsToSave.includes(action.type)) {
    const state = store.getState().questions;
    const progressData = {
        solvedQuestions: state.solvedQuestions,
        solveDates: state.solveDates,
        starredQuestions: state.starredQuestions,
        questionNotes: state.questionNotes,
        revisionPlan: state.revisionPlan,
    };
    store.dispatch(saveUserProgress(progressData));
  }

  return result;
};


export const store = configureStore({
  reducer: {
    auth: authReducer,
    questions: questionsReducer,
    ui: uiReducer,
    lists: listsReducer, // <-- 2. ADD THE LISTS REDUCER TO THE STORE
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(saveProgressMiddleware),
});