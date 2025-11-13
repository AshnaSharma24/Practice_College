import React, { useState } from 'react';

const EventRegister = () => {
    const [formData, setFormData] = useState({
        eventId: '',
        name: '',
        email: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch('http://localhost:5000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setMessage('Registration successful!');
                setFormData({ eventId: '', name: '', email: '' });
            } else {
                setMessage('Registration failed.');
            }
        } catch (err) {
            setMessage('Error connecting to server.');
        }
    };

    return (
        <div>
            <h2>Event Registration</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="eventId"
                    placeholder="Event ID"
                    value={formData.eventId}
                    onChange={handleChange}
                    required
                />
                
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Register</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default EventRegister;