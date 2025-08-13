const axios = require('axios');

module.exports = async function postToLinkedIn(text) {
  const url = 'https://api.linkedin.com/v2/ugcPosts';
  const payload = {
    author: process.env.LINKEDIN_AUTHOR_URN,
    lifecycleState: 'PUBLISHED',
    specificContent: {
      'com.linkedin.ugc.ShareContent': {
        shareCommentary: { text },
        shareMediaCategory: 'NONE',
      },
    },
    visibility: {
      'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
    },
  };

  try {
    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${process.env.LINKEDIN_ACCESS_TOKEN}`,
        'X-Restli-Protocol-Version': '2.0.0',
        'Content-Type': 'application/json',
      },
    });
    console.log('LinkedIn post successful');
  } catch (error) {
    console.error('LinkedIn post failed:', error.response?.data || error.message);
  }
};
