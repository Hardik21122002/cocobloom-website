import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Stripe from "npm:stripe@17.5.0";
import { createClient } from "jsr:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
  apiVersion: "2024-12-18.acacia",
});

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

Deno.serve(async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  };

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { session_id } = await req.json();

    if (!session_id) {
      throw new Error("Session ID is required");
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== "paid") {
      throw new Error("Payment not completed");
    }

    const metadata = session.metadata || {};
    const orderType = metadata.type || "product_order";

    if (orderType === "farm_order") {
      // Handle farm order
      const { data: order, error } = await supabase
        .from("farm_orders")
        .insert({
          farm_id: metadata.farm_id,
          user_id: metadata.user_id || null,
          quantity_kg: parseFloat(metadata.quantity_kg),
          total_amount: session.amount_total! / 100,
          status: "confirmed",
          customer_email: session.customer_email,
          customer_name: metadata.customer_name,
          shipping_address: JSON.parse(metadata.shipping_address),
          stripe_session_id: session_id,
          stripe_payment_intent_id: session.payment_intent as string,
          completed_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;

      // Update farm stock
      await supabase.rpc("update_farm_stock", {
        p_farm_id: metadata.farm_id,
        p_quantity: parseFloat(metadata.quantity_kg),
      });

      return new Response(
        JSON.stringify({
          success: true,
          order_id: order.id,
          type: "farm_order",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    } else {
      // Handle regular product order
      const items = JSON.parse(metadata.items);

      const { data: order, error } = await supabase
        .from("orders")
        .insert({
          user_id: metadata.user_id || null,
          items: items,
          total_amount: session.amount_total! / 100,
          currency: session.currency || "usd",
          status: "completed",
          customer_email: session.customer_email,
          customer_name: metadata.customer_name,
          shipping_address: JSON.parse(metadata.shipping_address),
          stripe_session_id: session_id,
          stripe_payment_intent_id: session.payment_intent as string,
          completed_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;

      // Update product stock
      for (const item of items) {
        await supabase.rpc("decrement_product_stock", {
          product_id: item.product_id,
          quantity: item.quantity,
        });
      }

      // Clear cart if user is logged in
      if (metadata.user_id) {
        await supabase.from("cart_items").delete().eq("user_id", metadata.user_id);
      }

      return new Response(
        JSON.stringify({
          success: true,
          order_id: order.id,
          type: "product_order",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }
  } catch (error: any) {
    console.error("Payment verification error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
