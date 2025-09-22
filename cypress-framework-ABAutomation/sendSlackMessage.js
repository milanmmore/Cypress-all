
const axios = require('axios');

const webhookUrl = 'https://app.slack.com/client/T08UE7ZTSNM/C08UE82PTKK';

const sendSlackMessage = async (message) => {
  try {
    const response = await axios.post(webhookUrl, {
      text: message,
    });

    if (response.status === 200) {
      console.log('Message sent to Slack successfully');
    } else {
      console.error('Failed to send message to Slack:', response.statusText);
    }
  } catch (error) {
    console.error('Error sending message to Slack:', error.message);
  } 
};

module.exports = sendSlackMessage;


