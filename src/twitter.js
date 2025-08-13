const { TwitterApi } = require('twitter-api-v2');

const client = new TwitterApi({
  appKey: process.env.TWITTER_APP_KEY,
  appSecret: process.env.TWITTER_APP_SECRET,
  accessToken: process.env.TWITTER_ACCESS_TOKEN,
  accessSecret: process.env.TWITTER_ACCESS_SECRET,
});

module.exports = async function postToTwitter(text) {
  try {
    const response = await client.v2.tweet(text);
    console.log("✅ Tweet posted:", response);
  } catch (error) {
    console.error("❌ Twitter post failed:", error);
  }
};