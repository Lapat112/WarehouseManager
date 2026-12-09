import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./DashbordCss.css";
import Nav from "../NAVBAR/Nav";

function Dashbord() {
  const [getData, setGetdata] = useState({});
  const [profit, setProfit] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [search, setSearch] = useState("");
  const [salesSearch, setSalesSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:80/Gateway/Dashbord/totalprice")
      .then((res) => res.json())
      .then((data) => setGetdata(data));
  }, []);

  {/*Profit */}
  useEffect(() => {
    fetch("http://localhost:80/Gateway/Dashbord/Profit")
      .then((res) => res.json())
      .then((data) => setProfit(data));
  }, []);

  {/* Low Stock */}
  useEffect(() => {
    fetch("http://localhost:80/Gateway/Product")
      .then((res) => res.json())
      .then((data) => {
        setLowStock(data.filter((item) => Number(item.Remaining) <= 10));
      });
  }, []);

  const filteredStock = lowStock.filter((item) =>
    item.Name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredProfit = profit.filter((item) => {
    const id = String(item.id ?? item.Id ?? "");
    const name = String(item.Name ?? "");
    const quantity = String(item.QuantitySold ?? item.quantitysold ?? "");
    const profitValue = String(item.Profit ?? item.calculatedProfit ?? "");
    const day = String(item.Day ?? item.day ?? "");
    const keyword = salesSearch.toLowerCase();

    return (
      id.toLowerCase().includes(keyword) ||
      name.toLowerCase().includes(keyword) ||
      quantity.toLowerCase().includes(keyword) ||
      profitValue.toLowerCase().includes(keyword) ||
      day.toLowerCase().includes(keyword)
    );
  });

  return (
    <main>
      <div className="w-[91%] h-[8rem] absolute left-40 bg-white rounded-2xl shadow-sm">
        <div className="w-[15rem] h-[5rem] left-8 top-2 absolute">
          <p className="absolute top-5 text-sm text-slate-500 mb-1">มูลค่าสินค้าคงคลังทั้งหมด (Total Value)</p>
          <div className="flex items-center gap-2">
            <p className="absolute top-10 text-[35px] font-bold text-slate-900">$ {getData.totalPrice}</p>
          </div>
        </div>
      </div>

      <div className="w-[91%] absolute top-[10rem] left-40 flex flex-col gap-8">
        {/* จำนวนสินค้าทั้งหมด */}
        <div className="w-full h-[8rem] relative bg-white rounded-2xl shadow-sm">
          <div className="w-[15rem] h-[5rem] left-8 top-2 absolute">
            <p className="absolute top-5 text-sm text-slate-500 mb-1">จำนวนสินค้าทั้งหมด (Total Products)</p>
            <div className="flex items-center gap-2">
              <p className="absolute top-10 text-[35px] font-bold text-slate-900">{getData.totalRemaining}</p>
            </div>
          </div>
        </div>

        {/* สินค้าใกล้หมด */}
        <div className="w-full bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-slate-700">⚠️ สินค้าใกล้หมด (Low Stock Alert)</p>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">{lowStock.length} รายการ</span>
          </div>
          <div className="mb-4">
            <input type="text" placeholder="ค้นหาชื่อสินค้า..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-[40px] border border-slate-200 rounded-lg px-3 text-sm outline-none focus:border-indigo-400" />
          </div>
          <div className="max-h-[250px] overflow-y-auto pr-2 space-y-3">
            {filteredStock.length > 0 ? (
              filteredStock.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-sm text-slate-700">{item.Name}</span>
                  <span className="text-sm font-semibold text-red-500">เหลือ {item.Remaining} ชิ้น</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 text-center py-4">ไม่พบสินค้า</p>
            )}
          </div>
        </div>

        {/* ประวัติการขาย */}
        <div className="w-full bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-base font-semibold text-slate-800">ประวัติการขาย (Sales History)</p>
              <p className="text-sm text-slate-400 mt-1">รายการบันทึกการขายสินค้า</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl">📊</div>
          </div>

          {/* ค้นหาประวัติการขาย */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="ค้นหา ID, ชื่อสินค้า, จำนวนสินค้า, กำไร หรือวันที่..."
              value={salesSearch}
              onChange={(e) => setSalesSearch(e.target.value)}
              className="w-full h-[40px] border border-slate-200 rounded-lg px-3 text-sm outline-none focus:border-indigo-400"
            />
          </div>

          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <div className="grid grid-cols-5 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-500">
              <span>ID</span>
              <span>Product Name</span>
              <span>QuantitySold</span>
              <span className="text-center">Profit</span>
              <span className="text-right">Day</span>
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              {filteredProfit.length > 0 ? (
                filteredProfit.map((item, index) => (
                  <div key={item.id ?? item.Id ?? index} className="grid grid-cols-5 items-center px-5 py-4 border-t border-slate-100 text-sm">
                    <span className="text-slate-600">{item.id ?? item.Id ?? index + 1}</span>
                    <span className="text-slate-700">{item.Name}</span>
                    <span className="text-slate-700">{item.QuantitySold ?? item.quantitysold}</span>
                    <span className="text-center font-semibold text-emerald-600">{item.Profit ?? item.calculatedProfit}</span>
                    <span className="text-right text-slate-500">{item.Day ?? item.day}</span>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-2xl mb-3">📋</div>
                  <p className="text-sm font-medium text-slate-500">
                    {profit.length === 0 ? "ยังไม่มีข้อมูลประวัติการขาย" : "ไม่พบข้อมูลที่ค้นหา"}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {profit.length === 0 ? "ข้อมูลจะแสดงที่นี่เมื่อมีการบันทึกการขาย" : "ลองค้นหาด้วยคำอื่น"}
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-between items-center mt-4 text-xs text-slate-400">
            <span>Sales Records</span>
            <span>แสดง {filteredProfit.length} จากทั้งหมด {profit.length} รายการ</span>
          </div>
        </div>
      </div>
    </main>
  );
}
export default Dashbord;