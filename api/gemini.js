const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

module.exports = async function handler(request, response) {
    if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST');
        return response.status(405).json({ error: 'Method Not Allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return response.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }

    const { systemPrompt, userQuery, jsonSchema } = request.body || {};
    if (!systemPrompt || !userQuery) {
        return response.status(400).json({ error: 'systemPrompt and userQuery are required' });
    }

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    if (jsonSchema) {
        payload.generationConfig = {
            responseMimeType: 'application/json',
            responseSchema: jsonSchema
        };
    }

    try {
        const geminiResponse = await fetch(`${GEMINI_API_URL}?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await geminiResponse.json();
        if (!geminiResponse.ok) {
            return response.status(geminiResponse.status).json({
                error: result?.error?.message || 'Gemini API request failed'
            });
        }

        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
            return response.status(502).json({ error: 'Gemini API returned an empty response' });
        }

        return response.status(200).json({ text });
    } catch (error) {
        return response.status(500).json({ error: 'Gemini API proxy failed' });
    }
};
