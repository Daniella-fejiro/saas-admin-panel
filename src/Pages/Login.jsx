import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("")
    const navigate = useNavigate()

    const handlesubmit = (e) => {
        e.preventDefault()
        const user = {
            Username: username,
            Password: password,
            Role: role,
            token: "fake-token"
        }
        
        const existingUsers = JSON.parse(localStorage.getItem("Users")) || [];
        existingUsers.push(user);
        localStorage.setItem("Users", JSON.stringify(existingUsers));

        navigate("/dashboard")
    }
 

    return(
        <div className="loginpage">
            <h2>Login</h2>
            <form action="" onSubmit={handlesubmit}>
                <label>Username</label>
                    <input type="text"  placeholder="Username" value={username} required onChange={e => setUsername(e.target.value)} />
                <label>Password</label> 
                    <input type="password"  placeholder="Password" value={password} required onChange={e => setPassword(e.target.value)} />
                <label>Role
                    <select  required onChange={e => setRole(e.target.value)} value={role}> 
                        <option value=""></option>
                        <option value="Admin">Admin</option>
                        <option value="Member">Member</option>
                    </select>
                </label>
                <button type="submit">Log In</button>
            </form>
        </div>
    )
}