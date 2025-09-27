
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useMediaQuery } from 'react-responsive';
import { AnimatePresence, motion } from 'framer-motion';

// Redux
import { generateNextRevisionBatch } from '../features/questions/questionsSlice';
import { fetchLists } from '../features/lists/listsSlice';

// All Component Imports
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MainContent from '../components/MainContent';
import PracticeView from '../components/PracticeView';
import ListView from '../components/ListView';
import ProgressTracker from '../components/ProgressTracker';
import Footer from '../components/Footer';
import StarredModal from '../components/StarredModal';
import RevisionModal from '../components/RevisionModal';
import SpacedRevisionModal from '../components/SpacedRevisionModal';
import StatisticsModal from '../components/StatisticsModal';
import ActivityGraph from '../components/ActivityGraph';
import MyListsModal from '../components/MyListsModal';

const TrackerPage = () => {
  // Get modal visibility from the Redux store
  const { isStatisticsModalOpen } = useSelector((state) => state.ui);

  // State for other modals (managed locally)
  const [isMyListsModalOpen, setMyListsModalOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isStarredModalOpen, setStarredModalOpen] = useState(false);
  const [isRevisionModalOpen, setRevisionModalOpen] = useState(false);
  const [isSpacedRevisionModalOpen, setSpacedRevisionModalOpen] = useState(false);

  // Redux selectors and dispatch
  const dispatch = useDispatch();
  const { revisionPlan, status, topics, selectedTopic } = useSelector((state) => state.questions);
  const { selectedList } = useSelector(state => state.lists);
  const { viewMode } = useSelector((state) => state.ui);
  const isDesktop = useMediaQuery({ query: '(min-width: 768px)' });
  
  // Effects to fetch data and manage UI
  useEffect(() => {
    dispatch(fetchLists());
  }, [dispatch]);

  useEffect(() => {
    if (revisionPlan?.isActive && status === 'succeeded') {
      const today = new Date().setHours(0, 0, 0, 0);
      const lastGenerated = new Date(revisionPlan.planGeneratedTimestamp || 0).setHours(0, 0, 0, 0);
      if (today > lastGenerated) {
        dispatch(generateNextRevisionBatch());
      }
    }
  }, [dispatch, revisionPlan, status]);

  useEffect(() => {
    setSidebarOpen(isDesktop);
  }, [isDesktop]);

  const mainVariants = {
    open: { marginLeft: isDesktop ? 320 : 0 },
    closed: { marginLeft: 0 },
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="flex flex-1 relative overflow-hidden">
        <AnimatePresence>
          {isSidebarOpen && <Sidebar closeSidebar={() => setSidebarOpen(false)} />}
        </AnimatePresence>

        <motion.div
          variants={mainVariants}
          initial={false}
          animate={isSidebarOpen ? 'open' : 'closed'}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
          className="flex-1 flex flex-col min-w-0"
        >
          <Header
            toggleSidebar={() => setSidebarOpen(prev => !prev)}
            onStarredClick={() => setStarredModalOpen(true)}
            onRevisionClick={() => setRevisionModalOpen(true)}
            onSpacedRevisionClick={() => setSpacedRevisionModalOpen(true)}
            onMyListsClick={() => setMyListsModalOpen(true)}
          />
          <div className="flex-1 flex flex-col overflow-y-auto">
            {topics.length > 0 ? (
              <>
                <ProgressTracker />
                
                {selectedList ? (
                  <ListView />
                ) : selectedTopic ? (
                  viewMode === 'pattern' ? <MainContent /> : <PracticeView />
                ) : (
                  <div className="flex-1 flex items-center justify-center text-slate-400 p-8 text-center">
                    <p className="text-xl">Select a topic or list from the sidebar to begin.</p>
                  </div>
                )}

                <ActivityGraph />
                <Footer />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400">
                <p>No topics found.</p>
              </div>
            )}
          </div>
        </motion.div>
        
        <AnimatePresence>
          {isMyListsModalOpen && <MyListsModal closeModal={() => setMyListsModalOpen(false)} />}
          {isStarredModalOpen && <StarredModal closeModal={() => setStarredModalOpen(false)} />}
          {isRevisionModalOpen && <RevisionModal closeModal={() => setRevisionModalOpen(false)} />}
          {isSpacedRevisionModalOpen && <SpacedRevisionModal closeModal={() => setSpacedRevisionModalOpen(false)} />}
          {isStatisticsModalOpen && <StatisticsModal />}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TrackerPage;