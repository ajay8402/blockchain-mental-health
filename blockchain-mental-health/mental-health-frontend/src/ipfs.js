import { create } from 'ipfs-http-client';

const ipfs = create({
  host: "127.0.0.1",  // Local IPFS Node
  port: 5001,         // IPFS API Port
  protocol: "http",   // Use HTTP for local node
});

export default ipfs;
