import express from "express"
import cors from "cors"
import courseRoutes from "./routes/courseRoutes.js"
import dotenv from "dotenv"

dotenv.config()


const app = express()

app.use(cors())
app.use(express.json())

app.use("/courses", courseRoutes)

const PORT = 4000

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})