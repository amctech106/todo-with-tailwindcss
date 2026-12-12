import { useState } from 'react'


function App() {
  const [count, setCount] = useState([]);

  return (
    <>
    <body className='bg-gray-100'>
      <h1 className='text-center text-4xl font-bold mt-30'>TODO APP</h1>
    <div className=' w-150 h-120 shadow-2xl  flex justify-center items-center mt-5 ml-auto mr-auto rounded-3xl bg-white' >
      <div>
        <input type="text" placeholder='Add a new task...' className='px-4 py-2 rounded-lg w-80' />
        <button className='bg-blue-500 text-white px-10 py-2 rounded-lg ml-2 border-2 border-blue-500 w-30 ' type='submit'>Add</button>
      </div>

      </div>
    </body>
    
    </>
  )
}

export default App
