const express = require('express')

const router = express.Router()

let tasks = []

router.get("/", (req, res) =>{
    res.status(200).json(tasks)
})

router.post("/", (req, res) => {
    
})

module.exports = router