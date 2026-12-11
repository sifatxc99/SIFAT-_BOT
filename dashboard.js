
const { getStatus } = require("./uptime");

function getDashboard() {
  const status = getStatus();

  return `
<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SIFAT BOT PANEL</title>
<style>
* { box-sizing:border-box; }
body {
  margin:0;
  background:#080d19;
  color:white;
  font-family:Arial,sans-serif;
  padding:25px;
}
.container {
  max-width:700px;
  margin:auto;
}
h1 { color:#38bdf8; }
.card {
  background:#111c30;
  border:1px solid #263b59;
  border-radius:14px;
  padding:20px;
  margin:15px 0;
}
.online { color:#22c55e; }
p { color:#cbd5e1; }
</style>
</head>
<body>
<div class="container">
<h1>🤖 SIFAT BOT</h1>
<p>Personal Bot Dashboard</p>

<div class="card">
<h2>Bot Status</h2>
<h3 class="online">● ${status.status}</h3>
<p>Bot Name: ${status.name}</p>
<p>Uptime: ${status.uptime}</p>
<p>Node: ${status.nodeVersion}</p>
<p>Platform: ${status.platform}</p>
</div>

<div class="card">
<h2>Welcome to SIFAT BOT</h2>
<p>Your Messenger Bot Control Panel</p>
</div>
</div>
</body>
</html>
`;
}

module.exports = { getDashboard };
