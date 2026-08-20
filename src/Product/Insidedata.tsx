import { useState, useEffect } from 'react'
import './Insidedata.css'

function Insidedata() {

  const [showModal, setShowModal] = useState(false)
  const [getdata, setGetdata] = useState("")

  useEffect(() => {
    fetch("http://localhost:8000/API/insidesales/:projectId")
      .then(res => res.json())
      .then(data => {
        setGetdata(data)
      })
  }, [])




  const handleCancel = () => {
    setShowModal(false)
  }

  return (
    <>
      <main className="MainHomeProduct">

        <div className="flex items-center justify-between gap-6">

          {/* Left Side */}
          <div className="min-w-0">

            <p className="mb-1 text-sm text-slate-400">
              มูลค่าดีลโดยประมาณ (EST. VALUE)
            </p>

            <div className="flex items-center gap-4">

              <div className="flex items-start">
                <span className="text-[58px] font-semibold leading-none tracking-[-2px]">
                  ฿{getdata[0]?.Value}
                </span>
              </div>

              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                THB
              </span>

            </div>

          </div>

          {/* Button */}
          <div className="flex shrink-0 items-center gap-3">

            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="flex h-11 items-center gap-2 rounded-full bg-cyan-400 px-6 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] active:scale-[0.98]"
            >
              เปิดโปรเจคจากงาน (Convert to Project)
            </button>

          </div>

        </div>

      </main>


      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center bg-black/50">

          {/* กล่อง Modal */}
          <div className="w-[500px] min-h-[200px] rounded-xl bg-white p-6 shadow-2xl">

            {/* หัวข้อ */}
            <div className="mb-6">

              <label className="mb-2 block font-medium text-gray-800">
                มูลค่าดีลโดยประมาณ
              </label>

              <input
                type="number"
                placeholder="กรอกมูลค่าดีล"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

            </div>

            {/* ปุ่ม */}
            <div className="flex justify-end gap-3">

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="button"
                className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
              >
                Create
              </button>

            </div>

          </div>

        </div>
      )}

    </>
  )
}

export default Insidedata