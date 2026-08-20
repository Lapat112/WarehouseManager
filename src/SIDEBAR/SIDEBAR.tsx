import { useState } from 'react'
import { Link } from 'react-router-dom';
import './SIDEBAR.css'


import dataAnalysisIcon from "../assets/SIDEBAR/Dashbord.png";
import product from "../assets/SIDEBAR/Product.png";
import Login from "../assets/SIDEBAR/Login.png";
import  Register  from "../assets/SIDEBAR/register.png";

function Sidebar() {
 
  

  return (
    <>
        <main className='MainSidebar'>
            <h1>StockFlow</h1>


            <section>
              <Link to={"Dashbord"}>
              <button className='Dashbord'>
                Dashbord
                <div className='DashbordPIGER' ><img src={dataAnalysisIcon} alt="" width={18} height={18} /></div>
                </button>
              </Link>

              <button className='Product'>Product
                <div className='ProductPIGER' ><img src={product} alt="" width={18} height={18} />
                
                </div>
              </button>
              


              <Link to={"Login"}>
              <button className="Login">Login
                <div className='ProductPIGER' ><img src={Login} alt="" width={18} height={18} /></div>
              </button>
              </Link>
              
              
              <Link to={"Register"}>
              <button className="Register">Register
                <div className='ProductPIGER' ><img src={Register} alt="" width={18} height={18} /></div>
              </button>
              </Link>
              
                



            </section>

        </main>
    </>
  )
}

export default Sidebar
