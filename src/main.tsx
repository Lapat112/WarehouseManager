import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter ,createBrowserRouter,RouterProvider } from 'react-router-dom'


import './index.css'
import App from './App.tsx'
import Product from './Product/Product.tsx'
import Dashbord from './Dashbord/Dashbord.tsx'
import Login from './Login/Login.tsx'
import Register from './Register/Register.tsx'
import AddProduct from './AddProduct/AddProduct.tsx'
import SellProduct from './SellProduct/SellProduct.tsx'



const router = createBrowserRouter([
  {path:'/', element: <App/>,
    children:[
      {path:'Dashbord',element:<Dashbord/>},
      {path:'Product',element:<Product/>},
      {path:'Login',element:<Login/>},
      {path:'Register',element:<Register/>},
      {path:'AddProduct',element:<AddProduct/>},
      {path:'SellProduct',element:<SellProduct/>},
    


     
    ]
  }
 ]
)

createRoot(document.getElementById('root')!).render(    
    <RouterProvider router={router} />
)
