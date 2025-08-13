require('dotenv').config();
const cron = require('node-cron');
const postToTwitter = require('./twitter');
const postToLinkedIn = require('./linkedin');
const { generatePost } = require('./generatePost'); 
const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, 'post_log.txt');

function hasPostedBefore(text) {
  if (!fs.existsSync(LOG_FILE)) return false;
  const log = fs.readFileSync(LOG_FILE, 'utf8');
  return log.includes(text);
}

function logPost(text) {
  fs.appendFileSync(LOG_FILE, text + '\n', 'utf8');
}

cron.schedule('0 9 * * *', async () => {
  console.log('Generating and posting daily update...');
  const postText = await generatePost();

  if (postText && !hasPostedBefore(postText)) {
    await postToTwitter(postText);
    await postToLinkedIn(postText);
    logPost(postText);
  } else {
    console.log('Duplicate post detected or no content generated. Skipping...');
  }
});

(async () => {
  const post = await generatePost();
  console.log("Generated Post:\n", post);
  await postToTwitter(post);
})();