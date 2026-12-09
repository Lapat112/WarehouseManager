
import { useState, useEffect } from 'react'
import './Product.css'
import Bin from '../assets/Product/recycle-bin.png'
import Write from '../assets/Product/write.png'

function Product() {
  const [search, setSearch] = useState('')
  const [getData, setGetdata] = useState([])
  const [editOpen, setEditOpen] = useState(false)
  const [errors, setErrors] = useState({})
  const [editData, setEditData] = useState({
    id: '',
    Name: '',
    Remaining: '',
    Price: ''
  })

  useEffect(() => {
    fetch("http://localhost:80/Gateway/Product")
      .then((res) => res.json())
      .then((data) => setGetdata(data))
  }, [])

  // ลบสินค้า
  function deletefood(id) {
    fetch(`http://localhost:80/Creerhub/Product/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        alert("Delete success")
        setGetdata(getData.filter((item) => item.id !== id))
      })
      .catch((err) => console.log(err))
  }

  // เปิดหน้าแก้ไข
  function editProduct(item) {
    setEditData({
      id: item.id,
      Name: item.Name,
      Remaining: item.Remaining,
      Price: item.Price
    })
    setErrors({})
    setEditOpen(true)
  }

  // ตรวจสอบข้อมูล
  function validateProduct() {
    const newErrors = {}

    if (!editData.Name.trim()) {
      newErrors.Name = "กรุณากรอกชื่อสินค้า"
    } else if (!/^[ก-๙a-zA-Z0-9\s]+$/.test(editData.Name)) {
      newErrors.Name = "ห้ามใช้อักษรพิเศษ"
    }

    if (editData.Remaining === '') {
      newErrors.Remaining = "กรุณากรอกจำนวนสินค้า"
    } else if (!/^\d+$/.test(String(editData.Remaining))) {
      newErrors.Remaining = "กรุณากรอกเฉพาะตัวเลขจำนวนเต็ม"
    }

    if (editData.Price === '') {
      newErrors.Price = "กรุณากรอกราคา"
    } else if (!/^\d+(\.\d+)?$/.test(String(editData.Price))) {
      newErrors.Price = "กรุณากรอกราคาเป็นตัวเลขเท่านั้น"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // แก้ไขสินค้า
  function updateProduct() {
    if (!validateProduct()) return

    fetch(`http://localhost:80/Gateway/UpdateProduct/${editData.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Name: editData.Name.trim(),
        Remaining: Number(editData.Remaining),
        Price: Number(editData.Price)
      })
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        alert("Update success")
        setEditOpen(false)
        setGetdata(getData.map((item) => item.id === editData.id ? {
          ...item,
          ...editData,
          Name: editData.Name.trim(),
          Remaining: Number(editData.Remaining),
          Price: Number(editData.Price)
        } : item))
      })
      .catch((err) => console.log(err))
  }

  // ค้นหา
  const filterdata = getData.filter((item) =>
    item.Name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <main
        className="MainHomeProduct bg-white w-full relative"
        style={{ minHeight: `${Math.max(112, 120 + filterdata.length * 64)}px` }}
      >
        <div className="w-full h-[112px] left-0 top-0 absolute">
          <p className="text-[18px] left-8 top-5 absolute font-bold">สินค้าทั้งหมด (All Product)</p>
          {/* Search */}
          <input type="text" placeholder="Search Product" value={search} onChange={(e) => setSearch(e.target.value)} className="Search-bar absolute text-center top-[1.2rem] left-[95rem] transform -translate-x-1/2 w-[20%] h-[1.7rem] bg-[#FFFFFF] border-[#767676] border-1 rounded-[10px]"/>
          <table className="w-full text-left text-sm relative top-16">
            <thead>
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">รหัสสินค้า</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">ชื่อสินค้า</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">คงเหลือ</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">ราคา</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500">จัดการ</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Data */}
        {filterdata.map((item, index) => (
          <div key={item.id} className="ProductData w-full h-[4rem] absolute left-0 top-30 border-1 border-[#e2e2e2] bg-white" style={{ top: `${120 + (index * 64)}px` }}>
            <table className="w-full table-fixed absolute top-5 left-[-4rem]">
              <thead>
                <tr>
                  <th className="Anb left-0 absolute w-[15%] text-[15px] text-sm font-medium">{item.id}</th>
                  <th className="Bnb left-[21.5rem] absolute w-[20%] text-[15px] font-medium">{item.Name}</th>
                  <th className={`Dnb left-[48.5rem] absolute w-[15%] text-[15px] font-medium ${item.Remaining <= 10 ? "text-red-500" : ""}`}>{item.Remaining} ชิ้น</th>
                  <th className="Enb left-[70.2rem] absolute w-[10%] text-[15px] font-medium">฿ {item.Price}</th>
                  {/* Delete */}
                  <button className="bg-[#ffffff] w-[42px] h-[42px] border-1 border-[#cccccc] rounded-[10px] absolute left-[108rem] top-[-10px] flex items-center justify-center" onClick={() => deletefood(item.id)}>
                    <img src={Bin} alt="delete" className="w-[25px] h-[25px]" />
                  </button>
                  {/* Edit */}
                  <button className="bg-[#ffffff] w-[42px] h-[42px] border-1 border-[#cccccc] rounded-[10px] absolute left-[104rem] top-[-10px] flex items-center justify-center" onClick={() => editProduct(item)}>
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
            <div className="bg-white w-[500px] h-[370px] rounded-[20px] shadow-xl p-8">
              <h2 className="text-[24px] font-bold mb-6">แก้ไขข้อมูลสินค้า</h2>

              {/* Name */}
              <div className="mb-4">
                <label className="block mb-2">ชื่อสินค้า</label>
                <input type="text" value={editData.Name} onChange={(e) => setEditData({ ...editData, Name: e.target.value })} className={`w-full h-[40px] border rounded-[10px] px-3 ${errors.Name ? 'border-red-500' : 'border-[#cccccc]'}`}/>
                {errors.Name && <p className="text-red-500 text-sm mt-1">{errors.Name}</p>}
              </div>

              {/* Remaining */}
              <div className="mb-4">
                <label>จำนวนสินค้า</label>
                <input type="text" value={editData.Remaining} onChange={(e) => setEditData({ ...editData, Remaining: e.target.value })} className={`w-[12.2rem] h-[40px] border rounded-[10px] px-3 relative top-[2.5rem] left-[-5rem] ${errors.Remaining ? 'border-red-500' : 'border-[#cccccc]'}`}/>
                {errors.Remaining && <p className="text-red-500 text-sm mt-1">{errors.Remaining}</p>}
              </div>

              {/* Price */}
              <div className="mb-6">
                <label className="relative top-[-3.5rem] left-[15rem]">ราคา</label>
                <input type="text" value={editData.Price} onChange={(e) => setEditData({ ...editData, Price: e.target.value })} className={`w-[12.2rem] h-[40px] border rounded-[10px] px-3 relative top-[-1rem] left-[13rem] ${errors.Price ? 'border-red-500' : 'border-[#cccccc]'}`}/>
                {errors.Price && <p className="text-red-500 text-sm mt-1">{errors.Price}</p>}
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3">
                <button onClick={() => setEditOpen(false)} className="w-[100px] h-[40px] border border-[#cccccc] rounded-[10px]">ยกเลิก</button>
                <button onClick={updateProduct} className="w-[100px] h-[40px] bg-black text-white rounded-[10px]">แก้ไข</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}

export default Product
