//import
const express = require("express")

require("./Connection")
const stumodel=require("./Models/studentmodel")
 var cors= require('cors')
//initialize
const app = express()

//middleware
app.use(express.json())
app.use(cors())
//api
app.get('/', (req, res) => {
    res.send('Hello World')
})   
    app.get('/sample', (req, res) => {
        res.send('sample message')
})
//add api
app.post("/add", async (req, res) => {
    await stumodel(req.body).save()
    res.send("data added")
})
//view api
app.get("/view", async (req, res) => {
     var data=await stumodel.find()
    res.send(data)
})

//delete api
app.delete("/remove/:id", async (req, res) => {
    await stumodel.findByIdAndDelete(req.params.id)
    res.send("data deleted")
})
//update api
app.put("/edit/:id", async (req, res) => {
    await stumodel.findByIdAndUpdate(req.params.id, req.body)
    res.send("data updated")
 })

//port setting
app.listen(3004, () => {
    console.log('Server is running')
})