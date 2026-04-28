export const PRODUCT_FRAGMENT = `
  fragment ProductFragment on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    tags
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    images(first: 10) {
      edges {
        node { url altText width height }
      }
    }
    variants(first: 50) {
      edges {
        node {
          id
          title
          availableForSale
          quantityAvailable
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
          image { url altText width height }
        }
      }
    }
    collections(first: 5) {
      edges {
        node { handle title }
      }
    }
    metafields(identifiers: [
      {namespace: "custom", key: "tagline"},
      {namespace: "custom", key: "statement"},
      {namespace: "custom", key: "benefits"},
      {namespace: "custom", key: "usage"},
      {namespace: "custom", key: "accent"},
      {namespace: "custom", key: "video"},
      {namespace: "custom", key: "frames_dir"},
      {namespace: "custom", key: "frames_count"},
      {namespace: "custom", key: "frames_width"},
      {namespace: "custom", key: "frames_height"},
      {namespace: "custom", key: "highlight_1_label"},
      {namespace: "custom", key: "highlight_1_value"},
      {namespace: "custom", key: "highlight_2_label"},
      {namespace: "custom", key: "highlight_2_value"},
      {namespace: "custom", key: "highlight_3_label"},
      {namespace: "custom", key: "highlight_3_value"},
      {namespace: "custom", key: "highlight_4_label"},
      {namespace: "custom", key: "highlight_4_value"}
    ]) {
      key
      value
      namespace
    }
  }
`;

export const COLLECTION_FRAGMENT = `
  fragment CollectionFragment on Collection {
    id
    handle
    title
    description
    image { url altText width height }
  }
`;

export const CART_FRAGMENT = `
  fragment CartFragment on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              title
              product {
                id
                handle
                title
                featuredImage { url altText }
              }
              price { amount currencyCode }
              selectedOptions { name value }
            }
          }
          cost {
            totalAmount { amount currencyCode }
          }
        }
      }
    }
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
    }
  }
`;

export const GET_ALL_COLLECTIONS_QUERY = `
  query GetAllCollections($first: Int = 10) {
    collections(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          image { url altText }
        }
      }
    }
  }
`;

export const GET_COLLECTION_QUERY = `
  ${COLLECTION_FRAGMENT}
  ${PRODUCT_FRAGMENT}
  query getCollection($handle: String!, $first: Int = 24) {
    collection(handle: $handle) {
      ...CollectionFragment
      products(first: $first) {
        edges { node { ...ProductFragment } }
      }
    }
  }
`;

export const GET_PRODUCT_QUERY = `
  ${PRODUCT_FRAGMENT}
  query getProduct($handle: String!) {
    product(handle: $handle) {
      ...ProductFragment
    }
  }
`;

export const GET_PRODUCTS_QUERY = `
  ${PRODUCT_FRAGMENT}
  query getProducts($first: Int = 20, $query: String) {
    products(first: $first, query: $query) {
      edges { node { ...ProductFragment } }
    }
  }
`;

export const CREATE_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation createCart($input: CartInput!) {
    cartCreate(input: $input) {
      cart { ...CartFragment }
      userErrors { field message }
    }
  }
`;

export const ADD_TO_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation addToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
      userErrors { field message }
    }
  }
`;

export const UPDATE_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation updateCart($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
      userErrors { field message }
    }
  }
`;

export const REMOVE_FROM_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation removeFromCart($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFragment }
      userErrors { field message }
    }
  }
`;

export const GET_CART_QUERY = `
  ${CART_FRAGMENT}
  query getCart($cartId: ID!) {
    cart(id: $cartId) { ...CartFragment }
  }
`;
