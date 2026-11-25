import { useState, useEffect } from 'react'

import './SellProduct.css'

import Bin from '../assets/Product/recycle-bin.png'
import Write from '../assets/Product/write.png'

function Product() {

  const [search, setSearch] = useState('')
  const [getData, setGetdata] = useState([])
  const [editOpen, setEditOpen] = useState(false)

 
  const [quantitysold,setQuantitysold] = useState('')
  const [profit,setProfit] = useState('')
  const [day,setDay] = useState('')
   


  const [editData, setEditData] = useState({
    id: '',
    Name: '',
    Remaining: '',
    Price: ''
  })

  

  useEffect(() => {
    fetch("http://localhost:80/Gateway/Product")
      .then((res) => res.json())
      .then((data) => {
        setGetdata(data)
      })
  }, [])


  // เปิดหน้าแก้ไข
  function editProduct(item) {
    setEditData({
      id: item.id,
      Name: item.Name,
      Remaining: item.Remaining,
      Price: item.Price
    })
    setEditOpen(true)
  }

// บันทึกการขาย 
  function SalesRecord(){
  fetch("http://localhost:8000/SellProduct/SalesRecord", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    Name : editData.Name,
    QuantitySold : quantitysold,
    Profit :profit,
    Day: day
})
})
.then(res => res.json())
.then(data => {console.log(data); alert("Add sucessfull")})

}
 
  // ค้นหา
  const filterdata = getData.filter((item) =>
    item.Name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <main className="MainHomeProduct">
        <div className="w-full h-[112px] left-0 top-0 absolute">
          <p className="text-[18px] left-8 top-5 absolute font-bold"> ขายสินค้าทั้งหมด (Sell All Product) </p>
          {/* Search */}
          <input type="text" placeholder="Search Product" value={search} onChange={(e) => setSearch(e.target.value)} className="Search-bar absolute text-center top-[1.2rem] left-[95rem] transform -translate-x-1/2 w-[20%] h-[1.7rem] bg-[#FFFFFF] border-[#767676] border-1 rounded-[10px]"/>
          <table className="w-full text-left text-sm relative top-16">
            <thead>
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-slate-500"> รหัสสินค้า </th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500"> ชื่อสินค้า </th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500"> คงเหลือ</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500"> ราคา(ต่อชิ้น)</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500">จัดการ</th>
              </tr>
            </thead>
          </table>
        </div>
        
        {/* Data */}
        {filterdata.map((item, index) => (

          <div key={item.id} className="ProductData w-full h-[4rem] absolute left-0 top-30 border-1 border-[#e2e2e2]" style={{ top: `${120 + (index * 64)}px` }} >
            <table className="w-full table-fixed absolute top-5 left-[-4rem]">
              <thead>
                <tr>
                  <th className="Anb left-0 absolute w-[15%] text-[15px] text-sm font-medium"> {item.id} </th>
                  <th className="Bnb left-[21.5rem] absolute w-[20%] text-[15px] font-medium"> {item.Name}</th>
                  <th className={`Dnb left-[48.5rem] absolute w-[15%] text-[15px] font-medium ${ item.Remaining <= 10 ? "text-red-500" : "" }`} > {item.Remaining} ชิ้น</th>
                  <th className="Enb left-[70.2rem] absolute w-[10%] text-[15px] font-medium"> ฿ {item.Price} </th>

                
                  {/* Edit */}
                  <button className="bg-[#ffffff] w-[42px] h-[42px] border-1 border-[#cccccc] rounded-[10px] absolute left-[108rem] top-[-10px] flex items-center justify-center" onClick={() => editProduct(item)} >
                    <img src={Write} alt="edit" className="w-[25px] h-[25px]"/>
                  </button>
                </tr>
              </thead>
            </table>
          </div>

        ))}


        {/* Edit Box */}

        {editOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-[625px] h-[420px] rounded-[20px] shadow-xl p-8">
              <h2 className="text-[24px] font-bold mb-6"> บันทึกการขายสินค้า </h2>
              
                <label className="block mb-2">ชื่อสินค้า</label>
                <label className="relative top-[-2.1rem] left-[13rem]"> ราคา(ต่อชิ้น)</label>
                <label className='relative top-[-2.2rem] left-[21rem]'> จำนวนสินค้า</label>
             <div className="w-full h-[2rem]  relative top-[-1rem]">

                <input readOnly type="text" value={editData.Name} onChange={(e) => setEditData({ ...editData, Name: e.target.value })}className="w-[10rem] h-[40px] rounded-[10px] px-1  " />
                <div className="w-[10rem] h-[40px]  rounded-[10px]  relative top-[-2rem] left-[28rem]">{editData.Remaining}</div>             
                <div  className="w-[10rem] h-[40px] rounded-[10px]  relative top-[-4.5rem] left-[14.8rem]">{editData.Price}</div>
              </div>
        
                <label className="relative top-[1rem] left-[0.5rem]"> จำนวนสินค้าที่ขาย</label>
                <input className="w-[10rem] h-[40px] border border-[#cccccc] rounded-[10px] px-3 relative top-[4rem] left-[-7.3rem]" value={quantitysold} onChange={ (e) => setQuantitysold(e.target.value)}/>
        
                <div className="relative top-[-1rem] left-[14rem] ">กำไร</div>
                <input  className="w-[10rem] h-[40px] border border-[#cccccc] rounded-[10px] px-3 relative top-[0rem] left-[13rem]" value={profit} onChange={ (e) => setProfit(e.target.value)}/>
             
                <div className="relative top-[-5rem] left-[26rem] ">วัน/เดือน/ปี</div>
                <input  className="w-[10rem] h-[40px] border border-[#cccccc] rounded-[10px] px-3 relative top-[-4rem] left-[25rem]" value={day} onChange={ (e) => setDay(e.target.value)}/>

              {/* Buttons */}
              <div className="flex justify-end gap-3 relative top-[5zrem]">
                <button onClick={() => setEditOpen(false)} className="w-[100px] h-[40px] border border-[#cccccc] rounded-[10px]" > ยกเลิก </button>
                <button  className="w-[100px] h-[40px] bg-black text-white rounded-[10px]" onClick={SalesRecord}>บันทึก</button>
              </div>
            
            </div>



          </div>

        )}

      </main>

    </>

  )

}

export default Product