import { useState } from 'react'
import './Nav.css'

import SetiingNAV from "../assets/NAVBAR/setting.png";
import BellNAV from "../assets/NAVBAR/bell.png"

function Nav() {

  return (
    <>
        <main className='MainNav'>

            <button className='Setting' > 
              <div className='SettingPIGER' ><img src={SetiingNAV} alt="" width={22} height={22} /></div>
            </button>

             <button className='Bell' >

              <div className='BellPIGER' ><img src={BellNAV} alt="" width={22} height={22} /></div>

            </button>

           
          

        </main>
    </>
  )
}

export default Nav
