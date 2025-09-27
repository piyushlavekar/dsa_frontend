// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { setSelectedTopic } from '../features/questions/questionsSlice';
// import { selectList, clearSelectedList } from '../features/lists/listsSlice'; // <-- 1. IMPORT LIST ACTIONS
// import ProgressBar from './ProgressBar';
// import { motion } from 'framer-motion';
// import { XMarkIcon } from '@heroicons/react/24/solid';

// const sidebarVariants = {
//   open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
//   closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
// };

// const Sidebar = ({ closeSidebar }) => {
//   // --- 2. GET DATA FOR BOTH TOPICS AND LISTS ---
//   const { topics, selectedTopic, solvedQuestions } = useSelector((state) => state.questions);
//   const { customLists, selectedList } = useSelector((state) => state.lists);
//   const dispatch = useDispatch();

//   // --- 3. UPDATE HANDLERS TO MANAGE BOTH STATES ---
//   const handleTopicClick = (topicName) => {
//     dispatch(clearSelectedList()); // De-select any active list
//     dispatch(setSelectedTopic(topicName));
//     if (window.innerWidth < 768) {
//       closeSidebar();
//     }
//   };

//   const handleListClick = (list) => {
//     dispatch(setSelectedTopic(null)); // De-select any active topic
//     dispatch(selectList(list));
//     if (window.innerWidth < 768) {
//       closeSidebar();
//     }
//   };

//   const calculateTopicProgress = (topic) => {
//     let totalQuestions = 0, solvedCount = 0;
//     topic.patterns.forEach(p => Object.values(p.questions).forEach(qList => {
//       totalQuestions += qList.length;
//       qList.forEach(q => { if (solvedQuestions[q.name]) solvedCount++; });
//     }));
//     return totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;
//   };

//   return (
//     <motion.aside
//       variants={sidebarVariants}
//       initial="closed"
//       animate="open"
//       exit="closed"
//       className="w-80 bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl flex flex-col h-full z-20 fixed top-0 left-0 border-r border-slate-700"
//     >
//       <div className="p-5 border-b border-slate-700/80 flex justify-between items-center flex-shrink-0">
//         <h1 className="font-extrabold text-2xl text-white tracking-tight">DSA Topics</h1>
//         <button
//           onClick={closeSidebar}
//           className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors md:hidden"
//           aria-label="Close sidebar"
//         >
//           <XMarkIcon className="h-6 w-6" />
//         </button>
//       </div>

//       <nav className="flex-1 overflow-y-auto p-2">
//         {/* --- DSA TOPICS SECTION --- */}
//         <ul>
//           {topics.map((topic) => {
//             const topicProgress = calculateTopicProgress(topic);
//             // A topic is only "selected" if it's the active topic AND no list is active
//             const isSelected = selectedTopic === topic.name && !selectedList;

//             return (
//               <li key={topic.name} className="my-1">
//                 <button
//                   className={`w-full text-left rounded-lg p-4 transition-all duration-300 ease-in-out transform
//                     ${isSelected
//                       ? 'bg-gradient-to-r from-cyan-900/50 to-slate-800 border-l-4 border-cyan-400 shadow-lg'
//                       : 'hover:bg-slate-700/70 hover:translate-x-1'
//                     }`}
//                   onClick={() => handleTopicClick(topic.name)}
//                 >
//                   <div className="flex justify-between items-center mb-2">
//                     <span className={`transition-colors duration-300 ${isSelected ? 'text-white font-bold' : 'text-slate-300 font-semibold'}`}>
//                       {topic.name}
//                     </span>
//                     <span className={`text-sm font-semibold ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`}>
//                       {topicProgress}%
//                     </span>
//                   </div>
//                   <ProgressBar progress={topicProgress} />
//                 </button>
//               </li>
//             );
//           })}
//         </ul>

//         {/* --- 4. NEW CUSTOM LISTS SECTION --- */}
//         {customLists.length > 0 && (
//           <div className="mt-6">
//             <h2 className="px-4 py-2 text-xs font-bold uppercase text-slate-500 tracking-wider">My Lists</h2>
//             <ul>
//               {customLists.map(list => {
//                 const isListSelected = selectedList?._id === list._id;
//                 return (
//                   <li key={list._id} className="my-1">
//                     <button
//                       onClick={() => handleListClick(list)}
//                       className={`w-full text-left rounded-lg p-4 transition-all duration-300 ease-in-out transform
//                         ${isListSelected
//                           ? 'bg-gradient-to-r from-purple-900/50 to-slate-800 border-l-4 border-purple-400 shadow-lg'
//                           : 'hover:bg-slate-700/70'
//                         }`}
//                     >
//                       <span className={`transition-colors duration-300 ${isListSelected ? 'text-white font-bold' : 'text-slate-300 font-semibold'}`}>
//                         {list.name}
//                       </span>
//                     </button>
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         )}
//       </nav>
//     </motion.aside>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedTopic } from "../features/questions/questionsSlice";
import { selectList, clearSelectedList } from "../features/lists/listsSlice";
import ProgressBar from "./ProgressBar";
import { motion } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const sidebarVariants = {
  open: { x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
  closed: {
    x: "-100%",
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
};

const Sidebar = ({ closeSidebar }) => {
  const { topics, selectedTopic, solvedQuestions } = useSelector(
    (state) => state.questions
  );
  const { customLists, selectedList } = useSelector((state) => state.lists);
  const dispatch = useDispatch();

  const handleTopicClick = (topicName) => {
    dispatch(clearSelectedList());
    dispatch(setSelectedTopic(topicName));
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  const handleListClick = (list) => {
    dispatch(setSelectedTopic(null));
    dispatch(selectList(list));
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  const calculateTopicProgress = (topic) => {
    let totalQuestions = 0,
      solvedCount = 0;
    topic.patterns.forEach((p) =>
      Object.values(p.questions).forEach((qList) => {
        totalQuestions += qList.length;
        qList.forEach((q) => {
          if (solvedQuestions[q.name]) solvedCount++;
        });
      })
    );
    return totalQuestions > 0
      ? Math.round((solvedCount / totalQuestions) * 100)
      : 0;
  };

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="closed"
      animate="open"
      exit="closed"
      className="w-80 bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl flex flex-col h-full z-20 fixed top-0 left-0 border-r border-slate-700"
    >
      <div className="p-5 border-b border-slate-700/80 flex justify-between items-center flex-shrink-0">
        {/* <h1 className="font-extrabold text-2xl text-white tracking-tight">DSA Topics</h1> */}
        <Link to="/">
          <h1 className="font-extrabold text-2xl text-white tracking-tight">
            DSA Topics
          </h1>
        </Link>
        <button
          onClick={closeSidebar}
          className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors md:hidden"
          aria-label="Close sidebar"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2">
        <ul>
          {topics.map((topic) => {
            const topicProgress = calculateTopicProgress(topic);
            const isSelected = selectedTopic === topic.name && !selectedList;

            return (
              <li key={topic.name} className="my-1">
                <button
                  className={`w-full text-left rounded-lg p-4 transition-all duration-300 ease-in-out transform 
                    ${
                      isSelected
                        ? "bg-gradient-to-r from-cyan-900/50 to-slate-800 border-l-4 border-cyan-400 shadow-lg"
                        : "hover:bg-slate-700/70 hover:translate-x-1"
                    }`}
                  onClick={() => handleTopicClick(topic.name)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`transition-colors duration-300 ${
                        isSelected
                          ? "text-white font-bold"
                          : "text-slate-300 font-semibold"
                      }`}
                    >
                      {topic.name}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? "text-cyan-300" : "text-slate-400"
                      }`}
                    >
                      {topicProgress}%
                    </span>
                  </div>
                  <ProgressBar progress={topicProgress} />
                </button>
              </li>
            );
          })}
        </ul>

        {customLists.length > 0 && (
          <div className="mt-6">
            <h2 className="px-4 py-2 text-xs font-bold uppercase text-slate-500 tracking-wider">
              My Lists
            </h2>
            <ul>
              {customLists.map((list) => {
                const isListSelected = selectedList?._id === list._id;
                return (
                  <li key={list._id} className="my-1">
                    <button
                      onClick={() => handleListClick(list)}
                      className={`w-full text-left rounded-lg p-4 transition-all duration-300 ease-in-out transform 
                        ${
                          isListSelected
                            ? "bg-gradient-to-r from-purple-900/50 to-slate-800 border-l-4 border-purple-400 shadow-lg"
                            : "hover:bg-slate-700/70"
                        }`}
                    >
                      <span
                        className={`transition-colors duration-300 ${
                          isListSelected
                            ? "text-white font-bold"
                            : "text-slate-300 font-semibold"
                        }`}
                      >
                        {list.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
