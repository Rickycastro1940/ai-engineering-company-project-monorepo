import assert from "node:assert/strict";
import test from "node:test";
import {
  buildQuoteRequest,
  mailtoHref,
  SHOP_EMAIL,
  validateContact,
  type ContactDraft,
} from "../src/quoteMessage.ts";

const filled: ContactDraft = {
  name: "Maria Lopez",
  phone: "(786) 555-0100",
  email: "maria@example.com",
  address: "Miami, FL",
  message: "48 black hoodies, white front print, needed by December 20.",
};

test("builds a quote from the contact fields", () => {
  assert.equal(
    buildQuoteRequest(filled),
    [
      "Hi Miami Dade Screen Printing,",
      "",
      "I'd like a quote for a custom apparel project.",
      "",
      "Name: Maria Lopez",
      "Phone: (786) 555-0100",
      "Email: maria@example.com",
      "Address: Miami, FL",
      "",
      "Message:",
      "48 black hoodies, white front print, needed by December 20.",
    ].join("\n"),
  );
});

test("requires every contact field and checks the email", () => {
  const errors = validateContact({ ...filled, name: "  ", email: "bad", message: "" });
  assert.equal(errors.name, "This field is required.");
  assert.equal(errors.message, "This field is required.");
  assert.equal(errors.email, "Please enter a valid email address.");
  assert.equal(errors.phone, undefined);
});

test("mailto uses the shop address and percent-encodes spaces", () => {
  const href = mailtoHref("Hello shop");
  assert.ok(href.startsWith(`mailto:${SHOP_EMAIL}?`));
  assert.match(href, /subject=Custom%20apparel%20quote%20request/);
  assert.equal(href.includes("+"), false);
});
