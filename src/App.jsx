import React from 'react'
import Headers from './components/Header'
import SideBar from './components/SideBar'
import Main from './components/Main'
import { useState } from 'react'
import { BoardContext  } from './Context/BoardContext'

function App() {

  const boardData = {
    active:0,
    boards:[
      {name:'Project Management',
       bgcolor:'#069000',
       list:[
        {
          id:1,
          title:'To Do',
          items:[{
            id:"cdrFt",
            title:"Project description 1",
          }]
        },
        {
          id:2,
          title:'In Progress',
          items:[{
            id:"cdrFv",
            title:"Project description 2",
          }]
        },
        {
          id:3,
          title:'Done',
          items:[{
            id:"cdrFb",
            title:"Project description 3",
          }]
        }
       ]
      }
    ]
  }

  const [allBoard, setAllBoard] = useState(boardData);


  return (
    <>
      <Headers />
      <BoardContext.Provider value={{ allBoard, setAllBoard}}>
        <div className='content flex'>
          <SideBar />
          <Main />
        </div>
      </BoardContext.Provider>


    </>
  )
}

export default App
