const { uploadFile } = require("./imagekitService");

async function saveVideo(file, fileName) {
  try {
    const result = await uploadFile(file, fileName);
    return result.url;
  } catch (err) {
    console.error("Storage Service error:", err);
    throw err;
  }
}

module.exports = {
  uploadFile, // ✅ now available if you call it directly
  saveVideo,  // ✅ recommended helper
};
