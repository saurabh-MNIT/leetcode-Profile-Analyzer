const express = require("express")
const cors = require("cors")

const profileRoutes = require("./routes/profileRoutes")
const problemRoutes = require("./routes/problemRoutes")

const app = express()

app.use(cors())
app.use("/problems", problemRoutes)

app.use("/profile", profileRoutes)


app.listen(5000, () => {
    console.log("Server Running On Port 5000")
})