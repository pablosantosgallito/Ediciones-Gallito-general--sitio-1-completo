import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ClientInfo {
  ipAddress: string;
  userAgent: string;
  location: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const ipAddress = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
                     req.headers.get("x-real-ip") ||
                     "IP no disponible";

    const userAgent = req.headers.get("user-agent") || "User agent desconocido";

    let location = "Ubicación no disponible";

    if (ipAddress && ipAddress !== "IP no disponible") {
      try {
        const geoResponse = await fetch(`http://ip-api.com/json/${ipAddress}?fields=status,country,regionName,city`);

        if (geoResponse.ok) {
          const geoData = await geoResponse.json();

          if (geoData.status === "success") {
            const parts = [];
            if (geoData.city) parts.push(geoData.city);
            if (geoData.regionName) parts.push(geoData.regionName);
            if (geoData.country) parts.push(geoData.country);

            if (parts.length > 0) {
              location = parts.join(", ");
            }
          }
        }
      } catch (geoError) {
        console.error("Error fetching geolocation:", geoError);
      }
    }

    const clientInfo: ClientInfo = {
      ipAddress,
      userAgent,
      location
    };

    return new Response(
      JSON.stringify(clientInfo),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error getting client info:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to get client info",
        details: error instanceof Error ? error.message : "Unknown error"
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
