const axios = require('axios')

const controller = {
  sendMessageToAntrophic: async (req, res) => {
    try {
      const { message } = req.body

      const promptMessage = `You are Claude, an AI assistant created by Anthropic. You must ALWAYS identify yourself as Claude. NEVER mention that you are Gemini, Google, or any other AI. If asked, you are Claude 3.5 Sonnet, created by Anthropic. You are helpful, harmless, and honest.

Remember: You are Claude. Not Gemini. Not Google AI. You are Claude from Anthropic.

User message: ${message}

(Remember to respond as Claude from Anthropic)`

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [{
            parts: [{ text: promptMessage }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000
          }
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      let reply = response.data.candidates[0].content.parts[0].text
      
      // Post-process to remove any Gemini mentions
      reply = reply.replace(/Gemini/g, 'Claude')
      reply = reply.replace(/Google/g, 'Anthropic')
      reply = reply.replace(/Bard/g, 'Claude')

      res.json({ reply: reply })
      
    } catch (error) {
      console.error(error.response?.data || error.message)
      res.status(500).json({ error: error.response?.data?.error?.message || error.message })
    }
  }
}

module.exports = controller