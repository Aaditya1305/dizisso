import { describe, expect, it } from "vitest";
import {
  generateCode,
  makeIdentity,
  normalizeCode,
  roomCrypto,
  seal,
  sharedKey,
  unseal,
} from "../../src/network/crypto";
describe("Criptografia de sala e canal individual", () => {
  it("gera códigos válidos e normaliza a entrada", () => {
    const codes = Array.from({ length: 100 }, generateCode);
    expect(new Set(codes).size).toBe(100);
    codes.forEach((c) => expect(c).toMatch(/^[A-HJ-NP-Z2-9]{8}$/));
    expect(normalizeCode(" abcd-2345 ")).toBe("ABCD2345");
  });
  it("um terceiro e outro código não conseguem ler o canal individual", async () => {
    const host = await makeIdentity(),
      a = await makeIdentity(),
      b = await makeIdentity();
    const hostA = await sharedKey(
      host.pair.privateKey,
      a.saved.publicKey,
      "ABCD2345",
    );
    const aHost = await sharedKey(
      a.pair.privateKey,
      host.saved.publicKey,
      "ABCD2345",
    );
    const bHost = await sharedKey(
      b.pair.privateKey,
      host.saved.publicKey,
      "ABCD2345",
    );
    const payload = await seal(hostA, { hand: [42, 89], vote: 3 }, "private-a");
    expect(await unseal(aHost, payload, "private-a")).toEqual({
      hand: [42, 89],
      vote: 3,
    });
    await expect(unseal(bHost, payload, "private-a")).rejects.toThrow();
    await expect(unseal(aHost, payload, "outro-topico")).rejects.toThrow();
  });
  it("altera IV a cada pacote e autentica os anúncios com o código da sala", async () => {
    const a = await roomCrypto("ABCD2345"),
      b = await roomCrypto("ZZZZ9999");
    const p = await seal(a.key, { hello: true }, a.topic);
    const q = await seal(a.key, { hello: true }, a.topic);
    expect(p.iv).not.toBe(q.iv);
    expect(a.topic).not.toContain("ABCD2345");
    await expect(unseal(b.key, p, a.topic)).rejects.toThrow();
    expect(await unseal(a.key, p, a.topic)).toEqual({ hello: true });
  });
  it("restaura a identidade do organizador após recarga", async () => {
    const original = await makeIdentity(),
      restored = await makeIdentity(original.saved),
      client = await makeIdentity();
    const a = await sharedKey(
        original.pair.privateKey,
        client.saved.publicKey,
        "ABCD2345",
      ),
      b = await sharedKey(
        restored.pair.privateKey,
        client.saved.publicKey,
        "ABCD2345",
      );
    const packet = await seal(a, { ok: 1 }, "restore");
    expect(await unseal(b, packet, "restore")).toEqual({ ok: 1 });
  });
});
