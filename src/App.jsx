import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import { v4 as uuidv } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  // 1. Load Data
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let storedTodos = JSON.parse(todoString)
      setTodos(storedTodos)
    }
  }, [])

  // 2. Save Data
  const saveToLS = (updatedTodos) => {
    localStorage.setItem("todos", JSON.stringify(updatedTodos))
  }


  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
  }

  const handleAdd = () => {
    if (todo.length < 3) return;
    const newTodos = [...todos, { id: uuidv(), todo, isCompleted: false }]
    setTodos(newTodos)
    setTodo("")
    saveToLS(newTodos)
  }

  const handleDelete = (id) => {
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  const handleEdit = (id) => {
    let t = todos.find(i => i.id === id)
    setTodo(t.todo)
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="mx- 3 md : container  md : mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] w-full md:w-1/2">
      <h1 className='font-bold text-center text-xl'>Manage your task at one place </h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <div className="flex gap-2">
            <input onChange={handleChange} value={todo} type="text" className='w-full rounded-lg px-5 py-1' />
            <button onClick={handleAdd}  disabled={todo.length<=3} className='bg-violet-800 hover:bg-violet-950  disabled:bg-violet-700 p-2 py-1 text-sm font-bold text-white rounded-md'>Save</button>
          </div>
        </div>

        {/* Checkbox logic fix */}
        <div className='flex gap-2 items-center my-4'>
          <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> 
          <span className='font-semibold'>Show finished</span>
        </div>

        <h2 className='font-bold text-lg'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No todos to display</div>}
          
        { todos.map(item=>{

        
           
              return (showFinished  || item.isCompleted) &&
                <div key={item.id} className="todo flex my-3 justify-between items-center bg-white p-3 rounded-lg shadow-sm gap-4">
                  <div className='flex gap-3 items-center flex-1'>
                    <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                    <div className={`${item.isCompleted ? "line-through text-gray-500" : ""} break-all`}>
                      {item.todo}
                    </div>
          
                  </div>

                  <div className="buttons flex items-center h-fit shrink-0">
                    <button onClick={() => handleEdit(item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 h-fit'>Edit</button>
                    <button onClick={() => handleDelete(item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 h-fit'>Delete</button>
                  </div>
                </div>
                 })
                }
              
            
         
        </div>
      </div>
    </>
  )
}

export default App