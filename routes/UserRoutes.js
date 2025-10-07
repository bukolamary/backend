const express = require("express");
const router = express.Router();
const client = require("../model/user")

router.post("/create", async (req, res) => {
    try{
        const {name, email, password} = req.body
        
        const newUser = new client({
            name,
            email,
            password
        })
        await newUser.save()
        res.status(201).json("singup succesful", newUser)

    } catch(err) {
        console.log(err)
        res.status(500).json("server error")
    }
})
module.exports = router;