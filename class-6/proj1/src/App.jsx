import { Fragment, useState } from 'react'

function App() {
  return(
    <>
    <HeaderWithButton></HeaderWithButton>
    <Header title="Welcome to My App2"></Header>
    </>
  )
}
function HeaderWithButton(){
  const [text, setText] = useState("Welcome to My App")

  function updatetext(){
  setText("This is a new text"+ Math.random());
} 

  return (
    <Fragment>
    <button onClick={updatetext}>Click me</button>
    <Header title={text}></Header>
    </Fragment>
  )
}
function Header({title}){
  return(
    <>
    <div>
      <h1>{title}</h1>
    </div>
    </>
  )
}

export default App
