const {shopify} = require("../config/env")


const shopifyGraphqlUrl = `https://${shopify.storeDomain}/admin/api${shopify.apiVersion}/graphql.json`;

async function shopifyRequest(query, variables = {}){
    const response = await fetch(shopifyGraphqlUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Shopify-Access-Token" : shopify.accessToken
        },
        body: JSON.stringify({
            query,
            variables
        })
    })

    const data = await response.json();

    if(!response.ok){
        throw new  Error(
            `Shopify HTTP error: ${response.status} ${response.statusText}`
        );
    }

    if(data.errors){
        throw new Error(`Shopify GraphQL error: ${JSON.stringify(data.errors)}`);
    }

    return data.data;
}

async function getProducts(limit = 10){
    const query = `
        query GetProducts($first: Int!){
            products(first: $first){
                edges{
                    node{
                        id
                        title
                        handle
                        status
                        vendor
                        createdAt
                        updatedAt
                    }
                }
            }
        }
    `;
    const data = await shopifyRequest(query, {
        first: limit
    });

  return data.products.edges.map((edge) => edge.node);
}

async function createProduct(input) {
  const mutation = `
    mutation ProductCreate($product: ProductCreateInput!) {
      productCreate(product: $product) {
        product {
          id
          title
          handle
          status
          vendor
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyRequest(mutation, {
    product: input
  });

  const result = data.productCreate;

  if (result.userErrors && result.userErrors.length > 0) {
    const messages = result.userErrors
      .map((error) => error.message)
      .join(", ");

    throw new Error(`Shopify validation error: ${messages}`);
  }

  return result.product;
}

module.exports = {
  getProducts,
  createProduct
};