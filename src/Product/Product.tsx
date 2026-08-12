import { useState ,useEffect } from 'react'
import './Product.css'
import { data } from 'react-router-dom'


function Product() {
 
  const [search,setSearch] = useState("")
  const [getdata,setGetdata] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/calorie")
    .then(res => res.json())
    .then( data => {setGetdata(data)})
  },[])  

  const filterproduct = getdata.filter( Imindata => Imindata.Name.toLowerCase().includes(search.toLowerCase()))








  return (
    <>
        <main className='MainHomeProduct'>
            <div className="Header absolute left-5 top-8 text-[18px] font-extrabold">สินค้าทั้งหมด (All Products) </div>
            <div className='twobox absolute left-[16rem] top-5.5 w-[7rem] h-[3rem] '>
             <button className="twobox absolute left-5 top-[6px] w-[5rem] h-[35px] bg-[#ffff] border-[#b6b6b6] border-1 flex items-center justify-center rounded-[8px] cursor-pointer">เรียง</button>                    
            </div>

            <input type="text" placeholder="Search food"  className="Search-bar absolute text-center top-[28px] left-[79rem] w-[25%] h-[2.2rem] bg-[#FFFFFF] border-[#767676] border-1 rounded-[10px]"></input>
            <div className='ni absolute left-[0rem] top-20 w-[108rem] h-[39px] '>
              <text className='fo absolute left-[2rem] top-[6px]'>รหัสสินค้า</text>
              <text className='four absolute left-[15rem] top-[6px]'>ชื่อสินค้า</text>             
              <text className='three absolute left-[70rem] top-[6px]'>คงเหลือ</text>
              <text  className='four absolute left-[80rem] top-[6px]' >ราคา</text>
              <text className='five absolute left-[90rem] top-[6px] '>หมวดหมู่</text>
              <text className='six absolute left-[104rem] top-[6px] '>จัดการ</text>
            </div>



             <div className='ProductAll'>





{filterproduct.map(item =>(
                  <div  className="content bg-[FFFFFF] w-[100%] h-[5rem] left-[1px] top-[1px] border-[#d3d3d3] border-1 relative  mb-5 " >
                    <p className="text-[28px] absolute top-[19px] left-[15rem]">{item.Name}</p>
                    <p className="text-[20px] absolute top-[28px] left-[4rem]">{item.Id}</p>
                    
                    <div className='barcomman  w-[36%] h-[4rem] absolute right-0 bg-amber-200'>
                      
                      <p className="text-[20px] absolute top-[28px] left-[1rem]"> 3ชิ้น</p>

                      <p className="text-[20px] absolute top-[28px] left-[10rem]"> ฿ 152</p>

                      <p className="text-[20px] absolute top-[27px] left-[20rem]"> อุปกรณ์ IT</p>

          
                      <button className="bg-[#ffffff] w-[45px] h-[45px] border-1 border-[#aaaaaa] shadow-xl rounded-[10px] absolute left-[35rem] top-[1.2rem] absolute  flex items-center justify-center"> </button>
                    </div>
                  </div>
                  ))}
             </div>
           


        </main>
    </>
  )
}

export default Product
