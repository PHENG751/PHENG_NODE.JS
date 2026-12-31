const express = require('express');
const router = express.Router();
const axios = require('axios');


router.post('/sendMessage', async (req, res) => {
    try{
        const {fullname, email, position,description} = req.body;
        console.log("User recevice data.......")
        const message =`
        ============= USER INFIRMATION FORM ============
        1.Fullname      :<b><i>${fullname}</i></b>
        2.Emall         :<s>${email}</s>
        3.Position      :<u>${position}</u>
        4.Description   :<code>${description}</code>
        5.Open Link     :<a href="https://www.google.com/">Google</a>
============== END OF INFORMATION ==============
        `;
        const resonse = await axios.post(
             `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.CHAT_ID,
                text: message,
                parse_mode:"HTML"
            }
        );
        console.log(resonse.data);
        console.log("USER SEND TO TELEGRAM BOT SUCCESSFULLY");
        // return res.status(200).send('Message sent successfully');
    }
    catch(error){
        console.error('Error sending message:', error);
        // return res.status(502).send('Unable to send message');
    }
});

module.exports = router;
