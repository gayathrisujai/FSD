import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import { Provider } from 'react-redux'
import store from './store'
import Counter2 from './components/Counter2'

function App() {

// const inc=() =>{
//   setCount(count+1)
// }

// const dec =() =>{
//   setCount(count-1)
// }

  return (
    <>
    <Provider store={store}>
      <Counter/>
      <Counter2 />
    </Provider>
    </>
  )
}

export default App
