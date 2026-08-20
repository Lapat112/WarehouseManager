import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter ,createBrowserRouter,RouterProvider } from 'react-router-dom'


import './index.css'
import App from './App.tsx'
import Insidedata from './Product/Insidedata.tsx'
import Dashbord from './Dashbord/Dashbord.tsx'
import Login from './Login/Login.tsx'
import Register from './Register/Register.tsx'


const router = createBrowserRouter([
  {path:'/', element: <App/>,
    children:[
      {path:'Dashbord',element:<Dashbord/>},
      {path:'Insidedata',element:<Insidedata/>},
      {path:'Login',element:<Login/>},
      {path:'Register',element:<Register/>}


     
    ]
  }
 ]
)

createRoot(document.getElementById('root')!).render(    
    <RouterProvider router={router} />
)
