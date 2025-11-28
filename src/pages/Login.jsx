import React from 'react'
import { Link } from 'react-router-dom'
import "./register.css"

const Login = () => {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://example.com/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            console.log('Success:', data);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    return (
        <div className='container'>
            <h1 className='header'>Welcome Back</h1>
            <form className='form-input' onSubmit={handleSubmit}>
                <input 
                    className='input' 
                    type="email" 
                    placeholder='Email' 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input 
                    className='input' 
                    type="password" 
                    placeholder='Password' 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="btn" type='submit'>Login</button>
            </form>
            <p style={{textAlign: 'center', marginTop: '20px', color: 'white'}}>
                Don't have an account? <Link to="/register" style={{color: '#4CAF50'}}>Register</Link>
            </p>
        </div>
    )
}

export default Login