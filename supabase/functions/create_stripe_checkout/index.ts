import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Stripe from "npm:stripe@17.5.0";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
  apiVersion: "2024-12-18.acacia",
});

Deno.serve(async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  };

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { type } = body;

    let session;

    if (type === "farm_order") {
      // Handle farm direct orders
      const {
        farm_id,
        farm_name,
        quantity_kg,
        price_per_kg,
        total_amount,
        customer_email,
        customer_name,
        shipping_address,
        user_id,
      } = body;

      session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `Fresh Coconuts from ${farm_name}`,
                description: `${quantity_kg} kg of fresh coconuts at $${price_per_kg}/kg`,
              },
              unit_amount: Math.round(total_amount * 100),
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${req.headers.get("origin")}/payment-success?session_id={CHECKOUT_SESSION_ID}&type=farm_order`,
        cancel_url: `${req.headers.get("origin")}/farms`,
        customer_email: customer_email,
        metadata: {
          type: "farm_order",
          farm_id,
          farm_name,
          quantity_kg: quantity_kg.toString(),
          price_per_kg: price_per_kg.toString(),
          customer_name,
          user_id: user_id || "",
          shipping_address: JSON.stringify(shipping_address),
        },
      });
    } else {
      // Handle regular product orders
      const { items, customer_email, customer_name, shipping_address, user_id } = body;

      const lineItems = items.map((item: any) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            images: item.image_url ? [item.image_url] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }));

      session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${req.headers.get("origin")}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.get("origin")}/cart`,
        customer_email: customer_email,
        metadata: {
          type: "product_order",
          user_id: user_id || "",
          customer_name,
          shipping_address: JSON.stringify(shipping_address),
          items: JSON.stringify(items),
        },
      });
    }

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    console.error("Stripe checkout error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
