/**
 * Same-origin Vercel proxy for the Floot-hosted FABLOCK AI backend.
 * Set FLOOT_BACKEND_URL in Vercel to the published Floot app origin,
 * for example: https://your-fablock-ai-project.floot.app
 * Never put HF_TOKEN in Vercel or browser code; it stays in Floot.
 */
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const backend = process.env.FLOOT_BACKEND_URL?.trim().replace(/\/$/, "");
  const proxySecret = process.env.FABLOCK_PROXY_SECRET;
  if (!backend || !/^https:\/\//i.test(backend)) {
    return res.status(503).json({ error: "FABLOCK AI backend is not configured. Add FLOOT_BACKEND_URL in Vercel project environment variables." });
  }
  if (!proxySecret) {
    return res.status(503).json({ error: "FABLOCK AI proxy is not configured. Add FABLOCK_PROXY_SECRET in Vercel project environment variables." });
  }

  try {
    const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
    const upstream = await fetch(`${backend}/_api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-fablock-proxy-secret": proxySecret },
      body,
      signal: AbortSignal.timeout(60000),
    });
    const responseText = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json; charset=utf-8");
    return res.send(responseText);
  } catch (error) {
    console.error("FABLOCK AI backend proxy failed:", error);
    return res.status(502).json({ error: "Could not reach the FABLOCK AI backend. Please try again." });
  }
}
