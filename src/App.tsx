import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FortuneTellerApp from './components/FortunteTellerApp'

function App() {
  // const [count, setCount] = useState(0)

  /**
   * 
   * ft
   * exterior
   *    yellow (top left)
   *    red (top right)
   *    turq (bot left)
   *    pink (bot left)
   * interior
   *    12 (top left)
   *    34 (top right)
   *    56 (bot right)
   *    78 (bot left)
   * if open_vert:
   *    can view(1 4 5 8)
   * if open_horz:
   *    can view(2 3 6 7)
   * if close
   *    can view all colors
   * 
   * Steps:
   * 1. pick color: ['yellow', red, turquoise, pink]
   * 2. count number of chars in color
   * 3. open and close ft for every character in color, alternate between vertical and horizontal
   * 4. if land on open horizontal, choose number in (2, 3, 6, 7); open and close ft n times, starting with open/close vertical
   * 5. elif land on open vertical, choose number in (1, 4, 5, 8); open and close ft n times, starting with open/close horizontal
   * 6. choose a number (depends on open horizontal or open vertical)
   * 7. open tab with your number on it
   * 8. read fortune corresponding to number
   * done"
   * 
   */

  return (
    <>

      <FortuneTellerApp />

    </>
  )
}

export default App
