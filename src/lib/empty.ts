// Stub for Node-only packages (jayson, rpc-websockets) that @solana/web3.js imports.
// Provides a no-op EventEmitter-shaped class so Solana's Connection constructor
// can attach listeners without throwing in the browser.
class NoopClient {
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

export default NoopClient;
export const Client = NoopClient;
export const CommonClient = NoopClient;
export const RpcClient = NoopClient;
export const WebSocket = NoopClient;
