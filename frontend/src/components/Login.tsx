import axios from 'axios';
import { useState } from 'react';
const API =axios.create({
    baseURL: 'http://127.0.0.1:8000'
});
function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e:any) => {
        e.preventDefault();
        try {
            const response = await API.post('/api/login/', {username, password});
            console.log("Logged in!", response.data);
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input type="text" onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
            <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <button type="submit">Login</button>
        </form>
    );
}
export default Login;