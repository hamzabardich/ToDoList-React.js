import './App.css';
import { useState ,useRef } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
 
 const inputref = useRef();
 
  const handleaddbutton = () => {
    const text = inputref.current.value;
    const taskobject = {completed : false, text};
    setTasks([...tasks, taskobject]);
     inputref.current.value = '';
  }

  const handletaskcomplete = (index) => {
    const newtodoes = [...tasks];
    newtodoes[index].completed = !newtodoes[index].completed;
    setTasks(newtodoes);
  };
  const handeldeletetask = (index) => {
    const newtodoes = [...tasks];
    newtodoes.splice(index, 1);
    setTasks(newtodoes);
  }

  return (
    <div className="App">
      <h1>To do list</h1>
      <div className='container'>
      <ul>
         {tasks.map(({text , completed}, index) => {
          return (
            <li className={completed ? "Done" : ""} key={index}>
              <span className="task-text" onClick={() => handletaskcomplete(index)}>{text}</span>
              <span className="delete-button" onClick={() => handeldeletetask(index)}>❎</span>
            </li>
          );
         })}
      </ul>   
      <input ref={inputref} type="text" placeholder="Add a new task" />
      <button onClick ={handleaddbutton}>Add</button>
      </div>
     
    </div>
  );
}

export default App;
