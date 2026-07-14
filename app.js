const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://sumedha:sumu123@cluster0.jv4x88s.mongodb.net/petdb").then(

    () => {
        console.log("MongoDB Connected")
    }

).catch(

    (error) => {

        console.log(error)

    }

)

const Pet = mongoose.model("Pets", new mongoose.Schema(

    {
        bookingId: String,
        petName: String,
        petType: String,
        breed: String,
        age: String,
        weightKg: String,
        vaccinationStatus: String,
        ownerName: String,
        ownerPhone: String,
        ownerEmail: String,
        checkInDate: String,
        checkOutDate: String,
        kennelNumber: String
    }

))

app.post("/add-pet", async (request, response) => {

    await Pet.create(request.body)

    response.json({ "status": "success" })

})

app.post("/view-pet", async (request, response) => {

    const Pets = await Pet.find()

    response.json(Pets)

})

app.listen(3000, () => {

    console.log("server started")

})