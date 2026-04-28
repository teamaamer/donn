import client from './client';
import {
  GET_ALL_COLLECTIONS_QUERY,
  GET_COLLECTION_QUERY,
  GET_PRODUCT_QUERY,
  GET_PRODUCTS_QUERY,
  CREATE_CART_MUTATION,
  ADD_TO_CART_MUTATION,
  UPDATE_CART_MUTATION,
  REMOVE_FROM_CART_MUTATION,
  GET_CART_QUERY,
} from './queries';
import type { ShopifyProduct, ShopifyCollection, ShopifyCart } from './types';
import type { Product } from '@/lib/products';

// Local frame/video assets keyed by Shopify product handle.
// These live in /public and are never fetched from Shopify.
const LOCAL_MEDIA: Record<string, { frames?: Product['frames']; video?: string }> = {
  'clay-wax':    { frames: { dir: '/frames/claymaskv',  count: 121, width: 720,  height: 1280 }, video: '/videos/claymaskv.mp4'  },
  'iron-gel':    { frames: { dir: '/frames/irongelv',   count: 121, width: 720,  height: 1280 }, video: '/videos/irongelv.mp4'   },
  'gold-gum':    { frames: { dir: '/frames/goldgum',    count: 121, width: 720,  height: 1280 }, video: '/videos/goldgum.mp4'    },
  'tayger-gum':  { frames: { dir: '/frames/taygergum',  count: 121, width: 720,  height: 1280 }, video: '/videos/taygergum.mp4'  },
  'hair-oil':    { frames: { dir: '/frames/hairoil',    count: 144, width: 720,  height: 1280 }, video: '/videos/hairoil.mp4'    },
  'shampoo':     { frames: { dir: '/frames/Shampoo',    count: 141, width: 1280, height: 720  }, video: '/videos/Shampoo.mp4'    },
  'face-mask':   { frames: { dir: '/frames/facemaskv',  count: 150, width: 720,  height: 1280 }, video: '/videos/facemaskv.mp4'  },
  'face-cream':  { },
  'beard-wash':  { frames: { dir: '/frames/beardwash',  count: 121, width: 720,  height: 1280 }, video: '/videos/beardwash.mp4'  },
  'body-wash':   { },
};

function metafield(
  metafields: ShopifyProduct['metafields'],
  key: string
): string | null {
  const found = metafields?.find((m) => m && m.key === key);
  return found?.value ?? null;
}

/** Map a Shopify product to the EL DON Product shape used throughout the site. */
export function shopifyProductToLocal(p: ShopifyProduct): Product {
  const mf = p.metafields ?? [];

  const benefitsRaw = metafield(mf, 'benefits');
  const benefits = benefitsRaw
    ? (JSON.parse(benefitsRaw) as string[])
    : [p.description];

  const highlights: Product['highlights'] = [];
  for (let i = 1; i <= 4; i++) {
    const label = metafield(mf, `highlight_${i}_label`);
    const value = metafield(mf, `highlight_${i}_value`);
    if (label && value) highlights.push({ label, value });
  }

  const localMedia = LOCAL_MEDIA[p.handle] ?? {};

  const firstVariant = p.variants.edges[0]?.node;
  const price = firstVariant
    ? parseFloat(firstVariant.price.amount)
    : parseFloat(p.priceRange.minVariantPrice.amount);

  const category =
    p.collections.edges[0]?.node.title ??
    p.tags[0] ??
    'Grooming';

  const image =
    p.images.edges[0]?.node.url ??
    `/images/products/${p.handle}.png`;

  return {
    id: p.handle,
    name: p.title,
    price,
    category,
    description: p.description,
    image,
    // Always use local assets — never Shopify-hosted for video/frames
    video: localMedia.video,
    frames: localMedia.frames,
    accent: '#C8A96A',
    tagline: metafield(mf, 'tagline') ?? p.title,
    statement: metafield(mf, 'statement') ?? p.description,
    benefits,
    usage: metafield(mf, 'usage') ?? '',
    highlights,
    // Shopify-specific extras
    shopifyId: p.id,
    variantId: firstVariant?.id,
    availableForSale: p.availableForSale,
  } as Product & { shopifyId: string; variantId?: string; availableForSale: boolean };
}

export async function getAllCollections(first = 10): Promise<ShopifyCollection[]> {
  try {
    const { data, errors } = await client.request(GET_ALL_COLLECTIONS_QUERY, {
      variables: { first },
    });
    if (errors?.graphQLErrors?.length) { console.error('Shopify errors:', errors); return []; }
    return data?.collections?.edges?.map((e: { node: ShopifyCollection }) => e.node) ?? [];
  } catch (err) {
    console.error('Error fetching collections:', err);
    return [];
  }
}

export async function getCollection(handle: string): Promise<ShopifyCollection | null> {
  try {
    const { data, errors } = await client.request(GET_COLLECTION_QUERY, {
      variables: { handle },
    });
    if (errors?.graphQLErrors?.length) { console.error('Shopify errors:', errors); return null; }
    return data?.collection ?? null;
  } catch (err) {
    console.error('Error fetching collection:', err);
    return null;
  }
}

export async function getProducts(query?: string, first = 20): Promise<ShopifyProduct[]> {
  try {
    const { data, errors } = await client.request(GET_PRODUCTS_QUERY, {
      variables: { first, query },
    });
    if (errors?.graphQLErrors?.length) { console.error('Shopify errors:', errors); return []; }
    return data?.products?.edges?.map((e: { node: ShopifyProduct }) => e.node) ?? [];
  } catch (err) {
    console.error('Error fetching products:', err);
    return [];
  }
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  try {
    const { data, errors } = await client.request(GET_PRODUCT_QUERY, {
      variables: { handle },
    });
    if (errors?.graphQLErrors?.length) { console.error('Shopify errors:', errors); return null; }
    return data?.product ?? null;
  } catch (err) {
    console.error('Error fetching product:', err);
    return null;
  }
}

export async function createCart(): Promise<ShopifyCart | null> {
  try {
    const { data, errors } = await client.request(CREATE_CART_MUTATION, {
      variables: { input: {} },
    });
    if (errors?.graphQLErrors?.length || data?.cartCreate?.userErrors?.length) {
      console.error('Shopify errors:', errors ?? data?.cartCreate?.userErrors);
      return null;
    }
    return data?.cartCreate?.cart ?? null;
  } catch (err) {
    console.error('Error creating cart:', err);
    return null;
  }
}

export async function addToCart(
  cartId: string,
  merchandiseId: string,
  quantity = 1
): Promise<ShopifyCart | null> {
  try {
    const { data, errors } = await client.request(ADD_TO_CART_MUTATION, {
      variables: { cartId, lines: [{ merchandiseId, quantity }] },
    });
    if (errors?.graphQLErrors?.length || data?.cartLinesAdd?.userErrors?.length) {
      console.error('Shopify errors:', errors ?? data?.cartLinesAdd?.userErrors);
      return null;
    }
    return data?.cartLinesAdd?.cart ?? null;
  } catch (err) {
    console.error('Error adding to cart:', err);
    return null;
  }
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart | null> {
  try {
    const { data, errors } = await client.request(UPDATE_CART_MUTATION, {
      variables: { cartId, lines: [{ id: lineId, quantity }] },
    });
    if (errors?.graphQLErrors?.length || data?.cartLinesUpdate?.userErrors?.length) {
      console.error('Shopify errors:', errors ?? data?.cartLinesUpdate?.userErrors);
      return null;
    }
    return data?.cartLinesUpdate?.cart ?? null;
  } catch (err) {
    console.error('Error updating cart:', err);
    return null;
  }
}

export async function removeFromCart(
  cartId: string,
  lineIds: string[]
): Promise<ShopifyCart | null> {
  try {
    const { data, errors } = await client.request(REMOVE_FROM_CART_MUTATION, {
      variables: { cartId, lineIds },
    });
    if (errors?.graphQLErrors?.length || data?.cartLinesRemove?.userErrors?.length) {
      console.error('Shopify errors:', errors ?? data?.cartLinesRemove?.userErrors);
      return null;
    }
    return data?.cartLinesRemove?.cart ?? null;
  } catch (err) {
    console.error('Error removing from cart:', err);
    return null;
  }
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  try {
    const { data, errors } = await client.request(GET_CART_QUERY, {
      variables: { cartId },
    });
    if (errors?.graphQLErrors?.length) { console.error('Shopify errors:', errors); return null; }
    return data?.cart ?? null;
  } catch (err) {
    console.error('Error fetching cart:', err);
    return null;
  }
}

export function formatPrice(amount: string, currencyCode = 'ILS'): string {
  const price = parseFloat(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}
