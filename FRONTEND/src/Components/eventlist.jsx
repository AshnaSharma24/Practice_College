// import React, { useEffect, useState } from 'react';

// const EventList = () => {
//     const [events, setEvents] = useState([]);
//     const [formData, setFormData] = useState({ name: '', date: '' });

//     const fetchEvents = () => {
//         fetch('http://localhost:5000/events')
//             .then(res => res.json())
//             .then(data => setEvents(data))
//             .catch(err => console.error('Error fetching events:', err));
//     };

//     useEffect(() => {
//         fetchEvents();
//     }, []);

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

   

//     const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//         await fetch('http://localhost:5000/events', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(formData),
//         });
//         setFormData({ name: '', date: '' });
//         fetchEvents();
//     } catch (err) {
//         console.error('Error adding event:', err);
//     }
// };

//     return (
//         <div>
//             <h1>Upcoming Events</h1>

//             <form onSubmit={handleSubmit}>
//                 <input type="text" name="name" placeholder="Event Name" value={formData.name} onChange={handleChange} required/>
//                 <input
//                     type="date"
//                     name="date"
//                     value={formData.date}
//                     onChange={handleChange}
//                     required
//                 />
//                 <button type="submit">Add Event</button>
//             </form>

//             <ul>
//                 {events.length === 0 ? (
//                     <p>No events available.</p>
//                 ) : (
//                     events.map(event => (
//                         <li key={event.id}>
//                             {event.name} - {event.date}
//                         </li>
//                     ))
//                 )}
//             </ul>
//         </div>
//     );
// };

// export default EventList;




import React, { useEffect, useState } from 'react';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [formData, setFormData] = useState({ name: '', date: '' });
    const [editId, setEditId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchEvents = () => {
        fetch('http://localhost:5000/events')
            .then(res => res.json())
            .then(data => setEvents(data))
            .catch(err => console.error('Error fetching events:', err));
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                // Update event
                await fetch(`http://localhost:5000/events/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            } else {
                // Add new event
                await fetch('http://localhost:5000/events', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            }
            setFormData({ name: '', date: '' });
            setEditId(null);
            fetchEvents();
        } catch (err) {
            console.error('Error saving event:', err);
        }
    };

    const handleEdit = (event) => {
        setFormData({ name: event.name, date: event.date });
        setEditId(event.id);
    };

    const handleDelete = async (id) => {
        try {
            await fetch(`http://localhost:5000/events/${id}`, {
                method: 'DELETE',
            });
            fetchEvents();
        } catch (err) {
            console.error('Error deleting event:', err);
        }
    };

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h1>College Event Management</h1>

            <h2 style={{ margin: '10px 0' }}>Add Events</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Event Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
                <button type="submit">{editId ? 'Update Event' : 'Add Event'}</button>
                {editId && (
                    <button type="button" onClick={() => { setEditId(null); setFormData({ name: '', date: '' }); }}>
                        Cancel
                    </button>
                )}
            </form>

            <h2 style={{ margin: '10px 0' }}>Search Events</h2>

            <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ margin: '10px 0', padding: '5px', width: '200px' }}
            />

                            <h2>All  Events</h2>

            <ul>
                {filteredEvents.length === 0 ? (
                    <p>No events available.</p>
                ) : (
                    filteredEvents.map(event => (
                        <li key={event.id} >
                            {event.name} - {event.date}
                            <button onClick={() => handleEdit(event)} className="editbutton"> Edit</button>
                            <button onClick={() => handleDelete(event.id)} className="deletebutton" > Delete</button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default EventList;
