const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "../data/registeration.json");

router.post('/', (req, res) => {
    let registerations = [];
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, "utf-8");
        registerations = JSON.parse(data || "[]");
    }


    const newReg = {
        id: registerations.length ? registerations[registerations.length - 1].id + 1 : 1,
        eventId : req.body.eventId,
        name : req.body.name,
        email : req.body.email
    };

    registerations.push(newReg);
    fs.writeFileSync(filePath, JSON.stringify(registerations, null, 2));
    res.status(201).json(newReg);
});

module.exports = router;
