const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
    <html>
      <head>
        <title>SIFAT BOT</title>
      </head>
      <body style="background:#111;color:white;text-align:center;padding:50px">
        <h1>🤖 SIFAT BOT</h1>
        <h2>Bot Server Online!</h2>
        <p>Welcome to SIFAT BOT</p>
      </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log("SIFAT BOT started on port " + PORT);
});
