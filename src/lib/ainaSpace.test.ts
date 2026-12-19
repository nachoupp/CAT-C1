import { describe, it, expect, vi, beforeEach } from "vitest";

const predict = vi.fn();
vi.mock("@gradio/client", () => ({ Client: { connect: vi.fn(async () => ({ predict })) } }));
// @ts-expect-error mòdul JS del servidor, sense tipus
import { ainaSpace, providerOrder, spaceEnabled } from "../../api/_aina_space.js";

describe("Space d'Aina (Matxa)", () => {
  beforeEach(() => { predict.mockReset(); vi.unstubAllGlobals(); });

  it("crida /predict amb els paràmetres del Space i descarrega l'àudio", async () => {
    predict.mockResolvedValue({ data: [{ url: "https://space/file=out.wav" }] });
    vi.stubGlobal("fetch", vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/wav" } })));
    const out = await ainaSpace({}, "Bon dia", "quim", 1000);
    expect(predict).toHaveBeenCalledWith("/predict", { text: "Bon dia", accent: "balear", spk_name: "quim", temperature: 0.2, length_scale: 0.89 });
    expect(out.type).toBe("audio/wav");
    expect(out.audio.length).toBe(3);
  });

  it("si el Space tarda més del límit, falla perquè entri la reserva", async () => {
    predict.mockImplementation(() => new Promise(() => undefined));
    await expect(ainaSpace({}, "Hola", "olga", 50)).rejects.toThrow(/aina-space/);
  });

  it("ordre: veu «eleven» posa ElevenLabs primer; si no, Aina primer", () => {
    expect(providerOrder(["space", "elevenlabs"], "olga")).toEqual(["space", "elevenlabs"]);
    expect(providerOrder(["space", "elevenlabs"], "eleven")).toEqual(["elevenlabs", "space"]);
    expect(spaceEnabled({ AINA_SPACE: "off" })).toBe(false);
    expect(spaceEnabled({})).toBe(true);
  });
});
