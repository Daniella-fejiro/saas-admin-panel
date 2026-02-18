
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"
import { useState } from "react"


export default function MainLayout ( ){
    const [isOpen, setIsOpen] = useState(true)

    return(
        <div className="mainlayout">
            <Sidebar isOpen={isOpen} />
             <div className="secondcol">
                <div className="top">
                    <Topbar togglesidebar={() => setIsOpen(!isOpen)} />
                </div>
                <div className="content">
                    <Outlet />
                </div>
            </div>
            
        </div>
    )


}