import { useState } from 'react'
import './SIDEBAR.css'


import dataAnalysisIcon from "../assets/SIDEBAR/Dashbord.png";
import product from "../assets/SIDEBAR/Product.png";


function Sidebar() {
 
  

  return (
    <>
        <main className='MainSidebar'>
            <h1>StockFlow</h1>


            <section>
        
              <button className='Dashbord'>
                Dashbord
                <div className='DashbordPIGER' ><img src={dataAnalysisIcon} alt="" width={18} height={18} /></div>
                </button>
              
              <button className='Product'>Product
                <div className='ProductPIGER' ><img src={product} alt="" width={18} height={18} />
                
                </div>
              </button>
              
          



            </section>

        </main>
    </>
  )
}

export default Sidebar
