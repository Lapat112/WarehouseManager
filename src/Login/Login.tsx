import { useState,useEffect } from "react";
import { Link,useNavigate } from "react-router-dom";



import "./Login.css"

function Login() {
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:7000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", //เพิ่ม
        body: JSON.stringify({
          Email: Email,
          Password: password,
        }),
      });

     

      if (!response.ok) {
        return;
      }

      const checkToken = await fetch("http://localhost:7000/api/profile",
      {
        method: "GET",
        credentials: "include",
      }
    );

    if (!checkToken.ok) {
      return;
    }

    const userData = await checkToken.json();
    console.log("User:", userData);

      localStorage.setItem(
        "firstName",
        userData.user.firstName
      );


      navigate('/Dashbord')

  
    } catch (error) {
      console.error("Login Error:", error);
      alert("ไม่สามารถเชื่อมต่อ Server ได้");
    }
  };








  return (
    <main>
      <div className="w-[400px] p-10 absolute left-[50rem] top-70 bg-white rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6"> Login </h2>

        <input type="text" placeholder="Email" className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
        value={Email} onChange={(e)=> setEmail(e.target.value)}/>

        <input type="password" placeholder="Password" className="w-full px-4 py-3 mb-6 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        value={password} onChange={(e)=>setPassword(e.target.value)} />

        <button className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600" onClick={handleLogin}> Login </button>
        
      </div>
    
      
    </main>
  );
}

export default Login;