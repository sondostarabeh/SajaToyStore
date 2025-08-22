import bcrypt from 'bcryptjs';

const generateHash = async () => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('123456', salt); // הסיסמה שאת רוצה
  console.log("Hashed password:", hashedPassword);
};

generateHash();
db.users.insertOne({
    username: "admin",
    email: "admin@example.com",
    password: "$2b$10$2RbGdz/QWKmZQTVTRvlC4uSa7WI.rG60gWDMt8lISArhNt5JbY2c2",
    isAdmin: true
  });
  