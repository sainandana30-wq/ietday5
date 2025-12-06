const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://sainandana:sainandana@cluster0.7oykq6k.mongodb.net/?appName=Cluster0")
    .then(() => {
    console.log("connected")
    })
    .catch((err) => {
    console.log(err)
})