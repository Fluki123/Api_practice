import './App.css'
import {NavLink, Outlet} from "react-router-dom"

function App() {

  return (
    <>
      <nav>
        <NavLink to ="/" >dragonball</NavLink>
        <NavLink to="/about" >naruto</NavLink>
        <NavLink to="/contact" >cowboy</NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default App
