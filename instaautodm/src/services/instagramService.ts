import axios from "axios";

const INSTAGRAM_API_BASE = "https://graph.facebook.com/v19.0";

export async function getInstagramAuthUrl(clientId: string, redirectUri: string) {
  const scope = [
    "instagram_basic",
    "instagram_manage_messages",
    "instagram_manage_comments",
    "pages_show_list",
    "pages_manage_metadata"
  ].join(",");
  
  return `https://www.facebook.com/v19.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code`;
}

export async function exchangeCodeForToken(clientId: string, clientSecret: string, redirectUri: string, code: string) {
  const response = await axios.get(`${INSTAGRAM_API_BASE}/oauth/access_token`, {
    params: {
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      code: code
    }
  });
  return response.data;
}

export async function getInstagramAccountInfo(accessToken: string) {
  const response = await axios.get(`${INSTAGRAM_API_BASE}/me`, {
    params: {
      fields: "id,name,accounts{id,name,instagram_business_account}",
      access_token: accessToken
    }
  });
  return response.data;
}

export async function sendInstagramMessage(recipientId: string, message: string, accessToken: string) {
  const response = await axios.post(`${INSTAGRAM_API_BASE}/me/messages`, {
    recipient: { id: recipientId },
    message: { text: message }
  }, {
    params: { access_token: accessToken }
  });
  return response.data;
}
