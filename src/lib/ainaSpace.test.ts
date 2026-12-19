import { describe, it, expect, vi, beforeEach } from "vitest";
// @ts-expect-error mòdul JS del servidor, sense tipus
import { ainaSpace, providerOrder, spaceEnabled, spaceUrl, parseSse } from "../../api/_aina_space.js";

describe("Space d'Aina (Matxa) per HTTP", () => {
  beforeEach(() => { vi.unstubAllGlobals(); });

  it("URL del Space a partir del nom", () => {
    expect(spaceUrl({})).toBe("https://projecte-aina-matxa-alvocat-tts-ca.hf.space");
    expect(spaceUrl({ AINA_SPACE: "Usuari/Meu_tts" })).toBe("https://usuari-meu-tts.hf.space");
  });

  it("llegeix l'esdeveniment complete del flux SSE", () => {
    expect(parseSse('event: generating\ndata: null\n\nevent: complete\ndata: [{"url":"https://x/a.wav"}]\n')).toEqual([{ url: "https://x/a.wav" }]);
    expect(() => parseSse("event: error\ndata: null\n")).toThrow(/aina-space/);
  });

  it("POST /gradio_api/call/predict amb l'ordre de paràmetres del Space i descarrega l'àudio", async () => {
    const calls: [string, RequestInit | undefined][] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      calls.push([url, init]);
      if (url.endsWith("/gradio_api/call/predict")) return new Response(JSON.stringify({ event_id: "e1" }));
      if (url.endsWith("/predict/e1")) return new Response('event: complete\ndata: [{"path":"/tmp/o.wav","url":"https://s/file=/tmp/o.wav"}]\n');
      return new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/wav" } });
    }));
    const out = await ainaSpace({}, "Bon dia", "quim", 1000);
    expect(JSON.parse(String(calls[0][1]?.body))).toEqual({ data: ["Bon dia", "balear", "quim", 0.2, 0.89] });
    expect(calls[2][0]).toBe("https://s/file=/tmp/o.wav");
    expect(out.type).toBe("audio/wav");
    expect(out.audio.length).toBe(3);
  });

  it("si tarda més del límit, falla perquè entri la reserva", async () => {
    vi.stubGlobal("fetch", vi.fn((_u: string, init?: RequestInit) => new Promise((_, rej) => init?.signal?.addEventListener("abort", () => rej(Object.assign(new Error("a"), { name: "AbortError" }))))));
    await expect(ainaSpace({}, "Hola", "olga", 30)).rejects.toThrow(/potser dorm/);
  });

  it("ordre de proveïdors", () => {
    expect(providerOrder(["space", "elevenlabs"], "olga")).toEqual(["space", "elevenlabs"]);
    expect(providerOrder(["space", "elevenlabs"], "eleven")).toEqual(["elevenlabs", "space"]);
    expect(spaceEnabled({ AINA_SPACE: "off" })).toBe(false);
  });
});
