const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "../data/events.json");

// Utility functions
function getEvents() {
    if (!fs.existsSync(filePath)) return [];
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data || "[]");
}

function saveEvents(events) {
    fs.writeFileSync(filePath, JSON.stringify(events, null, 2), "utf-8");
}

// GET ALL EVENTS
router.get('/', (req, res) => {
    try {
        let events = getEvents();

        // get event by name
        if(req.query.name){
            const name = req.query.name.toLowerCase();
            events = events.filter(e => e.name.toLowerCase().includes(name));
            // const event = events.find(e => e.name.toLowerCase() === name);
        }
        
        // filter by date 
        if(req.query.date){
            events = events.filter(e => e.date ===  req.query.date);
        }

        res.json(events);
    } catch (err) {
        res.status(500).json({ error: "Something went wrong while fetching events" });
    }
});

// GET EVENT BY ID
router.get('/:id', (req, res) => {
    try {
        const events = getEvents();
        const event = events.find(e => e.id === parseInt(req.params.id));
        if (!event) {
            return res.status(404).send("Event not found");
        }
        res.json(event);
    } catch (err) {
        res.status(500).json({ error: "Something went wrong while fetching the event" });
    }
});


// ADD NEW EVENT
router.post('/', (req, res) => {
    try {
        const events = getEvents();
        const newEvent = {
            id: events.length ? events[events.length - 1].id + 1 : 1,
            name: req.body.name,
            date: req.body.date
        };
        events.push(newEvent);
        saveEvents(events);   // <-- save after adding
        res.status(201).json(newEvent);
    } catch (err) {
        res.status(500).json({ error: "Something went wrong while adding the event" });
    }
});

// UPDATE EVENT
router.put('/:id', (req, res) => {
    const events = getEvents();
    const event = events.find(e => e.id === parseInt(req.params.id));

    if (!event) {
        return res.status(404).send('Event not found');
    }

    event.name = req.body.name || event.name;
    event.date = req.body.date || event.date;

    saveEvents(events);  // <-- save after updating
    res.json(event);
});

// DELETE EVENT
router.delete('/:id', (req, res) => {
    const events = getEvents();
    const index = events.findIndex(e => e.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Event not found');

    const deletedEvent = events.splice(index, 1);
    saveEvents(events);  // <-- save after deleting
    res.json(deletedEvent);
});

module.exports = router;
