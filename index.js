// const express = require("express")
import express from "express"
const app = express()

// const mongoose = require("mongoose")

// const Contact = require ("./models/contacts.models")


import ContactRoutes from "./routes/contacts.routes.js"
import {connectDB} from "./config/database.js"

const PORT = process.env.PORT

//Database connection
connectDB()

//midilleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))

//routs
app.use("/",ContactRoutes)

app.listen(PORT,() => {
    console.log(`Server started Successfully on port ${PORT}.`)
})