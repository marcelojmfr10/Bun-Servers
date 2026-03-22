import index from "../public/index.html";

type WebSocketData = {
  channelId: string;
  xToken: string;
  session: Session;
};

type Session = {
  id: number;
  sessionId: string;
};

const server = Bun.serve({
  port: 3100,
  routes: {
    "/": index, //new Response("hola mundo!!"),
  },
  fetch(req, server) {
    const cookies = new Bun.CookieMap(req.headers.get("cookie")!);
    const channelId = new URL(req.url).searchParams.get("channelId") || "";

    const xToken = cookies.get("X-Token");
    const session = cookies.get("session")
      ? JSON.parse(cookies.get("session")!)
      : {};

    // console.log({ channelId, xToken, session });

    if (!xToken) return; // validar el jwt contra la forma de firmar los tokens
    if (!session) return;

    server.upgrade(req, {
      data: {
        channelId: channelId,
        xToken: xToken,
        session,
      },
    });

    return undefined;
    // upgrade the request to a WebSocket
    // if (server.upgrade(req)) {
    //   return; // do not return a Response
    // }
    // return new Response("Upgrade failed", { status: 500 });
  },
  websocket: {
    data: {} as WebSocketData,
    message(ws, message: string) {
      // console.log({ ws });
      // console.log({ ws, message });
      // ws.send(message.toUpperCase());
      ws.publish("general-chat", message);
      ws.send(message);
    }, // a message is received
    open(ws) {
      console.log("cliente conectado");
      ws.subscribe("general-chat");
    }, // a socket is opened
    close(ws, code, message) {
      console.log("cliente desconectado");
    }, // a socket is closed
    //drain(ws) {}, // the socket is ready to receive more data
  }, // handlers
});

console.log(`Escuchando puerto ${server.url}`);
