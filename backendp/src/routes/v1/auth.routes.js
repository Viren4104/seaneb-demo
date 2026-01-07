const express = require('express');
const router = express.Router();

// Import the controller
const authController = require('../../controllers/v1/auth.controller');

// --- DEBUG LOGGING ---
console.log("--------------------------------------------------");
console.log("🔍 DEBUGGING CONTROLLER IMPORT:");
console.log("Path Loaded:", '../../controllers/v1/auth.controller');
console.log("Imported Object:", authController);
console.log("--------------------------------------------------");

// Check if functions exist before using them
if (!authController.sendOtp) {
    console.error("❌ ERROR: 'sendOtp' is missing from auth.controller.js");
}
if (!authController.verifyOtp) {
    console.error("❌ ERROR: 'verifyOtp' is missing from auth.controller.js");
}
if (!authController.register) {
    console.error("❌ ERROR: 'register' is missing from auth.controller.js");
}
// ---------------------

// 1. Send OTP Route
router.post('/send-otp', authController.sendOtp);

// 2. Verify OTP Route
router.post('/verify-otp', authController.verifyOtp);

// 3. Register Route
router.post('/register', authController.register);

module.exports = router;