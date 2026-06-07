import express from "express";

const app = express();
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`The server is running on http://localhost:${PORT}`)
})

// app.get('/', (req, res) => {
//     res.send("This is the home page")
// })