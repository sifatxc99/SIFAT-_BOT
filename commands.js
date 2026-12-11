
const os = require("os");

function getUptime() {
  const seconds = Math.floor(process.uptime());

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return `${days}d ${hours}h ${minutes}m ${secs}s`;
}

function handleCommand(message) {
  const command = message.trim().toLowerCase();

  switch (command) {
    case "!help":
      return `
🤖 SIFAT BOT COMMANDS

!help - Command List
!ping - Check Ping
!owner - Bot Owner
!info - Bot Information
!time - Current Time
!date - Current Date
!uptime - Online Time
!status - Bot Status
!joke - Random Joke
`;

    case "!ping":
      return "🏓 SIFAT BOT is Active!";

    case "!owner":
      return "👑 Owner: SIFAT";

    case "!info":
      return "🤖 SIFAT BOT v1.0.0";

    case "!time":
      return "⏰ Time: " + new Date().toLocaleTimeString();

    case "!date":
      return "📅 Date: " + new Date().toLocaleDateString();

    case "!uptime":
      return "⏳ Uptime: " + getUptime();

    case "!status":
      return "🟢 Bot Status: Online";

    case "!joke":
      return "😂 শিক্ষক: পড়া শিখেছো? ছাত্র: জি, কিন্তু মনে নেই!";

    default:
      return null;
  }
}

module.exports = {
  handleCommand,
  getUptime
};
