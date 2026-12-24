import React, { useState, useEffect } from 'react'

const App = () => {
  const [bgColor, setBgcolor] = useState('bg-red-900');
  const [bgColor2, setBgcolor2] = useState('bg-green-900');
  const [bgColor3, setBgcolor3] = useState('bg-yellow-900');

  const changeToRed = () => { setBgcolor('bg-red-500'), setBgcolor2('bg-green-900'), setBgcolor3('bg-yellow-900') }
  const changeToGreen = () => { setBgcolor2('bg-green-500'), setBgcolor('bg-red-900'), setBgcolor3('bg-yellow-900') }
  const changeToYellow = () => { setBgcolor3('bg-yellow-400'), setBgcolor2('bg-green-900'), setBgcolor('bg-red-900') }

  let i = 0           



  useEffect (() => {
    const interval = setInterval(() => {
    i++

    if (i % 3 == 1) {
      changeToRed()
    }
    if (i % 3 == 2) {
      changeToYellow()
    }
    if (i % 3 == 0) {
      changeToGreen()
    }
  }, 2000)
  return () => clearInterval(interval)
  }, [])
  

  const buttonStyle = 'rounded-[6px] px-4 py-2 text-white font-bold'



  return (
    <div className={`min-h-screen flex flex-col items-center justify-center gap-5  transition-colors duration-500`}>
      <div className="flex flex-col justify-center items-center gap-5 m-auto w-32 h-100 bg-black rounded-2xl">
        <div className={`${bgColor} rounded-full h-25 w-25 border-black border-[1px]`}>
        </div>
        <div className={`${bgColor3} rounded-full h-25 w-25 border-black border-[1px]`}>

        </div>
        <div className={`${bgColor2} rounded-full h-25 w-25 border-black border-[1px]`}>

        </div>
      </div>
      <h1 className='text-gray-300 text-sm'>Svetaforni rangini ozgartirish uchun bosing</h1>
      <div className="flex gap-4">
        <button onClick={changeToRed} className={`${buttonStyle} bg-red-500 hover:opacity-60`}>Qizil</button>
        <button onClick={changeToYellow} className={`${buttonStyle} bg-yellow-400 hover:opacity-60`}>Sariq</button>
        <button onClick={changeToGreen} className={`${buttonStyle} bg-green-500 hover:opacity-60`}>Yashil</button>


      </div>
    </div>
  )
}

export default App