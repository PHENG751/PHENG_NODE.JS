require("dotenv").config();
const axios=require("axios");
const { parse } = require("dotenv");

// check on file .env correct>
if(process.env.CHAT_ID || process.env.BOT_TOKEN){
    console.log("File env loaded chatid & bottoken successfully ");
    console.log("1.CAHT_ID : " , process.env.CHAT_ID);
    console.log("1.BOT_TOKEN : " , process.env.BOT_TOKEN);

}else{
    console.log("Error loaded env file! , please check agai..")
}

// Create a function getTelegramBot() => access username bot
async function getTelegramBot() {
    try {
        const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
        const productid=1,productname="coca cola",price=100,quantity=10,description="Add to card ",create="2024-06-01";
        const amount=price*quantity;
        const formatid= productid.toString().padStart(3,0);
        const USDollar = new Intl.NumberFormat("en-US",{
            style: "currency",
            currency: "USD"
        });
        const message = `
        <b>==== PRODUCT INFORMATION ====</b>

        1.PRODUCT ID    : ${formatid}
        2.PRODUCT NAME  : <b>${productname}</b>
        3.PRICE         : <u>${USDollar.format(price)}</u>
        4.QUANTITY      : <s>${quantity} Units</s>
        5.AMOUNT        : <i>${USDollar.format(amount)}</i>
        6.DESCRIPTION   : <a href="http://coca-cola.com/">${description}</a>    
        7.CREATED DATE  : <code>${create}</code>   

<b><i> ====== END OD PRODUCT ======</i></b>
        `
        await axios.post(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, 
            {
                chat_id: process.env.CHAT_ID,
                text: message,
                parse_mode:"HTML"
            }
    ).then((res) => {
        console.log("Message sent successfully to Telegram BOT");
    });

        if(response.data.ok){
            console.log();
            console.log("Node JS Connection to Telegram BOT successful");
            console.log("BOT USERNAME : ", response.data.result.username);
        }
        
    } catch (error) {
        console.error("Error connecting to Telegram BOT: ", error.message);
    }
}

// call function getTelegramBot() to check bot username
getTelegramBot();
