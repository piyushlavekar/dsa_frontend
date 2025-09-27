// src/components/MyListsModal.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { XMarkIcon, TrashIcon } from '@heroicons/react/24/solid';
import { toast } from 'react-hot-toast';

// Import the necessary actions
import { selectList, deleteList } from '../features/lists/listsSlice';
import { setSelectedTopic } from '../features/questions/questionsSlice';

const MyListsModal = ({ closeModal }) => {
  const dispatch = useDispatch();
  const { customLists } = useSelector(state => state.lists);

  const handleListClick = (list) => {
    dispatch(setSelectedTopic(null)); // Deselect any topic
    dispatch(selectList(list));       // Select the clicked list
    closeModal();                     // Close the modal to show the list view
  };

  const handleDelete = (listId, listName) => {
    // Stop the click from propagating to the list item itself
    event.stopPropagation(); 
    
    if (window.confirm(`Are you sure you want to delete the list "${listName}"?`)) {
      dispatch(deleteList(listId))
        .unwrap()
        .then(() => toast.success(`List "${listName}" deleted.`))
        .catch(err => toast.error(err.msg || "Failed to delete list."));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={closeModal}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-lg"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 flex justify-between items-center border-b border-slate-700">
          <h2 className="text-xl font-bold text-slate-100">My Custom Lists</h2>
          <button onClick={closeModal} className="p-1 rounded-full hover:bg-slate-700"><XMarkIcon className="h-6 w-6" /></button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {customLists.length > 0 ? (
            <ul className="space-y-3">
              {customLists.map(list => (
                <li key={list._id}>
                  <button
                    onClick={() => handleListClick(list)}
                    className="w-full flex justify-between items-center text-left p-4 rounded-lg bg-slate-700/50 hover:bg-purple-500/20 transition-all group"
                  >
                    <div>
                      <p className="font-semibold text-slate-100">{list.name}</p>
                      <p className="text-sm text-slate-400">{list.questions.length} questions</p>
                    </div>
                    <button
                      onClick={() => handleDelete(list._id, list.name)}
                      className="p-2 rounded-full text-slate-500 hover:bg-red-500/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete List"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-lg font-semibold">You haven't created any lists yet.</p>
              <p className="mt-2 text-sm">Click the list icon on any question to create your first list!</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MyListsModal;