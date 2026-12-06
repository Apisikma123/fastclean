import assert from "node:assert/strict";
import {
  buildDirectChatUrl,
  normalizeIndonesianPhone,
} from "../src/lib/whatsapp.ts";

assert.equal(normalizeIndonesianPhone("0812-3456-7890"), "6281234567890");
assert.equal(normalizeIndonesianPhone("+62 812 3456 7890"), "6281234567890");
assert.equal(normalizeIndonesianPhone("81234567890"), "6281234567890");

assert.equal(buildDirectChatUrl(""), null);
const generalUrl = buildDirectChatUrl("081234567890");
assert.ok(generalUrl?.startsWith("https://wa.me/6281234567890?text="));

const serviceUrl = buildDirectChatUrl("081234567890", "Paket Rumah");
assert.ok(serviceUrl?.includes(encodeURIComponent("Paket Rumah")));

console.log("PASS: direct WhatsApp link checks");
