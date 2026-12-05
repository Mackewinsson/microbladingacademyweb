export function getFlowConfig() {
  return {
    apiKey: process.env.FLOW_API_KEY,
    secretKey: process.env.FLOW_SECRET_KEY,
    apiURL: process.env.FLOW_API_URL,
    baseURL: process.env.FLOW_BASE_URL,
  };
}