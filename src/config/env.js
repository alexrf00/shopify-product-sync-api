require("dotenv").config();

const requiredEnvVars = [
    "SHOPIFY_STORE_DOMAIN",
    "SHOPIFY_ADMIN_ACCESS_TOKEN",
    "SHOPIFY_API_VERSION"
]

for(const variable of requiredEnvVars) {
    if(!process.env[variable]){
        throw new Error(`Missing required environment variable: ${envVar}`);
    }
}


module.exports = {
    port: process.env.PORT || 3000,
    shopify: {
        storeDomain: process.env.SHOPIFY_STORE_DOAMIN,
        accessToken: process.env.SHOPIFY_ADMIN_ACCESS_TOKEN,
        apiVersion: process.env.SHOPIFY_API_VERSION
    }
};