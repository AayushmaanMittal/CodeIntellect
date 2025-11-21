"use node";
import { v } from "convex/values";
import { internalAction } from "./_generated/server";
import { createHmac } from "crypto";

// Webhook secret for signature verification
const webhookSecret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET!;

// Verifies the webhook signature using HMAC-SHA256
function verifySignature(payload: string, signature: string): boolean {
  const hmac = createHmac("sha256", webhookSecret);
  const computedSignature = hmac.update(payload).digest("hex");
  return signature === computedSignature;
}

// Internal action to verify and parse webhook payload
export const verifyWebhook = internalAction({
  args: {
    payload: v.string(),
    signature: v.string(),
  },
  handler: async (ctx, args) => {
    // Verify the webhook signature
    const isValid = verifySignature(args.payload, args.signature);

    if (!isValid) {
      throw new Error("Invalid signature");
    }

    // Return parsed payload if signature is valid
    return JSON.parse(args.payload);
  },
});