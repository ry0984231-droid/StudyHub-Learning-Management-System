const { Router } = require("express");
const { contactSchema, validateBody } = require("../middleware/validate.js");
const { db } = require("../db/store.js");

const router = Router();

router.post(
    "/contact",
    validateBody(contactSchema),
    async (req, res) => {
        try {
            const { name, email, subject, message } = req.body;

            if (!name || !email || !message)
                return res.status(400).json({
                    success: false,
                    message: "Please fill out all required contact fields."
                });

            db.contactMessages.push({
                _id: `contact_${Date.now()}`,
                name: name.trim(),
                email: email.trim().toLowerCase(),
                subject: String(subject || "General inquiry").trim(),
                message: message.trim(),
                createdAt: new Date().toISOString(),
                status: "open"
            });

            await db.save();

            res.status(201).json({
                success: true,
                message:
                    "Your message has been received. Our support team will respond by email."
            });
        } catch (err) {
            console.error("Contact Form Error:", err);
            res.status(500).json({
                success: false,
                message: "Failed to submit contact form."
            });
        }
    }
);

module.exports = { contactRouter: router };
