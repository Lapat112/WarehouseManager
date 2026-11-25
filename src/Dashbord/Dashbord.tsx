import { useState,useEffect } from "react";
import { Link } from "react-router-dom";



import "./DashbordCss.css";
import Nav from "../NAVBAR/Nav";

function Dashbord() {
 
 const [getData,setGetdata] = useState({})
 const [profit,setProfit] = useState([])

   useEffect(() => {
    fetch("http://localhost:80/Gateway/Dashbord/totalprice")
      .then((res) => res.json())
      .then((data) => {
        setGetdata(data)
      })
  }, [])

  {/*Profit */}
   useEffect(() => {
    fetch("http://localhost:80/Gateway/Dashbord/Profit")
      .then((res) => res.json())
      .then((data) => {
        setProfit(data)
      })
  }, [])


  return (
    <main>
      <div className="w-[91%] h-[8rem] absolute left-40 bg-white rounded-2xl shadow-sm  ">
      {/* Left side: text content */}
      <div className="w-[15rem] h-[5rem]  left-8 top-2 absolute  ">
        <p className=" absolute top-5   text-sm text-slate-500 mb-1">มูลค่าสินค้าคงคลังทั้งหมด (Total Value) </p>
        <div className="flex items-center gap-2">
          <p className=" absolute top-10 text-[35px] font-bold text-slate-900">$ {getData.totalPrice}</p>      
        </div>
   
      </div>
    </div>
      

      <div className="flex flex-wrap gap-8 absolute top-54 left-40">
      {/* จำนวนสินค้าทั้งหมด */}
      <div className="w-[50rem] h-[140px] bg-white rounded-2xl shadow-sm p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">จำนวนสินค้าทั้งหมด (Total Products)</p>
          <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
            📦
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{getData.totalRemaining}</span>
            <span className="text-sm text-slate-400">รายการ</span>
          </div>
         
        </div>
      </div>

      {/* สินค้าพร้อมขาย */}

      <div className="w-[55.7rem] h-[140px] bg-white rounded-2xl shadow-sm p-5 flex flex-col justify-between absolute left-[53rem]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">ยอดขายวันนี้ (In Stock)</p>
            <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
              ✅
            </div>
          </div>
        <div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900"></span>
            <span className="text-sm text-slate-400">รายการ</span>
          </div>
          
        </div>
      </div>


    </div>
    

    <div className="grap w-[91%] min-h-[34rem] bg-white rounded-2xl shadow-sm  top-[24rem] left-40 absolute">
      <div className="w-full h-[70px] bg-amber-300   ">
         <p className="text-sm text-[20px] left-8 top-5 absolute">การเคลื่อนไหวของสต็อกสัปดาห์นี้ (Recent Stock Movement)</p>
          

      </div>
    </div>
      
    </main>
  );
}

export default Dashbord;