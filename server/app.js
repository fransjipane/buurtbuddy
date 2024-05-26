import express from "express"

const app = express()

app.get("/", (req,res) => {
    res.status(200)
    res.json({
        message: "Hello from the server side!"
    })
})

app.listen(3000, () => console.log(`listening on http://localhost:3000`))