import { CreateTodo } from './components/createTodo.jsx';
import { RenderTodo } from './components/RenderTodo.jsx';
import { useState } from 'react';
//import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  /*fetch('http://localhost:3000/todo').then( async function(res){
    const json = await res.json()
    setTodos(json.todos);
  })*/
  return (
    <div>
      <CreateTodo />
      <RenderTodo todos={todos} />
    </div>
  )
}

export default App
