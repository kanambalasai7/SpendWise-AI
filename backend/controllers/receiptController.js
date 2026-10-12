const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.scanReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Receipt image required",
      });
    }

    const imageBase64 = req.file.buffer.toString("base64");

    const prompt = `
You are an expense parser.

Extract information from this receipt.

Return ONLY valid JSON.

{
"title":"",
"amount":"",
"category":"",
"date":""
}

Rules:

1. title = Merchant/Store Name
2. amount = Grand Total or Total Amount
3. category must be one of:
Food
Travel
Shopping
Bills
Health
Entertainment
Education
Other
4. date format must be YYYY-MM-DD
5. Do not return markdown.
6. Return JSON only.
`;

   const response=await ai.models.generateContent({
model:"gemini-2.5-flash",
contents:[
{
inlineData:{
mimeType:req.file.mimetype,
data:imageBase64,
},
},
{
text:prompt,
}
],
config:{
responseMimeType:"application/json",
temperature:0,
}
});
   const data=JSON.parse(response.text);

return res.json(data);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to scan receipt.",
      error: error.message,
    });
  }
};
