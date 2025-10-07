const express = require('express')
const app = express()
const  mongoose  = require('mongoose')
const ProductsRoutes = require("./routes/ProuductsRoutes")
const UserRoutes = require("./routes/UserRoutes")
app.use(express.json())
const PORT = 8000
const cors = require("cors")
app.use(cors())
app.use(express.json())



mongoose 
.connect("mongodb+srv://bukolamary20_db_user:kSAa9KIHUuzWUXL1@cluster0.s5pqiwv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {})
.then(() => console.log("connected to MongoDB"))
.catch((error) => {
    console.log("Mongo Error", error)
})
app.use("/api/product", ProductsRoutes)
app.use("/api/user", UserRoutes )



app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})