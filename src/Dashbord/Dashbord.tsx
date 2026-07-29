import { useState } from 'react'
import './DashbordCss.css'

function Dashbord() {
 

  return (
    <>
        <main className='MainHome'>
            <div className='Valueofinventory'></div>

            <div className='Threeinventory'>                   
              <div className='TotalProducts'></div>
              <div className='InStock'></div>
              <div className='LowStock'></div>
            </div>

          <div className='Twoinventory'>
              <div className='StockMovements'></div>
              <div className='ProductCategories'></div>
          </div>


          <div className='Allproducts'></div>



        </main>
    </>
  )
}

export default Dashbord
