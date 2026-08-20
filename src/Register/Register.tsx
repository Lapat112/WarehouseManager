import { useState } from "react";
import "./Register.css";

function Register() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

   

 
  function addUserRegister(){
 fetch("http://localhost:7000/API/UserRegister", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    firstName: firstName,
    lastName : lastName,
    Email    : email
  })
})
.then(res => res.json())
.then(data => {console.log(data); alert("Add sucessfull")})




}




  return (
    <main>
      <div className="w-[400px] p-10 absolute left-[50rem] top-70 bg-white rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        {/* First Name + Last Name */}
        <div className="flex gap-3 mb-4">

          <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>

          <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />

        </div>

        {/* Email */}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>

        {/* Password */}
      

        <button className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"onClick={addUserRegister}> Register </button>

      </div>
    </main>
  );
}

export default Register;