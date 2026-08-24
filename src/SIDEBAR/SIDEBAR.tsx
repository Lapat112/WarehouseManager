import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./SIDEBAR.css";

import dataAnalysisIcon from "../assets/SIDEBAR/Dashbord.png";
import product from "../assets/SIDEBAR/Product.png";
import LoginIcon from "../assets/SIDEBAR/Login.png";
import RegisterIcon from "../assets/SIDEBAR/register.png";

function Sidebar() {
  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);

  const userfirstName = localStorage.getItem("firstName");

  const userMenuRef = useRef<HTMLDivElement>(null);

  // =========================
  // กดนอกโซน User → ปิด Logout
  // =========================

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if ( userMenuRef.current && !userMenuRef.current.contains(event.target as Node))
      {
        setShowLogout(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // =========================
  // Logout
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("firstName");

    navigate("/");

    window.location.reload();
  };

  return (
    <>
      <main className="MainSidebar">
        <h1>StockFlow</h1>

        <section>

          <Link to={"Dashbord"}>
            <button className="Dashbord">
              Dashbord

              <div className="DashbordPIGER">
                <img src={dataAnalysisIcon} alt="" width={18} height={18}/>
              </div>
            </button>
          </Link>


          <button className="Product">
            Product

            <div className="ProductPIGER">
              <img src={product} alt="" width={18} height={18} />
            </div>
          </button>


          {!userfirstName ? (
            <>
              <Link to={"Login"}>
                <button className="Login"> Login
                 <div className="ProductPIGER">
                    <img src={LoginIcon} alt="" width={18} height={18} />
                  </div>
                </button>
              </Link>


              <Link to={"Register"}>
                <button className="Register"> Register
                  <div className="ProductPIGER">
                    <img src={RegisterIcon} alt="" width={18} height={18} />
                  </div>
                </button>
              </Link>
            </>
          ) : (

       
            // User + Logout
    

            <div ref={userMenuRef} className="relative" >

              <button className="Login" onClick={() => setShowLogout(!showLogout)}>{userfirstName}</button>


              {showLogout && (
                <div className="blockout absolute left-4 top-[53rem] w-[120px] bg-white rounded-lg shadow-lg border border-gray-200 p-2 z-50">

                  <button className="w-full text-left px-3 py-2 rounded-md hover:bg-[#373750] cursor-pointer" onClick={handleLogout} > Logout </button>

                </div>
              )}

            </div>
          )}

        </section>
      </main>
    </>
  );
}

export default Sidebar;