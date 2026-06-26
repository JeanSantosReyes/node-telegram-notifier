const express = require("express");
const sendTelegram = require("./telegram");

const app = express();
app.use(express.json());

app.post("/pedido", async (req, res) => {
    const { nombre, producto, total } = req.body;

    await sendTelegram(`
🛒 <b>NUEVO PEDIDO</b>

👤 Cliente: ${nombre}
📦 Producto: ${producto}
💰 Total: $${total}
    `);

    res.json({ ok: true });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});