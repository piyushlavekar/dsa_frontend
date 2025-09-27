// // src/pages/ProfilePage.jsx
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { fetchUserProfile, deleteUserAccount, logoutUser } from '../features/auth/authSlice';
// import { openStatisticsModal } from '../features/ui/uiSlice';
// import {
//   ArrowLeftIcon,
//   EnvelopeIcon,
//   CalendarDaysIcon,
//   ExclamationTriangleIcon,
//   ArrowRightOnRectangleIcon,
//   ChartPieIcon,
// } from '@heroicons/react/24/solid';
// import { toast } from 'react-hot-toast';

// const ProfilePage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { userInfo, status, error } = useSelector((state) => state.auth);

//   // useEffect(() => {
//   //   if (!userInfo) {
//   //     dispatch(fetchUserProfile());
//   //   }
//   // }, [dispatch, userInfo]);

//     useEffect(() => {
//     // --- CHANGE: Added a check for status to prevent re-fetching while already loading ---
//     if (!userInfo && status !== 'loading') {
//       dispatch(fetchUserProfile());
//     }
//   }, [dispatch, userInfo, status]); 

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     navigate('/login');
//     toast.success('Logged out successfully.');
//   };

//   const handleOpenStats = () => {
//     dispatch(openStatisticsModal());
//     navigate('/tracker');
//   };

//   const handleDeleteAccount = () => {
//     if (window.confirm('Are you absolutely sure you want to delete your account? This action cannot be undone.')) {
//         dispatch(deleteUserAccount())
//         .unwrap()
//         .then(() => {
//           toast.success('Account deleted successfully.');
//           navigate('/login');
//         })
//         .catch((err) => {
//           toast.error(err.msg || 'Failed to delete account.');
//         });
//     }
//   };

//   const goBack = () => {
//     navigate('/tracker');
//   };

//   // This loading UI is now correctly controlled by the ProfilePage itself
//   if (status === 'loading' && !userInfo) {
//     return <div className="flex items-center justify-center h-screen bg-slate-900"><p className="text-2xl text-white animate-pulse">Loading Profile...</p></div>;
//   }

//   if (error && !userInfo) {
//     return <div className="flex items-center justify-center h-screen bg-slate-900 text-red-400"><p>Error: {error.msg || 'Could not load profile.'}</p></div>;
//   }

//   return (
//     <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
//       <div className="w-full max-w-2xl">
//         <button onClick={goBack} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6">
//           <ArrowLeftIcon className="h-5 w-5" />
//           <span>Back to Tracker</span>
//         </button>

//         <div className="bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden">
//           <div className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-3xl font-bold text-white">My Profile</h1>
//               <button onClick={handleLogout} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
//                 <ArrowRightOnRectangleIcon className="h-5 w-5" />
//                 <span>Logout</span>
//               </button>
//             </div>
//             {userInfo && (
//               <div className="space-y-4">
//                 <div className="flex items-center gap-4"><EnvelopeIcon className="h-6 w-6 text-slate-400" />
//                   <div><p className="text-sm text-slate-400">Email Address</p><p className="text-lg text-white">{userInfo.email}</p></div>
//                 </div>
//                 <div className="flex items-center gap-4"><CalendarDaysIcon className="h-6 w-6 text-slate-400" />
//                   <div><p className="text-sm text-slate-400">Member Since</p><p className="text-lg text-white">{new Date(userInfo.registerDate).toLocaleDateString()}</p></div>
//                 </div>
//               </div>
//             )}
//           </div>
          
//           <div className="bg-slate-800/50 px-8 py-6 border-t border-slate-700">
//             <h2 className="text-xl font-semibold text-white mb-3">Actions</h2>
//             <button onClick={handleOpenStats} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium">
//               <ChartPieIcon className="h-5 w-5" />
//               <span>View My Statistics</span>
//             </button>
//           </div>

//           <div className="bg-slate-800/50 px-8 py-6 border-t border-slate-700">
//             <h2 className="text-xl font-semibold text-red-500 mb-3">Danger Zone</h2>
//             <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
//               <div>
//                 <p className="font-bold text-white">Delete this account</p>
//                 <p className="text-slate-400 text-sm max-w-md">Once you delete your account, all progress and lists will be permanently removed. This action cannot be undone.</p>
//               </div>
//               <button onClick={handleDeleteAccount} className="mt-4 md:mt-0 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
//                 <ExclamationTriangleIcon className="h-5 w-5"/>
//                 Delete Account
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;

// src/pages/ProfilePage.jsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUserProfile, deleteUserAccount, logoutUser } from '../features/auth/authSlice';
import { openStatisticsModal } from '../features/ui/uiSlice';
import {
  ArrowLeftIcon,
  EnvelopeIcon,
  CalendarDaysIcon,
  ExclamationTriangleIcon,
  ArrowRightOnRectangleIcon,
  ChartPieIcon,
} from '@heroicons/react/24/solid';
import { toast } from 'react-hot-toast';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // This check ensures we only fetch the profile if it's not already loaded
    // and not currently in the process of loading.
    if (!userInfo && status !== 'loading') {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, userInfo, status]); // Added 'status' to dependency array

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
    toast.success('Logged out successfully.');
  };

  const handleOpenStats = () => {
    dispatch(openStatisticsModal());
    navigate('/tracker');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you absolutely sure you want to delete your account? This action cannot be undone.')) {
        dispatch(deleteUserAccount())
        .unwrap()
        .then(() => {
          toast.success('Account deleted successfully.');
          navigate('/login'); // The user will be redirected by the logout logic anyway
        })
        .catch((err) => {
          toast.error(err.msg || 'Failed to delete account.');
        });
    }
  };

  const goBack = () => {
    navigate('/tracker');
  };

  // This is the page's own loading state. It will only show when this page
  // is waiting for its specific data.
  if (status === 'loading' && !userInfo) {
    return <div className="flex items-center justify-center h-screen bg-slate-900"><p className="text-2xl text-white animate-pulse">Loading Profile...</p></div>;
  }

  // This handles errors specifically related to fetching the profile.
  if (error && !userInfo) {
    return <div className="flex items-center justify-center h-screen bg-slate-900 text-red-400"><p>Error: {error.msg || 'Could not load profile.'}</p></div>;
  }

  // If for some reason we still don't have user info, show a fallback.
  if (!userInfo) {
      return (
         <div className="flex items-center justify-center h-screen bg-slate-900 text-slate-400">
            <p>User information not available. Please try logging in again.</p>
         </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <button onClick={goBack} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6">
          <ArrowLeftIcon className="h-5 w-5" />
          <span>Back to Tracker</span>
        </button>

        <div className="bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden">
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-white">My Profile</h1>
              <button onClick={handleLogout} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4"><EnvelopeIcon className="h-6 w-6 text-slate-400" />
                  <div><p className="text-sm text-slate-400">Email Address</p><p className="text-lg text-white">{userInfo.email}</p></div>
                </div>
                <div className="flex items-center gap-4"><CalendarDaysIcon className="h-6 w-6 text-slate-400" />
                  <div><p className="text-sm text-slate-400">Member Since</p><p className="text-lg text-white">{new Date(userInfo.registerDate).toLocaleDateString()}</p></div>
                </div>
              </div>
          </div>
          
          <div className="bg-slate-800/50 px-8 py-6 border-t border-slate-700">
            <h2 className="text-xl font-semibold text-white mb-3">Actions</h2>
            <button onClick={handleOpenStats} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium">
              <ChartPieIcon className="h-5 w-5" />
              <span>View My Statistics</span>
            </button>
          </div>

          <div className="bg-slate-800/50 px-8 py-6 border-t border-slate-700">
            <h2 className="text-xl font-semibold text-red-500 mb-3">Danger Zone</h2>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div>
                <p className="font-bold text-white">Delete this account</p>
                <p className="text-slate-400 text-sm max-w-md">Once you delete your account, all progress and lists will be permanently removed. This action cannot be undone.</p>
              </div>
              <button onClick={handleDeleteAccount} className="mt-4 md:mt-0 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                <ExclamationTriangleIcon className="h-5 w-5"/>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;