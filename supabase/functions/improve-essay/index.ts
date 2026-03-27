import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { essay } = await req.json();
    if (!essay || typeof essay !== "string" || essay.trim().length < 20) {
      return new Response(JSON.stringify({ error: "Essay must be at least 20 characters" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are an expert English writing assistant. Analyze the given essay and return a JSON response with exactly these fields:
- "corrected": The essay with only grammar and spelling corrections applied
- "improved": The essay rewritten with improved clarity, vocabulary, and flow
- "suggestions": An array of 3-5 specific, actionable suggestions for improvement
- "score": A writing quality score from 0-100

Return ONLY valid JSON, no markdown, no code blocks.`,
          },
          { role: "user", content: essay },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "return_essay_analysis",
              description: "Return the essay analysis results",
              parameters: {
                type: "object",
                properties: {
                  corrected: { type: "string", description: "Essay with grammar corrections only" },
                  improved: { type: "string", description: "Essay rewritten with better clarity and vocabulary" },
                  suggestions: {
                    type: "array",
                    items: { type: "string" },
                    description: "3-5 specific improvement suggestions",
                  },
                  score: { type: "number", description: "Writing quality score 0-100" },
                },
                required: ["corrected", "improved", "suggestions", "score"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "return_essay_analysis" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in response");

    const result = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("improve-essay error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
