import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import './App.css'
import Navbar from './Components/Navbar'

function App() {
  const [todo, setTodo] = useState(" ")
  const [todos, setTodos] = useState([])
  const [showfinished, setShowfinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  const saveToLos = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo);
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLos()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLos()
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("  ")
    saveToLos();
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLos()
  }
  const shwChecktodo = (params) => {
    setShowfinished(!showfinished)
  }



  return (
    <>
      <Navbar />
      <div className="container bg-teal-100 sm:w-[80%] mx-auto min-h-[80vh] lg:w-[50%] border rounded-xl mt-5 p-3">
        <h1 className='font-bold text-2xl'>Add a Todo</h1>
        <div className="main mx-auto">
          <div className="todos flex  w-[100%] gap-3 p-4">
            <input onChange={handleChange} value={todo} type="text" className='w-full gap-2 font-semibold text-lg p-2' />
            <button onClick={handleAdd} disabled={todo.length <= 3} className='bg-blue-600 text-white text-xl p-3 font-bold rounded z-0 hover:bg-blue-700'>Save</button>
          </div>
          <div className="text-base my-3"> <input className='mx-3' onChange={shwChecktodo} checked={showfinished} id="show" type="checkbox" name="" /><label htmlFor="show">Show check todo</label></div>
          <h1 className='font-bold text-2xl'>Yours Todo</h1>
          {todos.length == 0 && <div className='my-5 text-xl font-bold text-center'>No todo to display</div>}
          {todos.map(item => {

            return (showfinished || !item.isCompleted) && <div key={item.id} className='flex justify-center'>
              <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} className='mt-2' id="" />
              <div className="todo mt-2 ml-5 flex justify-between  bg-violet-100 rounded-lg text-black text-[22px] font-semibold p-2 w-[80%]">
                <div className={item.isCompleted ? "line-through" : " "}>{item.todo} </div>
                <div className="btns flex h-11">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-green-600 text-white text-lg mx-[10px] px-2 py-1 font-bold rounded z-0 hover:bg-green-700'>Edit</button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-red-600 text-white text-lg mx-[10px] px-2 py-1 font-bold rounded z-0 hover:bg-red-700'>Delete</button>
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
