import React from 'react';
import { FiMoreHorizontal, FiUserPlus } from "react-icons/fi";
import { MdEdit } from "react-icons/md";
import { useContext } from 'react';
import CardAdd from './CardAdd';
import { BoardContext } from '../Context/BoardContext';
import { DragDropContext, Draggable , Droppable } from 'react-beautiful-dnd';
function Main() {

  const { allBoard, setAllBoard } = useContext(BoardContext);
  const bdata = allBoard.boards[allBoard.active];

  const cardData = (e) => {
    if (!e) return;
    let newList = [...bdata.list];
  }


  return (
    <div className="flex flex-col w-full bg-[#0d1117] text-[#c9d1d9]" >
      <div className='p-3 flex justify-between items-center border-b border-[#30363d] bg-[#010409]'>
        <h2 className='text-lg font-semibold'>{bdata?.name || 'My Board'}</h2>
        <div className='flex items-center space-x-2 mt-2'>
          <button className='bg-[#21262d] border border-[#30363d] px-2 py-1 mr-2 rounded-md flex items-center hover:bg-[#30363d] transition-colors'>
            <FiUserPlus size={16} className="mr-2" /> Share
          </button>
          <button className='hover:bg-[#161b22] px-2 py-1 h-8 rounded-md flex items-center transition-colors'>
            <FiMoreHorizontal size={16} />
          </button>
        </div>
      </div>

      <div className='flex flex-col w-full grow relative'>
  <div className="absolute top-0 left-0 pb-2 right-0 bottom-0 p-3 flex overflow-x-scroll overflow-y-hidden">
    {bdata?.list?.map((list, li) => (
      <div key={li} className='mr-3 w-60 h-fit rounded-md p-2 bg-[#161b22] border border-[#30363d] shrink-0'>
        <div className='list-body'>
          <div className='list-header p-1 flex justify-between items-center mb-2'>
            <span className="text-sm font-medium">{list.title || 'To do'}</span>
            <button className='hover:bg-[#21262d] p-2 rounded-md flex items-center transition-colors'>
              <FiMoreHorizontal size={16} />
            </button>
          </div>

          {list.items && list.items.map((item, idx) => (
            <div key={item.id || idx} className='item flex justify-between items-center bg-[#0d1117] p-1 cursor-pointer rounded-md border border-[#30363d] hover:bg-[#161b22] mb-2 transition-colors'>
              <span className="text-sm">{item.title}</span>
              <button className='hover:bg-[#21262d] p-1 rounded-md transition-colors'>
                <MdEdit size={16} />
              </button>
            </div>
          ))}

          <CardAdd getCard={(e) => cardData(e)} />
        </div>
      </div>
    ))}
  </div>
</div>


    </div>
  )
}

export default Main;