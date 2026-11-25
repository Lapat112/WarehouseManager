import { useState, useEffect } from 'react'
import './AddProduct.css'

function AddProduct() {

  const [Name, setName] = useState("");
  const [Remaining, setRemaining] = useState("");
  const [Price, setPrice] = useState("");



function AddProductAll(){
  fetch("http://localhost:8001/Gateway/AddProduct", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    Name: Name,
    Remaining : Remaining,
    Price   : Price
  })
})
.then(res => res.json())
.then(data => {console.log(data); alert("Add sucessfull")})

}

    

    return (
        <>
            <main className="MainHomeAddProduct">

                <div className="absolute top-8 text-[20px] font-bold">Add Product</div>

                <div className="w-[47rem] h-[25rem] absolute top-[5rem]">

                    <text className="absolute top-8 left-0"> Product Name </text>

                    <input type="text"  value={Name} onChange={(e) => setName(e.target.value)} className="w-[45rem] border border-gray-300 rounded-xl px-5 py-3 mt-19"/>

                    
                
                    <div className="absolute top-[10rem] left-1">ราคา</div>

                    <input type="number" className="w-[20rem] border border-gray-300 rounded-xl px-5 py-3 absolute top-[12rem] left-0" value={Remaining} onChange={ (e) => setRemaining(e.target.value)}/>

                
                    <div className="absolute top-[10rem] left-[25.3rem]"> จำนวน </div>

                    <input type="number" className="w-[20rem] border border-gray-300 rounded-xl px-5 py-3 absolute top-[12rem] left-[25rem]" value={Price} onChange={(e) =>setPrice(e.target.value)} />

                    {/* ปุ่มเพิ่มข้อมูล */}
                    <button className="bg-[#00bcf5] w-[12rem] h-[3rem] absolute top-90 left-[0rem] rounded-xl" onClick={AddProductAll} > เพิ่มข้อมูล </button>

                </div>

            </main>
        </>
    )
}

export default AddProduct