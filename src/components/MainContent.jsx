import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleQuestionSolved, setHighlightedQuestion, toggleQuestionStarred } from '../features/questions/questionsSlice';
import NotesModal from './NotesModal';
import AddToListModal from './AddToListModal'; // <-- 1. IMPORT THE NEW MODAL
import { ChevronDownIcon, StarIcon as StarIconSolid, DocumentTextIcon, ListBulletIcon } from '@heroicons/react/24/solid'; // <-- 2. IMPORT ICON
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const accordionVariants = {
  open: { opacity: 1, height: 'auto', transition: { duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] } },
  closed: { opacity: 0, height: 0, transition: { duration: 0.3, ease: 'easeInOut' } }
};
const listContainerVariants = {
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  hidden: { opacity: 0 }
};
const listItemVariants = {
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  hidden: { opacity: 0, y: 20 }
};

const difficultyColorMap = {
  easy: 'text-green-400',
  medium: 'text-yellow-400',
  hard: 'text-red-500',
};

const MainContent = () => {
  const { 
    topics, 
    selectedTopic, 
    solvedQuestions, 
    highlightedQuestion, 
    starredQuestions,
    questionNotes
  } = useSelector((state) => state.questions);

  const dispatch = useDispatch();
  const topic = topics.find((t) => t.name === selectedTopic);
  const [openPatterns, setOpenPatterns] = useState({});
  const [notesModalQuestion, setNotesModalQuestion] = useState(null);
  const [addToListModalQuestion, setAddToListModalQuestion] = useState(null); // <-- 3. ADD STATE FOR NEW MODAL

  useEffect(() => {
    if (highlightedQuestion) {
      setOpenPatterns(prev => ({ ...prev, [highlightedQuestion.pattern]: true }));
      const elementId = `q-${highlightedQuestion.pattern}-${highlightedQuestion.question}`.replace(/\s+/g, '-');
      const scrollTimer = setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlight');
          const highlightTimer = setTimeout(() => {
            element.classList.remove('highlight');
            dispatch(setHighlightedQuestion(null));
          }, 2500);
          return () => clearTimeout(highlightTimer);
        }
      }, 500);
      return () => clearTimeout(scrollTimer);
    }
  }, [highlightedQuestion, dispatch]);

  const handleCheckboxChange = (questionName) => {
    const isCurrentlySolved = !!solvedQuestions[questionName];
    if (isCurrentlySolved) {
      toast.error(`'${questionName}' marked as unsolved.`);
    } else {
      toast.success(`'${questionName}' marked as solved!`);
    }
    dispatch(toggleQuestionSolved(questionName));
  };

  const handleStarClick = (questionName) => {
    const isCurrentlyStarred = !!starredQuestions[questionName];
    if (!isCurrentlyStarred) {
      toast.success(`'${questionName}' starred successfully!`);
    } else {
      toast.error(`'${questionName}' removed from starred.`);
    }
    dispatch(toggleQuestionStarred(questionName));
  };

  const togglePattern = (patternName) => {
    setOpenPatterns(prev => ({ ...prev, [patternName]: !prev[patternName] }));
  };
  
  if (!topic) return <div className="flex-1 p-8 text-center text-slate-400">Please select a topic from the sidebar.</div>;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTopic}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          <header className="px-8 py-8 border-b border-slate-800">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">{topic.name}</h2>
          </header>

          <main className="px-4 md:px-8 py-8 flex flex-col gap-5">
            {topic.patterns.map((pattern) => {
              const isOpen = !!openPatterns[pattern.name];
              return (
                <div key={pattern.name} className="bg-slate-800/60 border border-slate-700 rounded-2xl shadow-lg transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-500/10">
                  <button onClick={() => togglePattern(pattern.name)} className="w-full flex justify-between items-center p-5 text-left">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-100">{pattern.name}</h3>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDownIcon className="h-6 w-6 text-slate-400" />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div key="content" variants={accordionVariants} initial="closed" animate="open" exit="closed" className="overflow-hidden">
                        <div className="px-5 pb-5 pt-0 space-y-4">
                          {Object.entries(pattern.questions).map(([difficulty, questions]) => (
                            questions.length > 0 && (
                              <div key={difficulty} className="bg-slate-900/70 border border-slate-700/80 rounded-xl p-4">
                                <h4 className={`font-bold capitalize text-lg md:text-xl mb-3 ${difficultyColorMap[difficulty]}`}>{difficulty}</h4>
                                <motion.ul variants={listContainerVariants} initial="hidden" animate="visible">
                                  {questions.map((question) => {
                                    const questionId = `q-${pattern.name}-${question.name}`.replace(/\s+/g, '-');
                                    const hasNote = questionNotes[question.name] && questionNotes[question.name].length > 0;
                                    const isSolved = !!solvedQuestions[question.name];

                                    return (
                                      <motion.li key={question.name} id={questionId} variants={listItemVariants} className="flex items-center justify-between border-b border-slate-700 last:border-b-0 py-4 transition-all duration-300 hover:bg-slate-800/50 -mx-4 px-4">
                                        <div className="flex items-center flex-grow min-w-0">
                                          <input type="checkbox" id={`${pattern.name}-${question.name}`} checked={isSolved} onChange={() => handleCheckboxChange(question.name)} className="h-5 w-5 flex-shrink-0 cursor-pointer rounded-md border-slate-500 bg-slate-700 text-cyan-500 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900" />
                                          <label htmlFor={`${pattern.name}-${question.name}`} className={`ml-4 text-base md:text-lg truncate transition-colors ${isSolved ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                            <a href={question.link} target="_blank" rel="noopener noreferrer" className={`hover:underline ${!isSolved ? 'hover:text-cyan-400' : 'cursor-default'}`}>
                                              {question.name}
                                            </a>
                                          </label>
                                        </div>
                                        <div className="flex items-center gap-1 md:gap-2 ml-2 md:ml-4 flex-shrink-0">
                                          <button onClick={() => setNotesModalQuestion(question)} className="p-2 rounded-full hover:bg-slate-700 transition-colors" title="Take Notes">
                                            <DocumentTextIcon className={`h-5 w-5 transition-colors ${hasNote ? 'text-cyan-400' : 'text-slate-400'}`} />
                                          </button>
                                          <button onClick={() => handleStarClick(question.name)} className="p-2 rounded-full hover:bg-slate-700 transition-colors" title="Star Question">
                                            {starredQuestions[question.name] ? <StarIconSolid className="h-5 w-5 text-yellow-400" /> : <StarIconOutline className="h-5 w-5 text-slate-400" />}
                                          </button>
                                          {/* --- 4. ADD NEW BUTTON --- */}
                                          <button 
                                            onClick={() => setAddToListModalQuestion(question)} 
                                            className="p-2 rounded-full hover:bg-slate-700 transition-colors" 
                                            title="Add to List"
                                          >
                                            <ListBulletIcon className="h-5 w-5 text-slate-400" />
                                          </button>
                                        </div>
                                      </motion.li>
                                    );
                                  })}
                                </motion.ul>
                              </div>
                            )
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </main>
        </motion.div>
      </AnimatePresence>

      {/* RENDER ALL MODALS */}
      <AnimatePresence>
        {notesModalQuestion && <NotesModal question={notesModalQuestion} closeModal={() => setNotesModalQuestion(null)} />}
      </AnimatePresence>
      
      {/* --- 5. RENDER THE NEW MODAL --- */}
      <AnimatePresence>
        {addToListModalQuestion && <AddToListModal question={addToListModalQuestion} closeModal={() => setAddToListModalQuestion(null)} />}
      </AnimatePresence>
    </>
  );
};

export default MainContent;