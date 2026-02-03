import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") || "";
const RECIPIENT_EMAIL = Deno.env.get("RECIPIENT_EMAIL") || "edicionesgallito@gmail.com";

interface SecurityAlertData {
  email: string;
  success: boolean;
  ipAddress?: string;
  userAgent?: string;
  location?: string;
  timestamp: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { email, success, ipAddress, userAgent, location, timestamp }: SecurityAlertData = await req.json();

    if (!email || success === undefined) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const deviceInfo = userAgent ? userAgent.substring(0, 100) : "Desconocido";
    const locationInfo = location || "Ubicación no disponible";
    const alertType = success ? "ACCESO EXITOSO" : "INTENTO FALLIDO";
    const alertColor = success ? "#10b981" : "#ef4444";
    const alertIcon = success ? "✓" : "⚠";

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: ${alertColor};
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              background: #f9fafb;
              padding: 30px;
              border: 1px solid #e5e7eb;
              border-top: none;
              border-radius: 0 0 8px 8px;
            }
            .alert-badge {
              display: inline-block;
              background: ${alertColor};
              color: white;
              padding: 8px 16px;
              border-radius: 20px;
              font-weight: bold;
              margin-bottom: 20px;
            }
            .info-row {
              margin: 15px 0;
              padding: 12px;
              background: white;
              border-radius: 6px;
              border-left: 4px solid ${alertColor};
            }
            .info-label {
              font-weight: bold;
              color: #6b7280;
              font-size: 12px;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .info-value {
              color: #1f2937;
              font-size: 14px;
            }
            .footer {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #e5e7eb;
              text-align: center;
              color: #6b7280;
              font-size: 12px;
            }
            .warning-box {
              background: #fef3c7;
              border: 2px solid #fbbf24;
              border-radius: 8px;
              padding: 16px;
              margin-top: 20px;
            }
            .warning-box p {
              margin: 0;
              color: #92400e;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${alertIcon} Alerta de Seguridad - Ediciones Gallito</h1>
          </div>
          <div class="content">
            <div class="alert-badge">
              ${alertType}
            </div>

            <p style="font-size: 16px; margin-bottom: 20px;">
              Se ha detectado ${success ? 'un inicio de sesión exitoso' : 'un intento de inicio de sesión'} en tu panel de administración.
            </p>

            <div class="info-row">
              <div class="info-label">Correo Electrónico</div>
              <div class="info-value">${email}</div>
            </div>

            <div class="info-row">
              <div class="info-label">Fecha y Hora</div>
              <div class="info-value">${new Date(timestamp).toLocaleString('es-ES', {
                dateStyle: 'full',
                timeStyle: 'long',
                timeZone: 'America/Mexico_City'
              })}</div>
            </div>

            ${ipAddress ? `
            <div class="info-row">
              <div class="info-label">Dirección IP</div>
              <div class="info-value">${ipAddress}</div>
            </div>
            ` : ''}

            <div class="info-row">
              <div class="info-label">Dispositivo / Navegador</div>
              <div class="info-value">${deviceInfo}</div>
            </div>

            <div class="info-row">
              <div class="info-label">Ubicación Aproximada</div>
              <div class="info-value">${locationInfo}</div>
            </div>

            ${!success ? `
            <div class="warning-box">
              <p><strong>⚠ Atención:</strong> Si no reconoces este intento de acceso, considera cambiar tu contraseña inmediatamente para proteger tu cuenta.</p>
            </div>
            ` : `
            <div class="warning-box" style="background: #dbeafe; border-color: #3b82f6;">
              <p style="color: #1e40af;"><strong>ℹ Información:</strong> Si no fuiste tú quien inició sesión, cambia tu contraseña de inmediato y revisa la actividad de tu cuenta.</p>
            </div>
            `}
          </div>

          <div class="footer">
            <p>Este es un correo automático de seguridad de Ediciones Gallito</p>
            <p>Si tienes alguna pregunta, contacta al administrador del sistema</p>
          </div>
        </body>
      </html>
    `;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Ediciones Gallito Security <onboarding@resend.dev>",
        to: [RECIPIENT_EMAIL],
        subject: `🔐 ${alertType} - Panel de Administración`,
        html: emailHtml,
      }),
    });

    if (!resendResponse.ok) {
      const error = await resendResponse.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const result = await resendResponse.json();

    return new Response(
      JSON.stringify({ success: true, messageId: result.id }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error sending security alert:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to send security alert",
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
