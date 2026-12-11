
const startTime = Date.now();

function getUptime() {
  const totalSeconds = Math.floor(
    (Date.now() - startTime) / 1000
  );

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days} দিন ${hours} ঘণ্টা ${minutes} মিনিট ${seconds} সেকেন্ড`;
}

function getStatus() {
  return {
    name: "SIFAT BOT",
    status: "ONLINE",
    uptime: getUptime(),
    platform: process.platform,
    nodeVersion: process.version
  };
}

module.exports = { getUptime, getStatus };
