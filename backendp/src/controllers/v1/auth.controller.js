const db = require('../../models');
const User = db.users;
const Otp = db.otps;
const mailer = require('../../utils/mailer');
const bcrypt = require('bcrypt');

// --- 1. SEND OTP ---
exports.sendOtp = async (req, res) => {
  try {
    console.log("👉 Send OTP Request:", req.body);
    if (!req.body || !req.body.email) {
      return res.status(400).send({ message: "Email is required!" });
    }

    const { email } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    
    // Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiration = new Date(new Date().getTime() + 10 * 60000); // 10 mins

    await Otp.create({
      email: email,
      otp: otpCode,
      expiration_time: expiration
    });

    await mailer.sendOtpEmail(email, otpCode);

    res.status(200).send({ 
      success: true, 
      message: "OTP sent successfully!",
      isNewUser: !existingUser 
    });

  } catch (error) {
    console.error("❌ Send OTP Error:", error);
    res.status(500).send({ message: error.message });
  }
};

// --- 2. VERIFY OTP ---
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const otpRecord = await Otp.findOne({ 
      where: { email: email, otp: otp },
      order: [['createdAt', 'DESC']] 
    });

    if (!otpRecord) {
      return res.status(400).send({ message: "Invalid OTP" });
    }
    
    // Check expiration
    if (new Date() > otpRecord.expiration_time) {
        return res.status(400).send({ message: "OTP Expired" });
    }

    // Mark verified
    otpRecord.verified = true;
    await otpRecord.save();

    res.status(200).send({ success: true, message: "OTP Verified." });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// --- 3. REGISTER ---
exports.register = async (req, res) => {
  try {
    console.log("👉 Register Request:", req.body); 
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        return res.status(400).send({ message: "User already exists! Please login." });
    }

    // Validate Input
    if (!name || !email || !password) {
        return res.status(400).send({ message: "Name, Email, and Password are required!" });
    }

    // Check Verification
    const otpRecord = await Otp.findOne({ 
      where: { email: email, verified: true },
      order: [['createdAt', 'DESC']]
    });

    if (!otpRecord) {
        return res.status(400).send({ message: "Email not verified. Verify OTP first." });
    }

    // Create User
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).send({ success: true, message: "User registered successfully!", userId: user.id });

  } catch (error) {
    console.error("🔥 Register Error:", error);
    res.status(500).send({ message: error.message });
  }
};