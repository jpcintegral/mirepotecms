// src/utils/sendPushNotification.js
const axios = require("axios");

module.exports = async function sendPushNotification(token, { title, body }) {
  try {
    await axios.post("https://exp.host/--/api/v2/push/send", {
      to: token,
      sound: "default",
      title,
      body,
    });
  } catch (error) {
    console.error("Error enviando push:", error);
  }
};
