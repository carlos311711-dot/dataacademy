import type { APIRoute } from "astro";
import { GOOGLE_SCRIPT_URL, SITUATION_OPTIONS } from "../../data/recursos";
import { SQL_LEAD_SITUATIONS } from "../../data/sqlChuletas";

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SITUATIONS = new Set<string>([
  ...SITUATION_OPTIONS,
  ...SQL_LEAD_SITUATIONS,
]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export const POST: APIRoute = async ({ request }) => {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const nombre = String(raw?.nombre ?? "").trim().slice(0, 120);
  const correo = String(raw?.correo ?? "").trim().slice(0, 160);
  const situacion = String(raw?.situacion ?? "").trim();
  const recurso = String(raw?.recurso ?? "").trim().slice(0, 120) || "Recurso Gratuito";
  const tool = String(raw?.tool ?? "").trim().slice(0, 40) || "";
  const materialUrl = String(raw?.materialUrl ?? "").trim().slice(0, 300) || "";
  const origen = String(raw?.origen ?? "").trim().slice(0, 120) || "/recursos";

  if (!nombre || nombre.length < 2) {
    return json({ ok: false, error: "invalid_nombre" }, 400);
  }
  if (!EMAIL_RE.test(correo)) {
    return json({ ok: false, error: "invalid_correo" }, 400);
  }
  if (!ALLOWED_SITUATIONS.has(situacion)) {
    return json({ ok: false, error: "invalid_situacion" }, 400);
  }

  const fechaHora = new Date().toLocaleString("es-PE", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const payload = {
    nombre,
    telefono: "",
    correo,
    curso: `Recurso: ${recurso}`,
    preferencia: origen.includes("sql-interactivo") ? "Laboratorio SQL Interactivo" : "Recursos Gratuitos",
    horario: "",
    nivel: situacion,
    estado: "Nuevo",
    notas: `Registro desde ${origen}`,
    tool,
    materialUrl,
    fechaHora,
  };

  const targetBase =
    import.meta.env?.LEADS_GOOGLE_SCRIPT_URL ||
    process.env.LEADS_GOOGLE_SCRIPT_URL ||
    GOOGLE_SCRIPT_URL;

  let forwarded = false;
  try {
    const params = new URLSearchParams(payload);
    const res = await fetch(`${targetBase}?${params.toString()}`, {
      method: "POST",
      headers: { "content-type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6_000),
    });
    forwarded = res.ok || res.type === "opaqueredirect";
  } catch (err) {
    console.error("Error reenviando lead de recursos a Google Script:", err);
  }

  return json({ ok: true, forwarded });
};
