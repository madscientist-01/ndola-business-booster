"use server";

import { supabase } from "@/lib/supabase";

export async function generateBusinessPage(placeId: string) {
  if (!placeId) {
    return { success: false, error: "Place ID is required." };
  }

  // Mock data since we don't have Google Places API yet (Professional fallback)
  const mockBusiness = {
    name: `Business at ${placeId.substring(0, 8)}`,
    address: "Ndola Town Centre, Copperbelt Province, Zambia",
    phone: "+260 97 000 0000",
    mapsUrl: `https://www.google.com/maps/place/?q=place_id:${placeId}`
  };

  try {
    // 1. Call DeepSeek API with a strict professional prompt
    const prompt = `You are a professional copywriter for a business in Ndola, Zambia. 
    Write a concise, highly professional, and trustworthy 2-sentence marketing description 
    for a local business named "${mockBusiness.name}" located at "${mockBusiness.address}". 
    Do NOT use emojis. Do NOT use hashtags. Write with a confident, local business tone.`;

    const aiResponse = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 100,
        temperature: 0.7,
      }),
    });

    const aiData = await aiResponse.json();
    const description = aiData.choices?.[0]?.message?.content?.trim() || 
      "A trusted local business serving the Ndola community with quality products and exceptional service.";

    // 2. Save to Supabase
    const { data, error } = await supabase
      .from("business_boosters")
      .insert({
        place_id: placeId,
        business_name: mockBusiness.name,
        address: mockBusiness.address,
        phone_number: mockBusiness.phone,
        google_maps_url: mockBusiness.mapsUrl,
        ai_generated_description: description,
        whatsapp_number: mockBusiness.phone,
        status: "active",
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return { success: false, error: error.message };
    }

    return { 
      success: true, 
      data: {
        businessName: data.business_name,
        aiDescription: data.ai_generated_description,
        phone: data.whatsapp_number,
        mapsUrl: data.google_maps_url
      }
    };

  } catch (error: any) {
    console.error("Generation error:", error);
    return { success: false, error: error.message || "An unexpected error occurred." };
  }
}
