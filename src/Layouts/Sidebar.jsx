import { NavLink } from "react-router-dom"
import {FaHome, FaUsers, FaProjectDiagram, FaPalette, FaCog} from "react-icons/fa"


export default function Sidebar({isOpen}){

    return(
        <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
            <NavLink to="/dashboard" className="nav-item"><FaHome className="icon"/> Dashboard</NavLink>
            <NavLink to="/projects" className="nav-item"><FaProjectDiagram className="icon"/> Projects</NavLink>
            <NavLink to="/teams" className="nav-item"><FaPalette className="icon"/> Teams</NavLink>
            <NavLink to="/users" className="nav-item"><FaUsers className="icon"/> Users</NavLink>
            <NavLink to="/settings" className="nav-item"><FaCog className="icon"/> Settings</NavLink>
        </div>
    )

}