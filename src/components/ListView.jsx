import React, { useState, useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

// --- 1. IMPORT THE NEW ACTION AND AN ICON ---
import { deleteList } from '../features/lists/listsSlice';
import { TrashIcon } from '@heroicons/react/24/solid';

import { 
  toggleQuestionSolved, 
  toggleQuestionStarred, 
  setHighlightedQuestion 
} from '../features/questions/questionsSlice';
import NotesModal from './NotesModal';
import AddToListModal from './AddToListModal';
import { StarIcon as StarIconSolid, DocumentTextIcon, ListBulletIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline';

const listItemVariants = {
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  hidden: { opacity: 0, y: 20 }
};

const ListView = () => {
  const dispatch = useDispatch();

  const { selectedList } = useSelector(state => state.lists);
  const { 
    topics, 
    solvedQuestions, 
    starredQuestions, 
    questionNotes, 
    highlightedQuestion 
  } = useSelector(state => state.questions);

  const [notesModalQuestion, setNotesModalQuestion] = useState(null);
  const [addToListModalQuestion, setAddToListModalQuestion] = useState(null);

  const questionsInList = useMemo(() => {
    if (!selectedList || !topics.length) return [];
    
    const allQuestionsMap = new Map();
    topics.forEach(topic => {
      topic.patterns.forEach(pattern => {
        Object.values(pattern.questions).forEach(qList => {
          qList.forEach(question => {
            allQuestionsMap.set(question.name, { ...question, topicName: topic.name, patternName: pattern.name });
          });
        });
      });
    });

    return selectedList.questions.map(qName => allQuestionsMap.get(qName)).filter(Boolean);
  }, [selectedList, topics]);

  useEffect(() => {
    if (highlightedQuestion && selectedList?.questions.includes(highlightedQuestion.question)) {
      const elementId = `q-list-${highlightedQuestion.question}`.replace(/\s+/g, '-');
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
      }, 100);
      return () => clearTimeout(scrollTimer);
    }
  }, [highlightedQuestion, dispatch, selectedList]);

  const handleCheckboxChange = (questionName) => {
    const isCurrentlySolved = !!solvedQuestions[questionName];
    if (isCurrentlySolved) toast.error(`'${questionName}' marked as unsolved.`);
    else toast.success(`'${questionName}' marked as solved!`);
    dispatch(toggleQuestionSolved(questionName));
  };

  const handleStarClick = (questionName) => {
    const isCurrentlyStarred = !!starredQuestions[questionName];
    if (isCurrentlyStarred) toast.error(`'${questionName}' removed from starred.`);
    else toast.success(`'${questionName}' added to starred!`);
    dispatch(toggleQuestionStarred(questionName));
  };

  // --- 2. CREATE THE DELETE HANDLER ---
  const handleDeleteList = () => {
    if (window.confirm(`Are you sure you want to delete the list "${selectedList.name}"? This action cannot be undone.`)) {
      dispatch(deleteList(selectedList._id))
        .unwrap()
        .then(() => {
          toast.success(`List "${selectedList.name}" deleted.`);
          // The slice's extraReducer will automatically clear the view.
        })
        .catch((err) => {
          toast.error(err.msg || "Failed to delete list.");
        });
    }
  };

  if (!selectedList) {
    // This message is shown briefly after deleting a list, which is the correct behavior.
    return <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-400">
        <p className="text-xl">Select a topic or list from the sidebar to begin.</p>
      </div>;
  }
  
  return (
    <>
      <div className="flex-1">
        <header className="px-8 py-8 border-b border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-extrabold text-white">{selectedList.name}</h2>
              <p className="mt-2 text-lg text-slate-400">{questionsInList.length} questions in this list.</p>
            </div>
            
            {/* --- 3. ADD THE DELETE BUTTON TO THE UI --- */}
            <button
              onClick={handleDeleteList}
              className="p-2 rounded-full text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors"
              title="Delete List"
            >
              <TrashIcon className="h-6 w-6" />
            </button>
          </div>
        </header>
        <main className="p-4 md:p-8">
          {questionsInList.length > 0 ? (
            <motion.ul 
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              className="bg-slate-800/60 border border-slate-700 rounded-2xl shadow-lg p-5 space-y-4"
            >
              {questionsInList.map((question) => {
                const questionId = `q-list-${question.name}`.replace(/\s+/g, '-');
                const isSolved = !!solvedQuestions[question.name];
                const hasNote = questionNotes[question.name] && questionNotes[question.name].length > 0;
                
                return (
                  <motion.li 
                    key={question.name} 
                    id={questionId} 
                    variants={listItemVariants}
                    className="flex items-center justify-between border-b border-slate-700 last:border-b-0 py-4"
                  >
                    <div className="flex items-center flex-grow min-w-0">
                      <input type="checkbox" checked={isSolved} onChange={() => handleCheckboxChange(question.name)} className="h-5 w-5 flex-shrink-0 cursor-pointer rounded-md border-slate-500 bg-slate-700 text-cyan-500 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900" />
                      <div className="ml-4">
                        <a href={question.link} target="_blank" rel="noopener noreferrer" className={`text-lg transition-colors hover:underline ${isSolved ? 'line-through text-slate-500' : 'text-slate-200 hover:text-cyan-400'}`}>
                          {question.name}
                        </a>
                        <p className="text-xs text-slate-500 mt-1">{question.topicName} &rarr; {question.patternName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 md:gap-2 ml-2 md:ml-4 flex-shrink-0">
                      <button onClick={() => setNotesModalQuestion(question)} className="p-2 rounded-full hover:bg-slate-700" title="Take Notes">
                        <DocumentTextIcon className={`h-5 w-5 ${hasNote ? 'text-cyan-400' : 'text-slate-400'}`} />
                      </button>
                      <button onClick={() => handleStarClick(question.name)} className="p-2 rounded-full hover:bg-slate-700" title="Star Question">
                        {starredQuestions[question.name] ? <StarIconSolid className="h-5 w-5 text-yellow-400" /> : <StarIconOutline className="h-5 w-5 text-slate-400" />}
                      </button>
                      <button onClick={() => setAddToListModalQuestion(question)} className="p-2 rounded-full hover:bg-slate-700" title="Add to another List">
                        <ListBulletIcon className="h-5 w-5 text-slate-400" />
                      </button>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          ) : (
            <div className="text-center py-16 text-slate-400">
              <p className="text-xl font-semibold">This list is empty!</p>
              <p className="mt-2">Add questions to this list using the list icon next to each problem.</p>
            </div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {notesModalQuestion && <NotesModal question={notesModalQuestion} closeModal={() => setNotesModalQuestion(null)} />}
        {addToListModalQuestion && <AddToListModal question={addToListModalQuestion} closeModal={() => setAddToListModalQuestion(null)} />}
      </AnimatePresence>
    </>
  );
};

export default ListView;