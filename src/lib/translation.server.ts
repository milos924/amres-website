import { createServerFn } from "@tanstack/react-start";

type GoogleTranslateResponse = {
  data?: { translations?: Array<{ translatedText?: string }> };
};

export const translateSerbianBatch = createServerFn({ method: "POST" })
  .validator((data: { texts: string[] }) => {
    if (!Array.isArray(data.texts) || data.texts.length < 1 || data.texts.length > 100) {
      throw new Error("A translation batch must contain between 1 and 100 text fragments.");
    }
    const totalBytes = data.texts.reduce((total, text) => {
      if (typeof text !== "string" || !text.trim()) {
        throw new Error("Translation fragments must be non-empty strings.");
      }
      return total + new TextEncoder().encode(text).length;
    }, 0);
    if (totalBytes > 4500) throw new Error("The translation batch is too large.");
    return data;
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
    if (!apiKey) throw new Error("Server translation is not configured.");

    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: data.texts, source: "sr", target: "en", format: "text" }),
      },
    );
    if (!response.ok) throw new Error(`Translation provider returned ${response.status}.`);

    const result = await response.json() as GoogleTranslateResponse;
    const translations = result.data?.translations?.map((item) => item.translatedText?.trim() ?? "");
    if (!translations || translations.length !== data.texts.length || translations.some((text) => !text)) {
      throw new Error("Translation provider returned an incomplete response.");
    }
    return { translations };
  });
