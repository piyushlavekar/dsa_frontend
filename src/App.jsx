
// // src/App.jsx


import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';

import setAuthToken from './utils/setAuthToken';
import { fetchInitialData } from './features/questions/questionsSlice';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TrackerPage from './pages/TrackerPage';
import ProfilePage from './pages/ProfilePage'; // <-- 1. IMPORT THE NEW PROFILE PAGE
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import RoadmapPage from './pages/RoadmapPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/ProtectedRoute';

if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  const { status } = useSelector(state => state.questions);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated && status === 'idle') {
      dispatch(fetchInitialData());
    }
  }, [isAuthenticated, status, dispatch]);

  const questionsState = useSelector(state => state.questions);
  const dataLoading = questionsState.status === 'loading';
  const dataError = questionsState.status === 'failed';

  return (
    <Router>
      <div className="dark bg-slate-900 text-gray-200">
        <Toaster position="top-center" toastOptions={{ duration: 2000, style: { background: '#1F2937', color: '#F3F4F6' } }} />
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path='/about'  element={<AboutPage/>}/>
          <Route path='/contact' element={<ContactPage/>} />
          <Route path="/roadmap" element={<RoadmapPage />} />

          {/* --- Protected Routes --- */}
          <Route
            path="/tracker"
            element={
              <ProtectedRoute>
                {dataLoading && <div className="flex items-center justify-center h-screen"><p className="text-2xl animate-pulse">Loading Your Progress...</p></div>}
                {dataError && <div className="flex items-center justify-center h-screen text-red-400"><p>Could not load data.</p></div>}
                {!dataLoading && !dataError && <TrackerPage />}
              </ProtectedRoute>
            }
          />

          {/* <-- 2. ADD THE NEW PROTECTED ROUTE FOR THE PROFILE PAGE --> */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

            <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </div>
    </Router>
  );
};

export default App;