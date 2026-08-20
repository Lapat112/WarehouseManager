import { Outlet } from 'react-router-dom'



import './App.css'
import Dashbord from './Dashbord/Dashbord.tsx'
import Nav from './NAVBAR/Nav.tsx'
import Sidebar from './SIDEBAR/SIDEBAR.tsx'
import Product from './Product/Insidedata.tsx'

function App() {
 

  return (
    <>
      <Nav/>
      <Sidebar/>
      <Outlet/>
    </>
  )
}

export default App
