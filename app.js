const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use( express.json() )
app.use( cors() )

const studentSchema = new mongoose.Schema(
{
    name: String, 
    admno: String,
    rollno: String , 
    college : String 

}
)

const StudentModel = mongoose.model("students",studentSchema)


mongoose.connect("")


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




