/**
 * Builds a Thai QR / PromptPay payload with an amount, from the static QR
 * payload in site.ts. Runs in the browser; no payment provider, no fees.
 * Format: EMVCo merchant-presented QR (tag-length-value), CRC16-CCITT.
 */

type Field = { tag: string; value: string };

function parse(payload: string): Field[] {
  const fields: Field[] = [];
  let i = 0;
  while (i < payload.length) {
    const tag = payload.slice(i, i + 2);
    const len = Number(payload.slice(i + 2, i + 4));
    fields.push({ tag, value: payload.slice(i + 4, i + 4 + len) });
    i += 4 + len;
  }
  return fields;
}

const tlv = ({ tag, value }: Field) => tag + String(value.length).padStart(2, "0") + value;

export function crc16(data: string): string {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** True if the payload's CRC matches its content. */
export function isValidPayload(payload: string): boolean {
  return crc16(payload.slice(0, -4)) === payload.slice(-4);
}

/** Returns the payload with the given amount (THB) as a one-time (dynamic) QR. */
export function withAmount(staticPayload: string, amount: number): string {
  const fields = parse(staticPayload).filter((f) => f.tag !== "54" && f.tag !== "63");
  const out = fields.map((f) => (f.tag === "01" ? { tag: "01", value: "12" } : f));
  out.push({ tag: "54", value: amount.toFixed(2) });
  out.sort((a, b) => Number(a.tag) - Number(b.tag));
  const body = out.map(tlv).join("") + "6304";
  return body + crc16(body);
}
