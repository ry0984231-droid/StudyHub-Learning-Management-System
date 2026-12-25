const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const { healthRouter } = require("./server/routes/healthRoutes.js");
const { authRouter } = require("./server/routes/authRoutes.js");
const { courseRouter } = require("./server/routes/courseRoutes.js");
const { lessonRouter } = require("./server/routes/lessonRoutes.js");
const { enrollmentRouter } = require("./server/routes/enrollmentRoutes.js");
const { quizRouter } = require("./server/routes/quizRoutes.js");
const { paymentRouter } = require("./server/routes/paymentRoutes.js");
const { certificateRouter } = require("./server/routes/certificateRoutes.js");
const { reviewRouter } = require("./server/routes/reviewRoutes.js");
const { wishlistRouter } = require("./server/routes/wishlistRoutes.js");
const { notificationRouter } = require("./server/routes/notificationRoutes.js");
const { instructorRouter } = require("./server/routes/instructorRoutes.js");
const { adminRouter } = require("./server/routes/adminRoutes.js");
const { contactRouter } = require("./server/routes/contactRoutes.js");
const { config } = require("./server/config/config.js");
const { db } = require("./server/db/store.js");
const { errorHandler,
    notFound, } = require("./server/middleware/errorHandler.js");

async function startServer() {
    if (
        !config.jwtSecret ||
        config.jwtSecret.length < 32
    ) {
        throw new Error(
            "JWT_SECRET must be set to a random value of at least 32 characters."
        );
    }

    await db.connect();

    const app = express();
    const PORT = config.port;

    app.disable("x-powered-by");

    // Security headers
    const defaultCspDirectives = helmet.contentSecurityPolicy.getDefaultDirectives();
    app.use(
        helmet({
            contentSecurityPolicy:
                config.nodeEnv === "production"
                    ? {
                        directives: {
                            ...defaultCspDirectives,
                            "script-src": [
                                ...defaultCspDirectives["script-src"],
                                "https://accounts.google.com/gsi/client",
                            ],
                            "connect-src": [
                                ...(defaultCspDirectives["connect-src"] || ["'self'"]),
                                "https://accounts.google.com/gsi/",
                            ],
                            "frame-src": [
                                "'self'",
                                "https://accounts.google.com/gsi/",
                            ],
                        },
                    }
                    : false,
        })
    );

    // CORS
    const allowedOrigins = [
        config.clientUrl,
        "http://localhost:5173",
    ].filter(Boolean);

    app.use(
        cors({
            origin(origin, callback) {
                // Allow requests without Origin header
                // such as Postman/server-to-server requests
                if (!origin) {
                    return callback(null, true);
                }

                if (allowedOrigins.includes(origin)) {
                    return callback(null, true);
                }

                console.error(
                    `CORS blocked origin: ${origin}`
                );

                return callback(
                    new Error("Not allowed by CORS")
                );
            },
            credentials: true,
        })
    );

    // Rate limiting for API
    app.use(
        "/api",
        rateLimit({
            windowMs: 15 * 60 * 1000,
            limit: 300,
            standardHeaders: "draft-8",
            legacyHeaders: false,
            message: {
                success: false,
                message:
                    "Too many API requests. Please try again later.",
            },
        })
    );

    // Body parsers
    app.use(
        express.json({
            limit: "1mb",
        })
    );

    app.use(
        express.urlencoded({
            extended: true,
            limit: "15mb",
        })
    );

    // API health check
    app.get("/", (_req, res) => {
        res.status(200).json({
            success: true,
            message: "StudyHub API is running",
        });
    });

    // Google OAuth client IDs are public identifiers used by the browser GIS SDK.
    app.get("/api/config/google", (_req, res) => {
        res.json({ clientId: config.googleClientId });
    });

    // API routes
    app.use("/api", healthRouter);
    app.use("/api", authRouter);
    app.use("/api", courseRouter);
    app.use("/api", lessonRouter);
    app.use("/api", enrollmentRouter);
    app.use("/api", quizRouter);
    app.use("/api", paymentRouter);
    app.use("/api", certificateRouter);
    app.use("/api", reviewRouter);
    app.use("/api", wishlistRouter);
    app.use("/api", notificationRouter);
    app.use("/api", instructorRouter);
    app.use("/api", adminRouter);
    app.use("/api", contactRouter);

    // 404 handler
    app.use(notFound);

    // Error handler
    app.use(errorHandler);

    // Start server
    const server = app.listen(
        PORT,
        "0.0.0.0",
        () => {
            console.log(
                `StudyHub Server running on http://0.0.0.0:${PORT}`
            );

            console.log(
                `Client URL: ${config.clientUrl}`
            );

            console.log(
                "Uploaded videos are delivered through enrollment-checked lesson endpoints."
            );
        }
    );

    // Graceful shutdown
    const shutdown = async () => {
        console.log(
            "\nShutting down StudyHub server..."
        );

        server.close();

        await db.close();

        process.exit(0);
    };

    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
}

startServer().catch((err) => {
    console.error(
        "Failed to start StudyHub server:",
        err
    );

    process.exitCode = 1;
});
