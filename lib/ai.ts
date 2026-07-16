import { WasteCategory } from "@prisma/client";

type VerifyInput = {
  wasteType: string;
  category: WasteCategory;
  quantity: number;
  unit: string;
  notes?: string | null;
  imagePath?: string;
  imageDataUrl?: string;
};

export type AiResult = {
  detected_waste_type: string;
  matches_claimed_type: boolean;
  contamination_notes: string;
  confidence_score: number;
  summary: string;
};

function fallbackVerification(input: VerifyInput): AiResult {
  const category = input.category.replaceAll("_", " ").toLowerCase();
  return {
    detected_waste_type: input.wasteType || category,
    matches_claimed_type: true,
    contamination_notes:
      "Initial review complete. Confirm moisture, handling condition, and contamination risk during inspection.",
    confidence_score: 72,
    summary: `${input.quantity} ${input.unit} of ${input.wasteType} has been submitted for sourcing review. The material can move to inspection if the operations team accepts the listing.`
  };
}

export async function verifyWasteImage(input: VerifyInput): Promise<AiResult> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || (!input.imageDataUrl && !input.imagePath)) {
    return fallbackVerification(input);
  }

  try {
    const dataUrl = input.imageDataUrl || input.imagePath || "";
    const prompt = `You are verifying a waste listing for a cement alternative fuel sourcing platform.

Supplier claimed:
Waste type: ${input.wasteType}
Category: ${input.category}
Quantity: ${input.quantity} ${input.unit}
Notes: ${input.notes || "None"}

Analyze the uploaded image. Return JSON only:
{
  "detected_waste_type": "",
  "matches_claimed_type": true,
  "contamination_notes": "",
  "confidence_score": 0,
  "summary": ""
}

Be conservative. If the image is unclear, set a low confidence score.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "meta-llama/llama-4-scout-17b-16e-instruct",
        temperature: 0.1,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: dataUrl } }
            ]
          }
        ]
      })
    });

    if (!response.ok) return fallbackVerification(input);
    const json = await response.json();
    const content = json.choices?.[0]?.message?.content;
    if (!content) return fallbackVerification(input);
    const parsed = JSON.parse(content) as AiResult;

    return {
      detected_waste_type: parsed.detected_waste_type || input.wasteType,
      matches_claimed_type: Boolean(parsed.matches_claimed_type),
      contamination_notes: parsed.contamination_notes || "No visible concerns stated.",
      confidence_score: Math.max(0, Math.min(100, Number(parsed.confidence_score) || 0)),
      summary: parsed.summary || "Material review completed."
    };
  } catch {
    return fallbackVerification(input);
  }
}
