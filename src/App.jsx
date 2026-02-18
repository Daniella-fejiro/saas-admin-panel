import Login from "./Pages/Login"
import {Routes, Route, Navigate} from "react-router-dom"
import Dashboard from "./Pages/Dashboard"
import Projects from "./Pages/Projects"
import MainLayout from "./Layouts/MainLayout"

function App() {
    return(
        <div className="app">
            <Routes>

                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element = {<Login/>}></Route>
                <Route element = {<MainLayout />}>
                    <Route path= "/dashboard" element ={<Dashboard/>}/> 
                    <Route path="/projects" element = {<Projects />}/>
                </Route>

            </Routes>
        </div>
    )
}

export default App
