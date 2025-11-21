import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { Webhook } from "svix";
import { WebhookEvent } from "@clerk/nextjs/server";
import { api, internal } from "./_generated/api";

const http = httpRouter();

// Handle Lemon Squeezy webhook for payment processing
http.route({
  path: "/lemon-squeezy-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    // Get raw payload and signature from request headers
    const payloadString = await request.text();
    const signature = request.headers.get("X-Signature");

    // Validate signature presence
    if (!signature) {
      return new Response("Missing X-Signature header", { status: 400 });
    }

    try {
      // Verify webhook signature and get payload
      const payload = await ctx.runAction(internal.lemonsqueezy.verifyWebhook, {
        payload: payloadString,
        signature,
      });

      // Process order creation event
      if (payload.meta.event_name === "order_created") {
        const { data } = payload;

        // Upgrade user to pro plan
        const { success } = await ctx.runMutation(api.users.upgradeToPro, {
          email: data.attributes.user_email,
          lemonSqueezyCustomerId: data.attributes.customer_id.toString(),
          lemonSqueezyOrderId: data.id,
          amount: data.attributes.total,
        });

        if (success) {
         // TODO: Optionally send a thank you or welcome email - lemonsqueezy already handles receipt
        }
      }

      return new Response("Webhook processed successfully", { status: 200 });
    } catch (error) {
      console.log("Webhook error:", error);
      return new Response("Error processing webhook", { status: 500 });
    }
  }),
});

// Handle Clerk webhook for user management
http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    // Get webhook secret from environment
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
    if (!webhookSecret) {
      throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable");
    }

    // Extract Svix headers for verification
    const svix_id = request.headers.get("svix-id");
    const svix_signature = request.headers.get("svix-signature");
    const svix_timestamp = request.headers.get("svix-timestamp");

    // Validate required headers
    if (!svix_id || !svix_signature || !svix_timestamp) {
      return new Response("Error occurred -- no svix headers", {
        status: 400,
      });
    }

    // Parse and stringify payload for verification
    const payload = await request.json();
    const body = JSON.stringify(payload);

    // Initialize webhook verifier
    const wh = new Webhook(webhookSecret);
    let evt: WebhookEvent;

    try {
      // Verify webhook signature
      evt = wh.verify(body, {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature,
      }) as WebhookEvent;
    } catch (err) {
      console.error("Error verifying webhook:", err);
      return new Response("Error occurred", { status: 400 });
    }

    // Handle user creation event
    const eventType = evt.type;
    if (eventType === "user.created") {
      // Extract user data from webhook payload
      const { id, email_addresses, first_name, last_name } = evt.data;

      const email = email_addresses[0].email_address;
      const name = `${first_name || ""} ${last_name || ""}`.trim();

      try {
        // Save new user to database
        await ctx.runMutation(api.users.syncUser, {
          userId: id,
          email,
          name,
        });
      } catch (error) {
        console.log("Error creating user:", error);
        return new Response("Error creating user", { status: 500 });
      }
    }

    return new Response("Webhook processed successfully", { status: 200 });
  }),
});

export default http;
