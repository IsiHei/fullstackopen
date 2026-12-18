import Todo from './Todo'

const TodoList = ({ todos, deleteTodo, completeTodo }) => {
  return (
    <>
      {todos.map((todo) => (
        <div key={todo._id}>
          <hr />
          <Todo todo={todo} onDelete={deleteTodo} onComplete={completeTodo} />
        </div>
      ))}
    </>
  )
}

export default TodoList
