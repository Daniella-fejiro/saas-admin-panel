import { useEffect, useState } from "react"
import { FaBars } from "react-icons/fa"

export default function Topbar ({togglesidebar}){

    
    return(
        <div className="topbar">
            <button className="menu-btn" onClick={togglesidebar}><FaBars /></button>
            <h3>Welcome to Dashboard</h3>
        </div>
    )
}