  require("dotenv").config();
  const axios = require("axios");
  const Fromdata = require("form-data");
  const fs = require("fs");
  const path = require("path");
  const API=`https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
  const chatId = process.env.CHAT_ID;

  async function sendOneImage(imagePath) {
    try{
        const form = new Fromdata();
        form.append("chat_id", chatId);
        form.append("photo", fs.createReadStream(imagePath));
        form.append("caption", "ក្រុមហ៊ុនធានារ៉ាប់រងអាយុជីវិត សម្រាប់ប្រជាជនកម្ពុជា");
        const response = await axios.post
            (`${API}/sendPhoto`, form, {
                headers: form.getHeaders(),
            });
        const data = response.data;
        console.log("Image sent successfully:");  
    }
    catch(error){
        console.error("Error sending image:", error);
    }
  } 

  const listimage=path.join(__dirname, "PHOTO","1.jpg");
  if(!fs.existsSync(listimage)){
    console.log("Image not found!");
  }else{
    sendOneImage(listimage);
  }