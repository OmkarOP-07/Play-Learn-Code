/* global process */
/**
 * Chat controller for CodeQuest AI Assistant.
 * Uses GEMINI_API_KEY from server/.env when configured; otherwise signals the
 * frontend to use the built-in CodeQuest coding tutor engine.
 */
export const handleChat = async (req, res) => {
  try {
    const { message, history = [], userContext = {} } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({ reply: null, source: 'fallback' });
    }

    const systemPrompt = [
      'You are CodeQuest AI Assistant, a friendly, concise coding tutor for Code-Play-Learn.',
      'Specialize in Java (syntax, variables, loops, arrays, ArrayList, HashMap, exceptions, OOP, recursion), Python, and debugging.',
      `Current student: ${userContext.username || 'Coder'}${typeof userContext.points === 'number' ? `, Java points: ${userContext.points}/170` : ''}.`,
      'Format code with fenced markdown blocks (```java or ```python) and keep answers clear and practical.'
    ].join(' ');

    const contents = [
      ...history.slice(-8).map((turn) => ({
        role: turn.role === 'user' ? 'user' : 'model',
        parts: [{ text: String(turn.text || '') }]
      })),
      {
        role: 'user',
        parts: [{ text: message.trim() }]
      }
    ];

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents
        })
      }
    );

    if (!geminiResponse.ok) {
      return res.status(200).json({ reply: null, source: 'fallback' });
    }

    const data = await geminiResponse.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return res.status(200).json({ reply: null, source: 'fallback' });
    }

    return res.status(200).json({ reply, source: 'gemini' });
  } catch (error) {
    console.error('Chat controller error:', error);
    return res.status(200).json({ reply: null, source: 'fallback' });
  }
};
