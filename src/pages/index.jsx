import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import "./register.css"

const Register = () => {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://example.com/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, email, password }),
            });
            const data = await response.json();
            console.log('Success:', data);
            navigate('/login');
        } catch (error) {
            console.error('Error:', error);
        }
    }

    return (
        <div className='container'>
            <h1 className='header'>Create Account</h1>
            <form className='form-input' onSubmit={handleSubmit}>
                <input 
                    className='input' 
                    type="text" 
                    placeholder='Username' 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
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
                <button className="btn" type='submit'>Register</button>
            </form>
            <p style={{textAlign: 'center', marginTop: '20px', color: 'white'}}>
                Already have an account? <Link to="/login" style={{color: '#4CAF50'}}>Login</Link>
            </p>
        </div>
    )
}

export default Register