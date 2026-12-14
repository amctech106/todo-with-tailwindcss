import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const formHandle = (e) => {
    e.preventDefault();

    const val = e.target[0].value;
    setTodos([...todos, val]);
    e.target[0].value = "";
  };

  const inputhandle = () => {
    return { formHandle };
  };

  const deleteHandle = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  const editTask = (index) => {
    const newTodo = prompt("Edit Todo", todos[index]);
    
    setTodos((oldTasks) =>
      oldTasks.map((todo, i) => (i === index ? newTodo : todo)),
    );
  };

  return (
    <>
      <h1 className="text-center text-4xl font-bold mt-20">TODO APP</h1>
      <form onSubmit={formHandle}>
        <div className=" w-100 h-120 shadow-2xl flex justify-center mt-5 ml-auto mr-auto rounded-3xl bg-white">
          <div className="mt-10">
            <input
              type="text"
              placeholder="Add a new task..."
              className="px-4 py-2 rounded-lg w-60 border-b-blue-500 border-2"
              onChange={inputhandle}
            />
            <button
              className="bg-blue-500 text-white px-10 py-2 rounded-lg ml-2 border-3 border-blue-500 w-30 "
              type="submit"
            >
              Add
            </button>

            <div className="mt-5 font-bold">
              {todos.map((item, index) => {
                return (
                  <div className="flex justify-between relative mt-4 ml-6">
                    <div className="w-40">
                      {index + 1} - {item}
                    </div>
                    <div>
                      {
                        <button
                          type="button"
                          className="bg-amber-500 text-white py-2 rounded-lg  w-20 "
                          onClick={() => editTask(index)}
                        >
                          Edit
                        </button>
                      }
                    </div>
                    <div>
                      {
                        <button
                          type="button"
                          className="bg-red-500  text-amber-50 w-20 py-2 rounded-lg"
                          onClick={() => deleteHandle(index)}
                        >
                          Delete
                        </button>
                      }
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default App;
