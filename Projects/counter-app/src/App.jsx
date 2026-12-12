import { useState } from 'react'

function App() {

  const[count,setCount] = useState(0);
  return (
    <div>
      <CCB count={count} setCount={setCount}/>
    </div>
  )
}

function CCB(props){
  function clickhandler(){
    props.setCount(props.count + 1);
  }
  return(
    <button onClick={clickhandler}>Counter {props.count}</button>
  )
}
export default App
