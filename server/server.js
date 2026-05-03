import express from 'express'
import { callAssistant } from './chat.js'
import cors from "cors"
import { getClasses } from './wynncraft.js'
import { searchItems } from './wynncraft.js'

const app = express()
app.use(express.json())
app.use(cors())

app.get('/api', (req, res) => {
    res.json({ response: `Hello world`})
})
app.listen(process.env.EXPRESS_PORT, () => console.log(`Server on http://localhost:${process.env.EXPRESS_PORT}`))

app.get('/api/test', async (req, res) => {
    const response = await callAssistant("why do parrots talk?")
    res.json( response )
})

app.post('/api/chat', async (req, res) => {
    const prompt = req.body?.prompt ?? "The user did not write a prompt, ask them where the prompt is";

    const response = await callAssistant(prompt)
    res.json( response )
})

app.get('/api/test-wynncraft', async (req, res) => {
    const classes = await getClasses();
    res.json(classes);
});

app.post('/api/test-items', async (req, res) => {
    const items = await searchItems('earth');
    res.json(items);
});

app.use(express.static("server/public"));
app.get("/", (req, res) => {
    res.sendFile("public/index.html", { root: "public" });
});