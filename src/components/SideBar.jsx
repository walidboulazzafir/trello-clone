import React from 'react';
import { useState, useEffect, useRef, } from 'react';
import { useContext } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlus } from "react-icons/fa";
import { Popover } from 'react-tiny-popover';
import { MdCancel } from "react-icons/md";
import { BoardContext } from '../Context/BoardContext';

function AnimatedPopover({ isOpen, children, content }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);


  const timerRef = useRef(null);

  useEffect(() => {
    clearTimeout(timerRef.current);
    if (isOpen) {
      setMounted(true);
      timerRef.current = setTimeout(() => setVisible(true), 10);
    } else {
      setVisible(false);
      timerRef.current = setTimeout(() => setMounted(false), 200);
    }
    return () => clearTimeout(timerRef.current);
  }, [isOpen]);

  const animatedContent = mounted ? (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-16px)',
        transition: 'opacity 300ms ease, transform 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        willChange: 'transform, opacity',
      }}
    >
      {content}
    </div>
  ) : null;

  return (
    <Popover
      isOpen={mounted}
      align='start'
      positions={['right', 'top', 'bottom', 'left']}
      content={animatedContent}
    >
      {children}
    </Popover>
  );
}

function SideBar() {

  const blankBoard = {
    name: '',
    bgcolor: '#069000',
    list: []
  }


  const [boardData, setBoardData] = useState(blankBoard);
  const [collapsed, setCollapsed] = useState(false);
  const [showpop, setShowpop] = useState(false);
  const { allBoard, setAllBoard } = useContext(BoardContext);

  const addBoar = () => {
    if (boardData.name.trim() === '') return;
    let newBoard = { ...allBoard };
    newBoard.boards.push(boardData);
    setAllBoard(newBoard);
    setBoardData(blankBoard);
    setShowpop(!showpop);
  }

  const setActiveBoard = (index) => {
    setAllBoard(prev => ({ ...prev, active: index }));
  }

  const popoverContent = (
    <div className="relative w-60 bg-[#0d1117] text-white rounded-lg shadow-2xl p-4 flex flex-col gap-4 border border-gray-700">
      <button
        onClick={() => setShowpop(false)}
        className="absolute top-2 right-2 p-1.5 rounded-md hover:bg-gray-800 transition-colors"
      >
        <MdCancel className="text-gray-400 hover:text-white" />
      </button>

      <h4 className="text-center text-lg font-semibold py-2">Create Board</h4>

      <img
        src="https://placehold.co/200x120/png"
        alt="Board Preview"
        className="w-full rounded-md border border-gray-700"
      />

      <div className="flex flex-col gap-3 w-full">
        <label htmlFor="title" className="text-sm font-medium">
          Board Title <span className="text-red-500">*</span>
        </label>
        <input
          value={boardData.name}
          onChange={(e) => setBoardData({ ...boardData, name: e.target.value })}
          type="text"
          id="title"
          className="h-8 px-2 w-full border border-gray-700 rounded bg-[#161b22] text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
          placeholder="Enter board title"
        />

        <label htmlFor="color" className="text-sm font-medium">
          Board Color
        </label>
        <input
          onChange={(e) => setBoardData({ ...boardData, bgcolor: e.target.value })}
          value={boardData.bgcolor}
          type="color"
          id="color"
          className="h-8 w-full rounded cursor-pointer border border-gray-700"
        />

        <button onClick={() => addBoar()} className="w-full rounded h-8 bg-blue-600 text-white hover:bg-blue-500 transition">
          Create
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="h-[calc(100vh-3rem)] border-r border-[#30363d] bg-[#0d1117] shrink-0 text-[#c9d1d9] overflow-hidden"
      style={{
        width: collapsed ? '3rem' : '17.5rem',
        transition: 'width 400ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Collapsed state */}
      <div
        style={{
          opacity: collapsed ? 1 : 0,
          transform: collapsed ? 'translateX(0)' : 'translateX(-10px)',
          transition: 'opacity 250ms ease, transform 250ms ease',
          transitionDelay: collapsed ? '200ms' : '0ms',
          pointerEvents: collapsed ? 'auto' : 'none',
          position: collapsed ? 'relative' : 'absolute',
        }}
        className="p-2 flex flex-col items-center gap-1"
      >
        <button
          onClick={() => setCollapsed(false)}
          className="hover:bg-[#161b22] p-2 rounded-md transition-colors"
          title="Expand sidebar"
        >
          <FaChevronRight />
        </button>
        {collapsed && (
          <AnimatedPopover isOpen={showpop} content={popoverContent}>
            <button
              onClick={() => setShowpop(!showpop)}
              className="hover:bg-[#161b22] p-2 rounded-md transition-colors text-gray-400 hover:text-[#c9d1d9]"
              title="Add board"
            >
              <FaPlus />
            </button>
          </AnimatedPopover>
        )}
        {allBoard.boards && allBoard.boards.map((board) => (
          <button
            key={board.id}
            className="hover:bg-[#161b22] p-2 rounded-md transition-colors w-full flex justify-center"
            title="My Trello board"
          >
            <span className="w-6 h-4 rounded-sm" style={{ backgroundColor: `${board.bgcolor}` }}></span>
          </button>
        ))}
      </div>

      {/* Expanded content */}
      <div
        style={{
          opacity: collapsed ? 0 : 1,
          transform: collapsed ? 'translateX(-12px)' : 'translateX(0)',
          transition: 'opacity 200ms ease, transform 200ms ease',
          transitionDelay: collapsed ? '0ms' : '150ms',
          pointerEvents: collapsed ? 'none' : 'auto',
          position: collapsed ? 'absolute' : 'relative',
          whiteSpace: 'nowrap',
        }}
      >
        <div className="p-2">
          <div className="workspace p-3 flex justify-between border-b border-b-[#30363d] items-center">
            <h4 className="text-sm font-medium text-[#c9d1d9]">Remote Dev's Workspace</h4>
            <button
              className="hover:bg-[#161b22] p-2 rounded-md ml-2 transition-colors"
              onClick={() => setCollapsed(true)}
            >
              <FaChevronLeft />
            </button>
          </div>

          <div className="boarderlist">
            <div className="flex justify-between py-2 px-3 items-center">
              <h6 className="text-xs uppercase tracking-wide text-gray-400">Your Boards</h6>

              {!collapsed && (
                <AnimatedPopover isOpen={showpop} content={popoverContent}>
                  <button
                    onClick={() => setShowpop(!showpop)}
                    className="hover:bg-[#161b22] p-1.5 rounded-md ml-2 transition-colors"
                  >
                    <FaPlus />
                  </button>
                </AnimatedPopover>
              )}
            </div>
          </div>

          <ul>
            {allBoard.boards && allBoard.boards.map((board, index) => (
              <li key={index}>
                <button onClick={() => setActiveBoard(index)} className="px-3 py-2 w-full text-sm flex justify-start items-center hover:bg-[#161b22] rounded-md transition-colors">
                  <span className="w-6 h-4 rounded-sm mr-2  shrink-0" style={{ backgroundColor: `${board.bgcolor}` }}></span>
                  <span className="w-full text-left">{board.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SideBar;