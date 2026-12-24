import { agentTools, validToolArgs } from "@/lib/agent-content";

const protocolVersion = "2025-06-18";
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const json = (body: unknown, status = 200) => Response.json(body, { status, headers });

export function GET() {
  return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && !["https://aw-re.com", "https://www.aw-re.com", new URL(request.url).origin].includes(origin)) {
    return json({ error: "Origin not allowed" }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Expected application/json" }, 415);
  }
  if (Number(request.headers.get("content-length")) > 16384) return json({ error: "Request too large" }, 413);
  let rpc: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing body");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return json({ error: "Request too large" }, 413);
      }
      chunks.push(value);
    }
    rpc = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }
  const fail = (code: number, message: string, status = 200) =>
    json({ jsonrpc: "2.0", id: rpc?.id ?? null, error: { code, message } }, status);
  if (!rpc || Array.isArray(rpc) || rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string") {
    return fail(-32600, "Invalid Request", 400);
  }
  if (!Object.prototype.hasOwnProperty.call(rpc, "id")) return new Response(null, { status: 202, headers });
  const reply = (result: unknown) => json({ jsonrpc: "2.0", id: rpc.id, result });
  switch (rpc.method) {
    case "initialize":
      return reply({ protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "aw-re-tech", version: "1.0.0" } });
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: agentTools.map(({ name, description, inputSchema }) => ({
        name, description, inputSchema, annotations: { readOnlyHint: true },
      })) });
    case "tools/call": {
      const params = rpc.params as { name?: unknown; arguments?: unknown } | undefined;
      const tool = agentTools.find((item) => item.name === params?.name);
      const args = params?.arguments ?? {};
      if (!tool || !validToolArgs(args)) return fail(-32602, "Invalid tool arguments");
      return reply({ content: [{ type: "text", text: JSON.stringify(tool.execute(args.locale ?? "en")) }] });
    }
    default:
      return fail(-32601, "Method not found");
  }
}
