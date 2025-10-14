const JsonServer = require("json-server")

const server = JsonServer.create()

const router = JsonServer.router("db.json")

const middlewares = JsonServer.defaults()

server.use(middlewares)
server.use(
    JsonServer.rewriter({
        "/api/*": "/$1",
    })
);
server.use(router)
server.listen(3000, () => {
    console.log("JSON Server is runnig")
})

module.exports = server;