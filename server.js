import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from "./Routes/user.js"
import contactRouter from "./Routes/contact.js"
import { config } from "dotenv";


const app = express();

app.use(bodyParser.json())

//env_setup
config({path:".env"})
//user Routes
app.use('/api/user', userRouter )

//contact Router
app.use('/api/contact',contactRouter)

//home route
app.get('/', (req, res) => {
    res.json({
        message: "this is a mesage"
    })
})



mongoose.connect(process.env.MONGO_URI, {
    dbName: "Contact_API"
}
).then(() => console.log("MOngodb is connected...")).catch((err) => console.log(err))



const port = process.env.PORT;
app.listen(port, () => console.log(`port is running on ${port}`))