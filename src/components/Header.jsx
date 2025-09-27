//src/components/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { openStatisticsModal } from "../features/ui/uiSlice";
import SearchBar from "./SearchBar";
import {
  Bars3Icon,
  StarIcon,
  ClockIcon,
  CalendarDaysIcon,
  Squares2X2Icon,
  ChartPieIcon,
  RectangleStackIcon,
  EllipsisVerticalIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid";

const Header = ({
  toggleSidebar,
  onStarredClick,
  onRevisionClick,
  onSpacedRevisionClick,
  onMyListsClick,
}) => {
  const dispatch = useDispatch();

  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const handleStatsClick = () => {
    dispatch(openStatisticsModal());
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuItems = [
    {
      label: "My Profile",
      icon: UserCircleIcon,
      to: "/profile",
      color: "text-slate-300",
    },
    {
      label: "My Lists",
      icon: RectangleStackIcon,
      onClick: onMyListsClick,
      color: "text-purple-400",
    },
    {
      label: "Statistics",
      icon: ChartPieIcon,
      onClick: handleStatsClick,
      color: "text-purple-400",
    },
    {
      label: "Starred",
      icon: StarIcon,
      onClick: onStarredClick,
      color: "text-yellow-400",
    },
    {
      label: "Revision Plan",
      icon: ClockIcon,
      onClick: onRevisionClick,
      color: "text-cyan-400",
    },
    {
      label: "Spaced Revision",
      icon: CalendarDaysIcon,
      onClick: onSpacedRevisionClick,
      color: "text-green-400",
    },
  ];

  return (
    <header className="bg-slate-800/80 backdrop-blur-sm shadow-md px-4 py-3 flex justify-between items-center z-20 border-b border-slate-700 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        <Link to="/">
          <h1 className="text-xl md:text-2xl font-bold hidden sm:block text-white">
            DSA Tracker
          </h1>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <SearchBar />

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onMyListsClick}
            className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-purple-400"
            title="Show My Lists"
          >
            <RectangleStackIcon className="h-6 w-6" />
          </button>
          <button
            onClick={handleStatsClick}
            className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-purple-400"
            title="Show Statistics"
          >
            <ChartPieIcon className="h-6 w-6" />
          </button>
          <button
            onClick={() => dispatch({ type: "ui/toggleViewMode" })}
            className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-cyan-400"
            title="Toggle View"
          >
            <Squares2X2Icon className="h-6 w-6" />
          </button>
          <button
            onClick={onStarredClick}
            className="p-2 rounded-full hover:bg-slate-700"
            title="Show Starred Questions"
          >
            <StarIcon className="h-6 w-6 text-yellow-400" />
          </button>
          <button
            onClick={onRevisionClick}
            className="p-2 rounded-full hover:bg-slate-700"
            title="Revision Planner"
          >
            <ClockIcon className="h-6 w-6 text-cyan-400" />
          </button>
          <button
            onClick={onSpacedRevisionClick}
            className="p-2 rounded-full hover:bg-slate-700"
            title="Spaced Revision"
          >
            <CalendarDaysIcon className="h-6 w-6 text-green-400" />
          </button>
          <Link
            to="/profile"
            className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white"
            title="My Profile"
          >
            <UserCircleIcon className="h-6 w-6" />
          </Link>
        </div>

        <div className="relative md:hidden">
          <button
            onClick={() => setMenuOpen(!isMenuOpen)}
            className="p-2 rounded-full text-slate-400 hover:bg-slate-700"
          >
            <EllipsisVerticalIcon className="h-6 w-6" />
          </button>
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                ref={menuRef}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute top-full right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden"
              >
                <ul>
                  {menuItems.map((item) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-200 hover:bg-slate-700 transition-colors"
                        >
                          <item.icon className={`h-5 w-5 ${item.color}`} />
                          <span>{item.label}</span>
                        </Link>
                      ) : (
                        <button
                          onClick={() => {
                            item.onClick();
                            setMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-200 hover:bg-slate-700 transition-colors"
                        >
                          <item.icon className={`h-5 w-5 ${item.color}`} />
                          <span>{item.label}</span>
                        </button>
                      )}
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => {
                        dispatch({ type: "ui/toggleViewMode" });
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-200 hover:bg-slate-700 transition-colors"
                    >
                      <Squares2X2Icon className="h-5 w-5 text-cyan-400" />
                      <span>Toggle View</span>
                    </button>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;
