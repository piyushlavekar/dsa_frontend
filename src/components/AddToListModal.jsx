// / src/components/AddToListModal.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { XMarkIcon, PlusIcon } from '@heroicons/react/24/solid';
import { createList, addQuestionToList } from '../features/lists/listsSlice';
import toast from 'react-hot-toast';

const AddToListModal = ({ question, closeModal }) => {
  const dispatch = useDispatch();
  const { customLists } = useSelector(state => state.lists);
  const [newListName, setNewListName] = useState('');

  const handleAddToList = (listId) => {
    dispatch(addQuestionToList({ listId, questionName: question.name }));
    toast.success(`Added '${question.name}' to list!`);
    closeModal();
  };
  
  const handleCreateAndAdd = (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    dispatch(createList(newListName.trim()))
      .unwrap()
      .then((newList) => {
        dispatch(addQuestionToList({ listId: newList._id, questionName: question.name }));
        toast.success(`Created list '${newList.name}' and added question!`);
        closeModal();
      })
      .catch((err) => {
        toast.error(err.msg || "Failed to create list.");
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={closeModal}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 flex justify-between items-center border-b border-slate-700">
          <h2 className="text-lg font-semibold text-slate-100">Add "{question.name}" to a list</h2>
          <button onClick={closeModal} className="p-1 rounded-full hover:bg-slate-700"><XMarkIcon className="h-6 w-6" /></button>
        </div>
        <div className="p-5 max-h-[60vh] overflow-y-auto">
          <ul className="space-y-2 mb-6">
            {customLists.map(list => (
              <li key={list._id}>
                <button 
                  onClick={() => handleAddToList(list._id)}
                  className="w-full text-left p-3 rounded-lg bg-slate-700/50 hover:bg-cyan-500/20 transition-colors"
                >
                  {list.name} <span className="text-xs text-slate-400">({list.questions.length} items)</span>
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={handleCreateAndAdd} className="flex items-center gap-2 border-t border-slate-700 pt-4">
            <input 
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="Or create a new list..."
              className="flex-grow bg-slate-900 border border-slate-600 rounded-lg p-2 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
            <button type="submit" className="bg-cyan-600 p-2 rounded-lg hover:bg-cyan-500"><PlusIcon className="h-6 w-6"/></button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AddToListModal;