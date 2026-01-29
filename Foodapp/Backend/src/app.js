//create server
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes.js')
const foodRoutes = require('./routes/foodRoutes.js')
const foodpartnerRoutes = require('./routes/foodpartnerRoutes.js')

const app = express() 
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))
app.use(cookieParser())
app.use(express.json())   //when we use req.body then use middleware that is express.json


app.get("/", (req,res) => {
    res.send("Hello World !")
})

app.use('/api/auth', authRoutes)
app.use('/api/food', foodRoutes)
app.use('/api/food-partner', foodpartnerRoutes)

module.exports = app;