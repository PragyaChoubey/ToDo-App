import React from 'react'
import { useState } from 'react';
const TodoForm = ({onAddTodo}) => {

    const [inputValue,setInputValue]=useState({});
    
    const handleInputChange = (value)=>{
        setInputValue({id:value,content:value,checked:false})
      }

   const handlFormSubmit=(event)=>{
    event.preventDefault();
    onAddTodo(inputValue);
    setInputValue({id:" ",content:" ",checked:false});
   }
  return (
    
    
      <section className='form'>
    <form onSubmit={handlFormSubmit}>
    <div>
    <input type="text" className='todo-input' 
    autoComplete='off' 
    value={inputValue.content} 
    onChange={(event) => handleInputChange(event.target.value)}/>
    </div>
    <div>
        <button className='todo-btn'>Add Task</button>
    </div>
  </form>
    </section>
  )
}

export default TodoForm
