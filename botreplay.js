    
require("dotenv").config();
const axios = require("axios");
const API_URL = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;
const runBotReplay = async()=>{

    try{
        const response = await axios.get(API_URL + "/getUpdates", {
            params:{timeout: 30, offset},
        });
        for(let u of response.data.result){ 
            offset = u.update_id + 1;

            if(u.message?.text){
                const chatId = u.message.chat.id;
                let replay = "I don't understand your message.";
                const text = u.message?.text.toLowerCase();
                if(text=="hello") replay = "Hello! How can I assist you today?";
                else if(text=="how are you?" || text=="how are you" || text=="how are you ?") replay = "I'm fine, thank you!";
                else if(text=="what is your name?" || text=="what is your name" || text=="what is your name ?") replay = "I'm BOT telegram";
                else if(text=="where are you study?" || text=="where are you study" || text=="where are you study ?") 
                    replay = "I am studying at the SETEC INSTITUTE.";

                const data = await axios.post(API_URL + "/sendMessage", {
                    chat_id: chatId,
                    text: replay,
                });
            }                     
        }
    }catch (error) {
        console.error("Error connecting to Telegram BOT: ", error);
    }
    setTimeout(runBotReplay, 1000);
}
runBotReplay();