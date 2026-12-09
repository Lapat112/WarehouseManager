
import { useState } from 'react'

function AddProduct() {
  const [Name, setName] = useState("");
  const [Remaining, setRemaining] = useState("");
  const [Price, setPrice] = useState("");
  const [error, setError] = useState("");

  function AddProductAll() {
    if (!Name.trim() || !Remaining || !Price) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    fetch("http://localhost/Gateway/AddProduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Name, Remaining, Price })
    })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) {
          const message = res.status === 500 || res.status === 409
            ? "Duplicate name"
            : data.detail || data.message || "Request Failed";
          setError(message);
          return;
        }
        console.log(data);
        alert("Add successful");
      })
      .catch(error => {
        setError(`Network Error: ${error.message}`);
      });
  }

  const input = (empty: boolean) => `w-full rounded-xl border bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:ring-2 ${error && empty ? "border-red-500 focus:ring-red-200" : "border-gray-200 focus:border-[#00bcf5] focus:ring-[#00bcf5]/30"}`;
  const label = "mb-2 block text-sm font-medium text-gray-700";
  const req = <span className="text-red-500"> *</span>;

  return (
    <main className="absolute top-32 left-[54%] -translate-x-1/2 w-[60rem] max-w-full overflow-hidden rounded-[30px] bg-white shadow-xl">
      <header className="border-b border-gray-100 px-12 pt-10 pb-6">
        <h1 className="text-2xl font-bold text-gray-800">Product Information</h1>
      </header>

      <section className="flex flex-col gap-6 px-12 py-8">
        <div>
          <label className={label}>Product Name{req}</label>
          <input type="text" value={Name} onChange={(e) => setName(e.target.value)} placeholder="Drinking water 600 ml" className={input(!Name.trim())} />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className={label}>Price{req}</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">฿</span>
              <input type="number" min="0" value={Price} onChange={(e) => setPrice(e.target.value)} placeholder="0" className={`${input(!Price)} pl-9`} />
            </div>
          </div>
          <div>
            <label className={label}>Quantity{req}</label>
            <input type="number" min="0" value={Remaining} onChange={(e) => setRemaining(e.target.value)} placeholder="0" className={input(!Remaining)} />
          </div>
        </div>

        {error && <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</div>}
      </section>

      <footer className="flex justify-end border-t border-gray-100 bg-gray-50 px-12 py-5">
        <button onClick={AddProductAll} className="w-48 rounded-xl bg-[#00bcf5] py-3 font-semibold text-white shadow transition hover:bg-[#00a5da] active:scale-[0.98]">
          Add Product
        </button>
      </footer>
    </main>
  )
}

export default AddProduct
