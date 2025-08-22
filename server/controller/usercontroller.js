import User from '../models/User.js'
import jwt from "jsonwebtoken"
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

// User
const JWT_SECRET="mysupersecretkey123"


const generateToken = (_id) => {
    return jwt.sign({ _id }, process.env.JWT_SECRET || JWT_SECRET, {
        expiresIn: '5m'
    })
}
// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
    const { username, email, password } = req.body

    // אימות בסיסי - בדיקה שהמשתמש מילה את כל השדות
    if (!username?.trim() || !email?.trim() || !password?.trim()) {
        return res.status(400).json({ message: "אנא מלא את כל השדות" });
    }
    console.log("Checking existence for:", { username, email });

    const userExist = await User.findOne({ $or: [{ email:email }, { username:username }] })
    console.log("userexist check result",userExist)
    if (userExist) {
        return res.status(400).json({ message: "משתמש עם אימייל או שם משתמש כזה כבר קיים" })
    }
    try {
        const user = await User.create({ username, email, password })

        if (user) {
            const { _id, username, email, isAdmin } = user;
            res.status(201).json({
                message: "המשתמש נרשם בהצלחה✅",
                _id: _id,
                username: username,
                email: email,
                isAdmin: isAdmin,
                token: generateToken(_id),
            });
        
        
        } else {
            res.status(400).json({ message: "פרטי משתמש לא תקינים" })
        }
      
    } catch (err) {
        res.status(500).json({ message: "שגיאת שרת: " + err.message })
    }
}
const resetPassword = async (req, res) => {
    try {
      const { email, newPassword } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ message: "User not found" });
  
      user.password = await bcrypt.hash(newPassword, 10);
      await user.save();
  
      res.json({ message: "Password reset successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
// @desc    Authenticate user & get token       
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "אנא הזן אימייל וגם סיסמא" });
  }

  try {
    const user = await User.findOne({ email });
    console.log(user, "user from controller");

    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id);

      // שומרים את הטוקן כ־cookie
      console.log("cookkies")
      res.cookie("token", token, {
        httpOnly: true,   // לא נגיש ב־JS בצד לקוח
        secure: false,    // אם HTTPS → לשים true
        sameSite: "lax",  // או 'none' אם צריך בין דומיינים שונים
        maxAge: 24 * 60 * 60 * 1000, // יום
      });

      // מחזירים פרטי משתמש (בלי הטוקן כי הוא כבר בקוקי)
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(401).json({ message: "אימייל או סיסמא שגויים" });
    }
  } catch (err) {
    res.status(500).json({ message: "שגיאה בשרת: " + err.message });
  }
};


// @desc    Update user by ID
// @route   PUT /api/users/:id
// @access  Private (צריך טוקן)
const updateUser = async (req, res) => {
  const {id} = req.params;
  const { username, email, password } = req.body;

  try {
    console.log(id,"id from control")
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "משתמש לא נמצא" });
    }

    // עדכון שדות אם נשלחו
    if (username) user.username = username;
    if (email) user.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await user.save();

    // לא שולחים את הסיסמה בחזרה
    const { _id, isAdmin } = updatedUser;
    res.json({ _id, username: updatedUser.username, email: updatedUser.email, isAdmin ,token: generateToken(updatedUser._id)});
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת: " + err.message });
  }
};


const getUserProfile = async (req, res) => {
    // כעת ניתן לפנות למשתמש בגלל שהוא עבר את שכבת הביניים
    // הוא עם טוקן מאומת

    if (req.user) {
        const { _id, email, username, isAdmin } = req.user
        res.json({
            user: {
                _id: _id,
                email: email,
                username: username,
                isAdmin: isAdmin
            },
            token: generateToken(_id)
        })
    } else {
        res.status(404).json({ message: "משתמש לא נמצא" })
    }
}
const logoutUser = async (req, res) => {
    // אין צורך לעשות כלום, רק להחזיר תשובה חיובית
    res.json({ message: "התנתקת בהצלחה" })
}
const addUser = async (req, res) => {
    try {
      // בדיקה אם המשתמש המחובר הוא אדמין
      if (!req.user.isAdmin) {
        return res.status(403).json({ message: "Only admins can add users" });
      }
  
      const { username, email, password, isAdmin } = req.body;
  
      // בדיקת כפילויות
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: "User already exists" });
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const newUser = await User.create({
        username,
        email,
        password: hashedPassword,
        isAdmin: isAdmin || false,
      });
  
      res.status(201).json({
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      });
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
export {
    registerUser,
    loginUser,
    getUserProfile,
    logoutUser,
    updateUser,
    addUser,
    resetPassword

}
