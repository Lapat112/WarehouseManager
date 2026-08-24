import { useState,useEffect } from "react";
import { Link } from "react-router-dom";



import "./DashbordCss.css";
import Nav from "../NAVBAR/Nav";

function Dashbord() {
  // กล่องเวลากด
  const [showModal, setShowModal] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");


  const [getdata,setGetdata] =useState([])
  // error เมื่อไม่ได้กรอกชื่อ
  const [nameError, setNameError] = useState(false);


 useEffect(() => {
    fetch("http://localhost:8000/API/testolo")
    .then(res => res.json())
    .then(data => {setGetdata(data)})
 },[]);



  const handleCreate = async () => {
    // ตรวจสอบชื่อก่อน
    if (projectName.trim() === "") {
      setNameError(true);return;
    }
    setNameError(false);

    try {
      const response = await fetch("http://localhost:8000/API/additem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Name: projectName,
          Details: projectDescription,
        }),
      });

      const data = await response.json();

      console.log(data);
      
      setShowModal(false);
      setProjectName("");
      setProjectDescription("");

    } catch (error) {
      console.error("เพิ่มข้อมูลไม่สำเร็จ", error);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setProjectName("");
    setProjectDescription("");
    setNameError(false);
  };

  return (
    <main>
      
      <text className=" flex pl-40 font-bold text-[20px] "> Sales Department Project</text>
    
      <div className="datain flex flex-wrap gap-4 mt-10 ml-40">
        {getdata.map((item, index) => (


          <Link to={"/Insidedata"}>
          <button className="Butlink">
          <div key={index} className="w-[300px] min-h-[150px] bg-white border rounded-xl shadow-md p-5" >
            <h3 className="text-xl font-bold mb-2"> {item.Name} </h3>

            <p className="text-gray-600 relative left-[10px]"> {item.Details} </p>
          </div>
          </button>
          </Link>
        ))}
      </div>





      {/* ปุ่ม + */}
      <button className=  "absolute top-[55px] left-[26rem] rounded-[10px]  w-[40px] h-[40px] bg-[aquamarine] cursor-pointer"onClick={() => setShowModal(true)}> + </button>
         
   

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[500px] min-h-[300px] rounded-xl shadow-2xl p-6 relative">

            {/* ชื่อโปรเจ็ค */}
            <div className="mb-4">
              <label className="block mb-2 font-medium"> ชื่อโปรเจ็ค</label>

              <input type="text" value={projectName} onChange={(e) => { setProjectName(e.target.value); setNameError(false); }}
                className={`w-full border rounded-lg px-3 py-2 ${ nameError  ? "border-red-500" : "border-gray-300"}`} />

              {nameError && (<p className="text-red-500 text-sm mt-1"> กรุณาใส่ชื่อโปรเจ็ค</p> )}
            </div>

            {/* รายละเอียดโปรเจ็ค */}
            <div className="mb-6">
              <label className="block mb-2 font-medium"> รายละเอียดโปรเจ็ค </label>

              <textarea value={projectDescription} onChange={(e) => setProjectDescription(e.target.value) }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 h-32 resize-none" />
            </div>

            {/* ปุ่ม */}
            <div className="flex justify-end gap-3">
              <button className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100" onClick={handleCancel}> Cancel </button>

              <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700" onClick={handleCreate}>Creat </button>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}

export default Dashbord;