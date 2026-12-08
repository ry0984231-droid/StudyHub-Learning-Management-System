const dotenv = require("dotenv");
const path = require("node:path");

dotenv.config({ path: path.resolve(process.cwd(), ".env") });


const config = {
    // Match the local frontend proxy and Docker configuration.
    port: Number(process.env.PORT || 5000),

    nodeEnv:
        process.env.NODE_ENV || "development",

    appName:
        "StudyHub — Learning Management System",

    clientUrl:
        process.env.CLIENT_URL ||
        process.env.APP_URL ||
        "http://localhost:5173",

    baseUrl:
        process.env.APP_URL ||
        "http://localhost:5000",

    jwtSecret:
        process.env.JWT_SECRET || "",
    googleClientId:
        process.env.GOOGLE_CLIENT_ID || "",
    mongoUri:
        process.env.MONGODB_URI || "",

    mongoDbName:
        process.env.MONGODB_DB_NAME ||
        "studyhub",

    resendApiKey:
        process.env.RESEND_API_KEY || "",

    emailFrom:
        process.env.EMAIL_FROM || "",
    razorpayKeyId:
        process.env.RAZORPAY_KEY_ID || "",

    razorpayKeySecret:
        process.env.RAZORPAY_KEY_SECRET || "",

    cloudinaryCloudName:
        process.env.CLOUDINARY_CLOUD_NAME || "",

    cloudinaryApiKey:
        process.env.CLOUDINARY_API_KEY || "",

    cloudinaryApiSecret:
        process.env.CLOUDINARY_API_SECRET || "",
};

module.exports = { config };
