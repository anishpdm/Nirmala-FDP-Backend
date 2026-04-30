const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const StudentModel = require("./models/student")

const app = express()

app.use( express.json() )
app.use( cors() )



mongoose.connect("http://localhost:27017/nirmaladb")


app.post("/add-student" , (request,response)=>{

    let input = request.body
    const student = new StudentModel( input )
    student.save()
    response.send("success")

}  )


app.get("/view-all-students",async (request,response)=>{

    const student =  await StudentModel.find()
    response.json(student)

})



app.listen(4000, ()=>{
    console.log("App is Running .....")
} )




