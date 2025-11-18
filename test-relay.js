// Script para probar conexión al servidor relay
const dgram = require('dgram');

const args = process.argv.slice(2);
if (args.length < 2) {
    console.log('Uso: node test-relay.js <host> <port>');
    console.log('Ejemplo: node test-relay.js saintvortex-relay.onrender.com 51821');
    process.exit(1);
}

const HOST = args[0];
const PORT = parseInt(args[1]);

console.log(`\n🧪 Probando servidor relay: ${HOST}:${PORT}\n`);

const client = dgram.createSocket('udp4');

// Timeout de 10 segundos
const timeout = setTimeout(() => {
    console.log('❌ TIMEOUT - No se recibió respuesta del servidor');
    console.log('   Posibles causas:');
    console.log('   - Servidor no está corriendo');
    console.log('   - Puerto bloqueado por firewall');
    console.log('   - URL incorrecta');
    client.close();
    process.exit(1);
}, 10000);

// Escuchar respuesta
client.on('message', (msg, rinfo) => {
    clearTimeout(timeout);
    console.log('✅ SERVIDOR RELAY FUNCIONANDO');
    console.log(`   Respuesta recibida: ${msg.length} bytes`);
    console.log(`   Desde: ${rinfo.address}:${rinfo.port}`);
    console.log('\n🎉 El servidor relay está listo para usar!\n');
    client.close();
    process.exit(0);
});

client.on('error', (err) => {
    clearTimeout(timeout);
    console.log(`❌ ERROR: ${err.message}`);
    client.close();
    process.exit(1);
});

// Enviar mensaje REGISTER
const virtualIP = '10.147.1.100'.padEnd(16, ' ');
const message = Buffer.alloc(17);
message[0] = 0x01; // REGISTER
Buffer.from(virtualIP).copy(message, 1);

console.log('📤 Enviando mensaje REGISTER...');
client.send(message, PORT, HOST, (err) => {
    if (err) {
        clearTimeout(timeout);
        console.log(`❌ Error enviando: ${err.message}`);
        client.close();
        process.exit(1);
    }
    console.log('⏳ Esperando respuesta...\n');
});
