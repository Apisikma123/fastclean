import assert from "node:assert/strict";
import {
  buildBookingMessage,
  buildBookingWhatsAppUrl,
  buildDirectChatUrl,
  normalizeIndonesianPhone,
  validateBooking,
} from "../src/lib/whatsapp.ts";

const services = [
  "Rumah / Kontrakan",
  "Kamar Kost",
  "Kantor / Ruko",
  "Apartemen",
  "Kamar Mandi",
  "Lain-lain",
];

assert.equal(normalizeIndonesianPhone("0895-7032-23563"), "62895703223563");
assert.ok(
  buildDirectChatUrl("62895703223563")?.startsWith(
    "https://wa.me/62895703223563?text=",
  ),
);

const bad = validateBooking(
  {
    fullName: "",
    whatsapp: "12",
    service: "Unknown",
    address: "Abc",
    date: "2026-12-01",
    time: "",
    mapsUrl: "",
    notes: "",
  },
  services,
  "2026-12-07",
);
assert.ok(bad.fullName && bad.whatsapp && bad.service && bad.address && bad.date && bad.time);

const valid = {
  fullName: "Rina",
  whatsapp: "081319471944",
  service: "Kamar Kost",
  address: "Jl. Erlangga Tengah, Semarang",
  date: "2026-12-08",
  time: "15:30",
  mapsUrl: "https://maps.app.goo.gl/contoh",
  notes: "Fokus kamar mandi",
};
assert.deepEqual(validateBooking(valid, services, "2026-12-07"), {});

const msg = buildBookingMessage(valid, "Mulai Rp120.000 (1,5-2 jam)");
assert.ok(msg.includes("*Form Pemesanan FASTCLEAN*"));
assert.ok(msg.includes("*Paket* : Kamar Kost"));
assert.ok(msg.includes("fastclean.my.id"));
assert.ok(
  buildBookingWhatsAppUrl("62895703223563", msg)?.startsWith(
    "https://wa.me/62895703223563?text=",
  ),
);

console.log("PASS: booking form, validation, and WhatsApp checks");
