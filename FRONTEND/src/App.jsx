import { useState } from 'react'
import './App.css'

import EventList from './Components/eventlist'
import EventRegister from './Components/EventRegister'
function App() {
    return (
        <>
            <EventList />
            <EventRegister />
        </>
    );
}

export default App;
