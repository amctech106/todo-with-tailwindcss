import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const formHandle = (e) => {
    e.preventDefault();
    const val = e.target[0].value;
    setTodos([...todos, val]);
  };

  const inputhandle = (e) => {
    return { formHandle };
  };
  return (
    <>
      <h1 className="text-center text-4xl font-bold mt-30">TODO APP</h1>
      <form onSubmit={formHandle}>
        <div className=" w-150 h-120 shadow-2xl  flex justify-center mt-5 ml-auto mr-auto rounded-3xl bg-white">
          <div className="mt-10">
            <input
              type="text"
              placeholder="Add a new task..."
              className="px-4 py-2 rounded-lg w-80 border-b-blue-500 border-2"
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
                  <p  >
                    {index + 1} - {item}
                  </p>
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
