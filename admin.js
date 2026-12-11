
const config = require("./config.json");

const admins = [];

function isOwner(uid) {
  return String(uid) === String(config.ownerUid);
}

function isAdmin(uid) {
  return admins.includes(String(uid));
}

function addAdmin(uid, requesterUid) {
  if (!isOwner(requesterUid)) {
    return "❌ শুধু Owner Admin যোগ করতে পারবেন।";
  }

  uid = String(uid);

  if (!admins.includes(uid)) {
    admins.push(uid);
    return "✅ Admin যোগ করা হয়েছে।";
  }

  return "⚠️ এই ব্যক্তি আগেই Admin।";
}

function removeAdmin(uid, requesterUid) {
  if (!isOwner(requesterUid)) {
    return "❌ শুধু Owner Admin সরাতে পারবেন।";
  }

  const index = admins.indexOf(String(uid));

  if (index === -1) {
    return "⚠️ Admin পাওয়া যায়নি।";
  }

  admins.splice(index, 1);
  return "✅ Admin সরানো হয়েছে।";
}

module.exports = {
  isOwner,
  isAdmin,
  addAdmin,
  removeAdmin
};
