const cloudinary = require("cloudinary").v2;
const { config } = require("../config/config.js");

const configureCloudinary = () => {
    if (
        !config.cloudinaryCloudName ||
        !config.cloudinaryApiKey ||
        !config.cloudinaryApiSecret
    ) {
        throw new Error(
            "Cloudinary configuration is missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET."
        );
    }

    cloudinary.config({
        cloud_name: config.cloudinaryCloudName,
        api_key: config.cloudinaryApiKey,
        api_secret: config.cloudinaryApiSecret,
        secure: true,
    });
};

const uploadVideoToCloudinary = async filePath => {
    configureCloudinary();

    return cloudinary.uploader.upload_large(filePath, {
        folder: "studyhub/lessons",
        resource_type: "video",
    });
};

const deleteVideoFromCloudinary = async publicId => {
    if (!publicId) return;

    configureCloudinary();

    return cloudinary.uploader.destroy(publicId, {
        resource_type: "video",
    });
};

module.exports = { uploadVideoToCloudinary, deleteVideoFromCloudinary };
