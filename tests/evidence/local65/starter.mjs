import {createServer} from 'node:http';

export function starter() {
  return createServer((_req, res) => {
    res.writeHead(501);
    res.end();
  });
}
if (import.meta.main) {
  const app = starter();
  console.log('Unbound starter', app.listening);
}
