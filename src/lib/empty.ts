// Stub for Node-only packages (jayson, rpc-websockets) that @solana/web3.js imports.
// Solana's Connection constructor calls .on/.call on the rpc-websockets client,
// so we provide a no-op EventEmitter-shaped stub.
class RpcWebSocketStub {
  on() { return this; }
  off() { return this; }
  removeListener() { return this; }
  removeAllListeners() { return this; }
  addListener() { return this; }
  once() { return this; }
  emit() { return false; }
  connect() { return Promise.resolve(); }
  close() { return Promise.resolve(); }
  call() { return Promise.resolve(); }
  notify() { return Promise.resolve(); }
  listMethods() { return Promise.resolve([]); }
}

export default RpcWebSocketStub;
export const Client = RpcWebSocketStub;
export const CommonClient = RpcWebSocketStub;
export const RpcClient = RpcWebSocketStub;
export const WebSocket = RpcWebSocketStub;
