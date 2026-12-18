export function RenderTodo({ todos = [] }) {
    return (
        <>
        {todos.map(function(todo){
            return(
                <div>
                    <h1>{todo.title}</h1>
                    <p>{todo.description}</p>
                    <button>{todo.complete==true ? 'Complete' : 'Mark as complete'}</button>
                </div>
            )
        })}
        </>
    )
}