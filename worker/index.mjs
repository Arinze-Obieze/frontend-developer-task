import app from "../.open-next/worker.js";

const EDGE_CACHE_HEADER = "x-cache-status";
const EDGE_CACHE_CONTROL = "public, s-maxage=300, stale-while-revalidate=60";

function isListingDocumentRequest(request) {
  if (!["GET", "HEAD"].includes(request.method)) {
    return false;
  }

  const url = new URL(request.url);

  if (url.pathname !== "/") {
    return false;
  }

  if (request.headers.has("rsc")) {
    return false;
  }

  if (request.headers.has("next-router-prefetch")) {
    return false;
  }

  if (request.headers.get("purpose") === "prefetch") {
    return false;
  }

  const destination = request.headers.get("sec-fetch-dest");

  if (destination && destination !== "document" && destination !== "empty") {
    return false;
  }

  const accept = request.headers.get("accept") ?? "";

  return (
    accept.includes("text/html") ||
    accept.includes("*/*") ||
    accept.length === 0
  );
}

function canCacheResponse(response) {
  if (!response.ok) {
    return false;
  }

  if (response.headers.has("set-cookie")) {
    return false;
  }

  return true;
}

function withCacheHeaders(response, value) {
  const headers = new Headers(response.headers);
  headers.set(EDGE_CACHE_HEADER, value);
  headers.set("Cache-Control", EDGE_CACHE_CONTROL);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const worker = {
  async fetch(request, env, ctx) {
    if (!isListingDocumentRequest(request)) {
      return app.fetch(request, env, ctx);
    }

    const cacheKey = new Request(request.url, {
      method: "GET",
      headers: {
        accept: "text/html",
      },
    });

    const cachedResponse = await caches.default.match(cacheKey);

    if (cachedResponse) {
      return withCacheHeaders(cachedResponse, "HIT");
    }

    const originResponse = await app.fetch(request, env, ctx);
    const response = withCacheHeaders(originResponse, "MISS");

    if (canCacheResponse(originResponse)) {
      ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
    }

    return response;
  },
};

export default worker;
