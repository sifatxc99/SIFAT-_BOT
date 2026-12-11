function welcomeMessage(name) {
  return `
╔══════════════════╗
   🤖 SIFAT BOT
╚══════════════════╝

🎉 Welcome ${name}!

❤️ আমাদের গ্রুপে স্বাগতম।
😊 সবার সাথে সুন্দরভাবে আড্ডা দাও।
🌸 Have a nice day!
`;
}

function goodbyeMessage(name) {
  return `👋 ${name} গ্রুপ ছেড়ে চলে গেছেন।`;
}

module.exports = {
  welcomeMessage,
  goodbyeMessage
};
