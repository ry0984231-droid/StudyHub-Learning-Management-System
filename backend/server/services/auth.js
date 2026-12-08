const { config } = require("../config/config.js");

const sendPasswordResetOtp = async (email, otp) => {
    if (!email) {
        throw new Error("Recipient email is required.");
    }

    if (otp === undefined || otp === null || String(otp).length === 0) {
        throw new Error("OTP is required.");
    }

    if (!config.resendApiKey || !config.emailFrom) {
        throw new Error(
            "Email configuration is missing. Set RESEND_API_KEY and EMAIL_FROM."
        );
    }

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${config.resendApiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: config.emailFrom,
                to: [email],
                subject: "StudyHub - Password Reset OTP",
                text: `Your StudyHub password reset OTP is: ${otp}

This OTP will expire in 10 minutes.

If you did not request a password reset, you can ignore this email.

Do not share this OTP with anyone.

Regards,
StudyHub Team`,
                html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
                    <h2>StudyHub Password Reset</h2>
                    <p>Your password reset OTP is:</p>
                    <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 20px 0;">
                        ${otp}
                    </div>
                    <p>This OTP will expire in <strong>10 minutes</strong>.</p>
                    <p>If you did not request a password reset, you can safely ignore this email.</p>
                    <p>Do not share this OTP with anyone.</p>
                    <p>Regards,<br />StudyHub Team</p>
                </div>
            `,
            }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(
                result.message || `Email API request failed with status ${response.status}.`
            );
            error.code = result.name || "EMAIL_API_ERROR";
            error.status = response.status;
            throw error;
        }

        console.log(`Password reset OTP sent to ${email}.`);
        console.log("Email ID:", result.id);
        return result;
    } catch (error) {
        console.error("Email API delivery failed:", {
            message: error.message,
            code: error.code,
            status: error.status,
        });
        throw error;
    }
};

module.exports = { sendPasswordResetOtp };
