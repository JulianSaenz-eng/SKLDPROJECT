import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

let cachedLogo: string | null = null;

type GeminiPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } };

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("GOOGLE_IMAGEN_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "GOOGLE_IMAGEN_API_KEY not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const { prompt, logoBase64 } = body;

    if (!prompt) {
      return new Response(JSON.stringify({ error: "prompt is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Cache logo from first request that includes it
    if (logoBase64 && !cachedLogo) {
      cachedLogo = logoBase64;
    }
    const logo = logoBase64 || cachedLogo;

    const requestParts: GeminiPart[] = [];
    if (logo) {
      requestParts.push({ text: "Reference: SKLD brand logo. Reproduce it exactly on the watch dial below 12 o'clock (all elements: diamond-crown icon + 'SKLD' text + katakana):" });
      requestParts.push({ inlineData: { mimeType: "image/png", data: logo } });
      requestParts.push({ text: prompt });
    } else {
      requestParts.push({ text: prompt });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: requestParts }],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"],
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return new Response(JSON.stringify({ error: errText }), {
        status: response.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const responseParts = data?.candidates?.[0]?.content?.parts ?? [];
    const imagePart = responseParts.find((p: { inlineData?: { mimeType: string; data: string } }) => p.inlineData);

    if (!imagePart?.inlineData?.data) {
      return new Response(JSON.stringify({ error: "No image returned", raw: data, parts: responseParts }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const mime = imagePart.inlineData.mimeType || "image/png";
    const imageUrl = `data:${mime};base64,${imagePart.inlineData.data}`;

    return new Response(JSON.stringify({ imageUrl }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
