import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const blockedPatterns = [
  /\b(child|children|minor|underage|kid|kids|loli|shota)\b.{0,80}\b(nude|naked|sex|sexual|erotic|porn|fetish)\b/i,
  /\b(nude|naked|sex|sexual|erotic|porn|fetish)\b.{0,80}\b(child|children|minor|underage|kid|kids|loli|shota)\b/i
];

export async function POST(request: NextRequest) {
  try {
    const { prompt, style, ratio } = await request.json();

    if (typeof prompt !== "string" || prompt.trim().length < 4 || prompt.length > 1800) {
      return NextResponse.json({ error: "Prompt inválido. Use entre 4 e 1800 caracteres." }, { status: 400 });
    }

    if (blockedPatterns.some(pattern => pattern.test(prompt))) {
      return NextResponse.json({ error: "Esse pedido não pode ser processado. Altere a descrição para um conteúdo seguro." }, { status: 400 });
    }

    const endpoint = process.env.IMAGE_PROVIDER_URL;
    const token = process.env.IMAGE_PROVIDER_TOKEN;
    if (!endpoint || !token) {
      return NextResponse.json({
        error: "O provedor ainda não foi configurado. Preencha IMAGE_PROVIDER_URL e IMAGE_PROVIDER_TOKEN no ambiente."
      }, { status: 503 });
    }

    const finalPrompt = `${prompt.trim()}\nVisual style: ${String(style || "Realista")}. Aspect ratio: ${String(ratio || "1:1")}.`;
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...(process.env.IMAGE_MODEL ? { model: process.env.IMAGE_MODEL } : {}),
        prompt: finalPrompt,
        n: 1,
        size: "1024x1024"
      }),
      cache: "no-store"
    });

    const payload = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      const message = payload?.error?.message || payload?.message || "O provedor recusou a solicitação.";
      return NextResponse.json({ error: String(message).slice(0, 300) }, { status: 502 });
    }

    const item = payload?.data?.[0];
    const image = item?.url || (item?.b64_json ? `data:image/png;base64,${item.b64_json}` : null);
    if (typeof image !== "string") {
      return NextResponse.json({ error: "Resposta do provedor sem imagem. Verifique se o endpoint usa o formato de Images API compatível." }, { status: 502 });
    }

    return NextResponse.json({ image });
  } catch {
    return NextResponse.json({ error: "Falha ao processar a solicitação." }, { status: 500 });
  }
}
