require("dotenv").config();
const axios = require("axios");
const path = require("path");
const fs = require("fs");
const Fromdata = require("form-data");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatId = process.env.CHAT_ID;

async function sendMultipleImages(chatId, images) {
    try{
        const form = new Fromdata();
        form.append("chat_id", chatId);
        form.append("caption", "ក្រុមហ៊ុនធានារ៉ាប់រងអាយុជីវិត សម្រាប់ប្រជាជនកម្ពុជា");

        const media = [];
        images.forEach((img, index) => {
            const fileName = `photo${index}`;
            media.push({
                type: "photo",
                media: `attach://${fileName}`,
            });
            form.append(fileName, fs.createReadStream(img));

        });
        form.append("media", JSON.stringify(media));
        const response = await axios.post(`${API}/sendMediaGroup`, form, {
            headers: form.getHeaders(),
        });
        const data = response.data;

        console.log("Multiple images sent successfully:");
    }catch(error){
        console.error("Error sending images:", error);
    }
}
const listimage=[
    path.join(__dirname, "PHOTO","1.jpg"),
    path.join(__dirname, "PHOTO","2.jpg"),
    path.join(__dirname, "PHOTO","3.jpg"),
];
sendMultipleImages(process.env.CHAT_ID, listimage);