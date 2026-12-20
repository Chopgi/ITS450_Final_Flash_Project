require("dotenv").config();
require("./db");
const crypto = require("crypto");
const HashedUser = require("./models/hashedUser");

const hash = (pw) => crypto.createHash("sha256").update(pw).digest("hex");

(async () => {
  await HashedUser.deleteMany({});
  await HashedUser.create([
    { username: "teacher1", password: hash("rehcaet1"), role: "teacher" },
    { username: "student1", password: hash("tneduts1"), role: "student" },
  ]);
  console.log("Seeded hashed users");
  process.exit(0);
})();
