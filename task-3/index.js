import express from "express";
import router from "./routes/crudroutes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = process.env.PORT
// Enable JSON parsing for request body
app.use(express.json());

// Use the router
app.use('/api', router);


app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
    console.log("api is running");
});




