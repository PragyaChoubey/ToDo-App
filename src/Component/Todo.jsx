import './Todo.css'
import TodoDate from './TodoDate';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import { useState } from 'react';
const Todo = () => {
  
  const todoKey="reactTodo";
  
  const [task,setTask]=useState(()=>{
    const rawTodos= localStorage.getItem(todoKey);
    if(!rawTodos)return[];
    return JSON.parse(rawTodos);
  });
  
  const handlFormSubmit = (inputValue)=>{
    const{id,content,checked}=inputValue;
   if(!content) return;
  //  if(task.includes(inputValue)) return;
  const ifTodoContentMatched=task.find(
    (curTask)=>curTask.content===content
  );
  if(ifTodoContentMatched) return;
   setTask((prevTask) =>[...prevTask,{id,content,checked}]) ;
    
  }

  //todo add local storage
  localStorage.setItem(todoKey,JSON.stringify(task))

  const handleDeleteTodo =(value)=>{
      //  console.log(task)
      //  console.log(value)
       const updatedTask = task.filter((curTask) => curTask.content !== value);
       setTask(updatedTask);
  }
  const handleClearTodo = ()=>{
    setTask([]);
  }


  const HandleCheckTodo = (content)=>{
   const updatedTask = task.map((curTask)=>{
   if(curTask.content == content){
     return{...curTask,checked:!curTask.checked};
    }
    else{
      return curTask;
    }
   });
   setTask(updatedTask);
  }

 
  return (
    <>
<section className='todo-container'>
        <header>
            <h1>Todo List</h1>
            <TodoDate/>
        </header>
      <TodoForm onAddTodo={handlFormSubmit}/>
<section className='myUnOderList'>
<ul>
           {task.map((curTask) =>{
           return(
          <TodoList key={curTask.id} 
          data={curTask.content} 
          checked={curTask.checked}
          onHandleDeleteTodo={handleDeleteTodo}
          onHandleCheckTodo={HandleCheckTodo}
          />
          )
          })}
</ul>
</section>
           <section>
             <button className='clear-btn' onClick={handleClearTodo}>Clear all</button>
          </section> 
</section>
</>
)
}
export default Todo

