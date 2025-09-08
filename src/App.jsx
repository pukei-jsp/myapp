import { useState } from 'react'
import '../src/assets/scss/style.scss'
import Button from '../src/elements/Button/index'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>hallo dunia</h1>
      <Button 
      
      children = {'Button'}
      isPrimary = {true}
      isLarge = {true}
      type = {'link'}
      isExternal = {true}
      isLoading = {true}
      />
    </>
  )
}

export default App
