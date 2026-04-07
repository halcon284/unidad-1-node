import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';

const server = http.createServer(async (req, res) => {
    // 1. Registro de actividad (Log)
    const logMsg = `Visita registrada a las: ${new Date().toLocaleString()}\n`;
    await fs.appendFile('log.txt', logMsg);

    // 2. Preparar info del sistema
    const sistemaInfo = `
        <h1>Panel de Control - Servidor Node.js</h1>
        <p><b>Sistema:</b> ${os.platform()} ${os.arch()}</p>
        <p><b>CPUs:</b> ${os.cpus().length}</p>
        <p><b>Memoria Libre:</b> ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB</p>
        <hr>
        <p><i>Registro guardado en log.txt exitosamente.</i></p>
    `;

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(sistemaInfo);
});

server.listen(3000, () => {
    console.log('🚀 Ejercicio de práctica corriendo en http://localhost:3000');
});