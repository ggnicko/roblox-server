const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Обычная очередь команд в оперативной памяти (полностью бесплатно)
let commandQueue = [];

// Сюда мы будем слать команды (например, через Postman)
app.post('/api/send-command', (req, res) => {
    const { command } = req.body;
    if (!command) {
        return res.status(400).json({ error: "Command is required" });
    }
    commandQueue.push(command);
    console.log(`[Server] Команда добавлена в очередь: ${command}`);
    res.json({ ok: true, queued: commandQueue.length });
});

// Отсюда Роблокс будет забирать команды
app.get('/api/get-command', (req, res) => {
    if (commandQueue.length > 0) {
        const nextCommand = commandQueue.shift(); // Забираем первую команду из очереди
        console.log(`[Server] Роблокс забрал команду: ${nextCommand}`);
        return res.json({ command: nextCommand });
    }
    res.json({ command: null });
});

app.listen(PORT, () => {
    console.log(` Server is running on port ${PORT}`);
});
