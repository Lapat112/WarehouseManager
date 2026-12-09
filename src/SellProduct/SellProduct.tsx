
import { useState, useEffect } from 'react'
import './SellProduct.css'
import shopping from '../assets/Product/shopping.png'

function Product() {
  const [search, setSearch] = useState('')
  const [getData, setGetdata] = useState([])
  const [editOpen, setEditOpen] = useState(false)
  const [editData, setEditData] = useState({ id: '', Name: '', Remaining: '', Price: '' })
  const [quantitysold, setQuantitysold] = useState('')
  const calculatedProfit = Number(quantitysold) * Number(editData.Price)
  const [day, setDay] = useState('')
  const [errors, setErrors] = useState({ quantitysold: '' })
  const remainingAfterSale = Number(editData.Remaining) - Number(quantitysold || 0)

  // โหลดข้อมูลสินค้า
  function loadProduct() {
    fetch("http://localhost:80/Gateway/Product")
      .then(res => {
        if (!res.ok) throw new Error("โหลดข้อมูลสินค้าไม่สำเร็จ")
        return res.json()
      })
      .then(data => setGetdata(data))
      .catch(error => console.error(error))
  }

  useEffect(() => {
    loadProduct()
  }, [])

  // เปิดหน้าบันทึกการขาย
  function editProduct(item) {
    setEditData({ id: item.id, Name: item.Name, Remaining: item.Remaining, Price: item.Price })
    setQuantitysold('')
    setDay('')
    setErrors({ quantitysold: '' })
    setEditOpen(true)
  }

  // บันทึกการขาย
  function SalesRecord() {
    const newErrors = { quantitysold: '' }

    if (!quantitysold.trim()) newErrors.quantitysold = 'กรุณากรอกจำนวนสินค้าที่ขาย'
    else if (!/^\d+$/.test(quantitysold)) newErrors.quantitysold = 'กรุณากรอกตัวเลขเท่านั้น'
    else if (Number(quantitysold) <= 0) newErrors.quantitysold = 'จำนวนสินค้าต้องมากกว่า 0'
    else if (Number(quantitysold) > Number(editData.Remaining)) newErrors.quantitysold = 'จำนวนสินค้ามากกว่าสินค้าคงเหลือ'

    setErrors(newErrors)

    if (Object.values(newErrors).some(error => error !== '')) return
    if (!Number.isFinite(remainingAfterSale) || remainingAfterSale < 0) return

    fetch("http://localhost:80/Gateway/SellProduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Name: editData.Name,
        quantitysold: Number(quantitysold),
        calculatedProfit: calculatedProfit,
        day: day
      })
    })
      .then(res => {
        if (!res.ok) throw new Error("บันทึกไม่สำเร็จ")
        return res.json()
      })
      .then(data => {
        console.log(data)
        alert("บันทึกการขายสำเร็จ")
        loadProduct()
        setQuantitysold('')
        setDay('')
        setErrors({ quantitysold: '' })
        setEditOpen(false)
      })
      .catch(error => {
        console.error(error)
        alert("เกิดข้อผิดพลาดในการบันทึก")
      })
  }

  // ค้นหาสินค้า
  const filterdata = getData.filter(item =>
    item.Name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <main
        className="MainHomeProduct bg-white w-full relative"
        style={{ minHeight: `${Math.max(112, 120 + filterdata.length * 64)}px` }}
      >
        {/* ส่วนหัวและค้นหา */}
        <div className="w-full h-[112px] left-0 top-0 absolute">
          <p className="text-[18px] left-8 top-5 absolute font-bold">ขายสินค้าทั้งหมด (Sell All Product)</p>
          <input type="text" placeholder="Search Product" value={search} onChange={e => setSearch(e.target.value)} className="Search-bar absolute text-center top-[1.2rem] left-[95rem] transform -translate-x-1/2 w-[20%] h-[1.7rem] bg-[#FFFFFF] border-[#767676] border-1 rounded-[10px]"/>
          <table className="w-full text-left text-sm relative top-16">
            <thead>
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">รหัสสินค้า</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">ชื่อสินค้า</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">คงเหลือ</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500">ราคา(ต่อชิ้น)</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500">จัดการ</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* แสดงรายการสินค้า */}
        {filterdata.map((item, index) => (
          <div key={item.id} className="ProductData w-full h-[4rem] absolute left-0 border-1 border-[#e2e2e2] bg-white" style={{ top: `${120 + (index * 64)}px` }}>
            <table className="w-full table-fixed absolute top-5 left-[-4rem]">
              <thead>
                <tr>
                  <th className="Anb left-0 absolute w-[15%] text-[15px] text-sm font-medium">{item.id}</th>
                  <th className="Bnb left-[21.5rem] absolute w-[20%] text-[15px] font-medium">{item.Name}</th>
                  <th className={`Dnb left-[48.5rem] absolute w-[15%] text-[15px] font-medium ${item.Remaining <= 10 ? "text-red-500" : ""}`}>{item.Remaining} ชิ้น</th>
                  <th className="Enb left-[70.2rem] absolute w-[10%] text-[15px] font-medium">฿ {item.Price}</th>
                  <th>
                    <button className="bg-[#ffffff] w-[42px] h-[42px] border-1 border-[#cccccc] rounded-[10px] absolute left-[108rem] top-[-10px] flex items-center justify-center" onClick={() => editProduct(item)}>
                      <img src={shopping} alt="edit" className="w-[25px] h-[25px]"/>
                    </button>
                  </th>
                </tr>
              </thead>
            </table>
          </div>
        ))}

        {/* Modal บันทึกการขาย */}
        {editOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="relative bg-white w-[625px] h-[420px] rounded-[20px] shadow-xl p-8">
              <h2 className="text-[24px] font-bold mb-6">บันทึกการขายสินค้า</h2>

              {/* ข้อมูลสินค้า */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-2">ชื่อสินค้า</label>
                  <div className="w-full h-[40px] px-2 flex items-center">{editData.Name}</div>
                </div>
                <div>
                  <label className="block mb-2">ราคา(ต่อชิ้น)</label>
                  <div className="w-full h-[40px] px-2 flex items-center">{editData.Price}</div>
                </div>
                <div>
                  <label className="block mb-2">คงเหลือ</label>
                  <div className="w-full h-[40px] px-2 flex items-center text-emerald-600">
                    {remainingAfterSale >= 0 ? remainingAfterSale : editData.Remaining}
                  </div>
                </div>
              </div>

              {/* ข้อมูลการขาย */}
              <div className="grid grid-cols-3 gap-3 mt-7">
                <div className="relative">
                  <label className="block mb-2">จำนวนสินค้าที่ขาย</label>
                  <input type="text" inputMode="numeric" className={`w-full h-[40px] border rounded-[10px] px-2 ${errors.quantitysold ? 'border-red-500' : 'border-[#cccccc]'}`} value={quantitysold} onChange={e => {
                    const value = e.target.value
                    if (/^\d*$/.test(value)) {
                      setQuantitysold(value)
                      if (value && Number(value) > Number(editData.Remaining)) {
                        setErrors(prev => ({ ...prev, quantitysold: 'จำนวนสินค้ามากกว่าสินค้าคงเหลือ' }))
                      } else {
                        setErrors(prev => ({ ...prev, quantitysold: '' }))
                      }
                    }
                  }}/>
                  <p className="absolute top-[68px] left-0 text-red-500 text-xs w-full">{errors.quantitysold || ' '}</p>
                </div>

                <div>
                  <label className="block mb-2">กำไร</label>
                  <div className="w-full h-[40px] px-2 flex items-center">{calculatedProfit.toLocaleString('en-US')}</div>
                </div>

                <div className="relative">
                  <label className="block mb-2">วัน/เดือน/ปี</label>
                  <input type="text" placeholder="DD/MM/YYYY" className="w-full h-[40px] border border-[#cccccc] rounded-[10px] px-2" value={day} onChange={e => setDay(e.target.value)}/>
                </div>
              </div>

              {/* ปุ่ม */}
              <div className="absolute bottom-8 right-8 flex justify-end gap-3">
                <button onClick={() => setEditOpen(false)} className="w-[100px] h-[40px] border border-[#cccccc] rounded-[10px]">ยกเลิก</button>
                <button onClick={SalesRecord} disabled={!quantitysold || Number(quantitysold) <= 0 || Number(quantitysold) > Number(editData.Remaining)} className="w-[100px] h-[40px] bg-black text-white rounded-[10px] disabled:opacity-50">บันทึก</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}

export default Product
