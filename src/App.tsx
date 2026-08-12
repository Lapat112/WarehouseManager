import './App.css'


import Dashbord from './Dashbord/Dashbord.tsx'
import Nav from './NAVBAR/Nav.tsx'
import Sidebar from './SIDEBAR/SIDEBAR.tsx'
import Product from './Product/Product.tsx'

function App() {
 

  return (
    <>
      <Nav/>
      <Sidebar/>
      <Dashbord/>
    </>
  )
}

export default App
