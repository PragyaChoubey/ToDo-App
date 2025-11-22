import React from 'react'
import { CiCircleCheck } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
const TodoList = ({checked,onHandleCheckTodo,data,onHandleDeleteTodo}) => {
  return (
    <li >
          <span className={checked? "checkList" : "notCheckList"}>{data}</span>
          <button onClick={()=> onHandleCheckTodo(data)}><CiCircleCheck /></button>
          <button onClick={() => onHandleDeleteTodo(data)}><MdDelete /></button>
        </li>
  )
}

export default TodoList
