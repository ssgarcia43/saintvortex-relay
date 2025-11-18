// SaintVortex Relay Server - Simple UDP relay for NAT traversal
const dgram = require('dgram');
const server = dgram.createSocket('udp4');

const PORT = process.env.PORT || 51821;
const peers = new Map(); // virtualIP -> { address, port, lastSeen }

server.on('error', (err) => {
  console.error(`Server error: ${err.stack}`);
  server.close();
});

server.on('message', (msg, rinfo) => {
  try {
    // Formato del mensaje: [1 byte tipo][16 bytes IP virtual][resto datos]
    const type = msg[0];
    
    if (type === 0x01) {
      // REGISTER: Cliente registrando su IP virtual
      const virtualIP = msg.slice(1, 17).toString('utf8').trim();
      peers.set(virtualIP, {
        address: rinfo.address,
        port: rinfo.port,
        lastSeen: Date.now()
      });
      console.log(`[REGISTER] ${virtualIP} -> ${rinfo.address}:${rinfo.port}`);
      
      // Responder con ACK
      const ack = Buffer.from([0x02]);
      server.send(ack, rinfo.port, rinfo.address);
      
    } else if (type === 0x03) {
      // RELAY: Cliente enviando datos a otro peer
      const destVirtualIP = msg.slice(1, 17).toString('utf8').trim();
      const data = msg.slice(17);
      
      const destPeer = peers.get(destVirtualIP);
      if (destPeer) {
        // Reenviar datos al peer destino
        server.send(data, destPeer.port, destPeer.address);
        console.log(`[RELAY] ${rinfo.address}:${rinfo.port} -> ${destVirtualIP} (${data.length} bytes)`);
      } else {
        console.log(`[RELAY] Peer no encontrado: ${destVirtualIP}`);
      }
      
    } else if (type === 0x04) {
      // KEEPALIVE
      const virtualIP = msg.slice(1, 17).toString('utf8').trim();
      const peer = peers.get(virtualIP);
      if (peer) {
        peer.lastSeen = Date.now();
      }
    }
    
  } catch (err) {
    console.error(`Error processing message: ${err.message}`);
  }
});

server.on('listening', () => {
  const address = server.address();
  console.log(`SaintVortex Relay Server listening on ${address.address}:${address.port}`);
  console.log(`Ready to relay traffic for NAT traversal`);
});

// Limpiar peers inactivos cada 60 segundos
setInterval(() => {
  const now = Date.now();
  const timeout = 120000; // 2 minutos
  
  for (const [virtualIP, peer] of peers.entries()) {
    if (now - peer.lastSeen > timeout) {
      peers.delete(virtualIP);
      console.log(`[CLEANUP] Removed inactive peer: ${virtualIP}`);
    }
  }
}, 60000);

server.bind(PORT);
