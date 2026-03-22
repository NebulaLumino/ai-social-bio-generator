import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function generateBios(params: {
  platform: string;
  name: string;
  profession: string;
  accomplishments: string;
  targetAudience: string;
  tone: string;
  keywords: string;
}) {
  const { platform, name, profession, accomplishments, targetAudience, tone, keywords } = params;

  const charLimits: Record<string, number> = {
    'Twitter/X': 160,
    'Instagram': 150,
    'LinkedIn': 2200,
    'TikTok': 80,
  };
  const charLimit = charLimits[platform] || 160;

  const prompt = `You are a social media branding expert. Generate 5 optimized profile bios.

**Platform:** ${platform} (character limit: ${charLimit})
**Name:** ${name}
**Profession:** ${profession}
**Key Accomplishments:** ${accomplishments}
**Target Audience:** ${targetAudience}
**Tone:** ${tone}
**Keywords/Topics to Include:** ${keywords}

For each bio, provide:
1. The full bio text
2. Character count
3. Emoji usage rationale
4. Hashtag suggestions (if applicable)
5. Link placeholder strategy
6. What makes this version unique

Format your response using markdown. Start with a comparison table, then expand each bio.`;

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      {
        role: 'system',
        content: `You are a social media branding expert specializing in optimized profile bios across Twitter/X, Instagram, LinkedIn, and TikTok.`,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.8,
    max_tokens: 2000,
  });

  return response.choices[0].message.content || 'No response generated.';
}
