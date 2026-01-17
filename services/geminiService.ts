
import { GoogleGenAI, Type } from "@google/genai";

// Initialize with named parameter and direct access to process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async improveBio(currentBio: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am a Zambian freelancer. Please professionalize and enhance my bio to attract global clients while maintaining local authenticity. Current bio: ${currentBio}`,
        config: {
          systemInstruction: "You are a world-class professional copywriter for high-end freelancer platforms like Toptal. Keep the tone professional, empowering, and creative.",
        }
      });
      return response.text || currentBio;
    } catch (error) {
      console.error("Gemini Error:", error);
      return currentBio;
    }
  },

  async getVerificationReadiness(bio: string, skills: string): Promise<{ score: number, tips: string[] }> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Evaluate this freelancer profile for "Elite Verification" status on Zambia Freelancers.
        Bio: ${bio}
        Skills: ${skills}
        
        Provide a readiness score (0-100) and 3 specific, professional tips to improve the profile before submission.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              tips: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["score", "tips"]
          },
          systemInstruction: "You are the Head of Quality Control for Zambia Freelancers. You are strict but helpful. You want to ensure every verified freelancer sounds world-class.",
        }
      });
      return JSON.parse(response.text || '{"score": 50, "tips": ["Add more details to bio", "List specific technologies"]}');
    } catch (error) {
      return { score: 50, tips: ["Ensure your bio is professional", "Double check your skills list"] };
    }
  },

  async enhanceJobDescription(title: string, category: string, basicDesc: string): Promise<{scope: string, skills: string[], expectations: string}> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Enhance this job post for a Zambian platform.
        Title: ${title}
        Category: ${category}
        Basic Description: ${basicDesc}
        
        Provide:
        1. A detailed project scope (approx 40 words)
        2. A list of 4-5 key required skills
        3. Clear client expectations (approx 30 words)`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scope: { type: Type.STRING },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } },
              expectations: { type: Type.STRING }
            },
            required: ["scope", "skills", "expectations"]
          },
          systemInstruction: "You are an expert HR consultant for the Zambian tech and creative industry. Your goal is to make job postings professional, clear, and attractive to top talent.",
        }
      });
      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Gemini Error:", error);
      return { scope: "", skills: [], expectations: "" };
    }
  },

  async generateProjectDescription(title: string, category: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a professional 50-word project description for a portfolio item titled "${title}" in the "${category}" category. The target audience is global clients looking for high-quality work. Mention that it was a successful project in Zambia.`,
        config: {
          systemInstruction: "You are a professional portfolio consultant. You write concise, high-impact project descriptions that highlight value and results.",
        }
      });
      return response.text || "";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "";
    }
  },

  async generateJobPitch(jobTitle: string, jobDesc: string, userBio: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Write a tailored, high-conversion job application pitch for the following role:
        Job Title: ${jobTitle}
        Job Description: ${jobDesc}
        
        Using my profile bio: ${userBio}
        
        Keep it under 150 words. Focus on how I can solve their specific problems and include a mention of local Zambian context if relevant.`,
        config: {
          systemInstruction: "You are a top-tier freelance career coach. You help Zambian professionals write winning proposals that highlight their unique strengths and local expertise while sounding world-class.",
        }
      });
      return response.text || "";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Hi, I am interested in this role and have the necessary skills to deliver high-quality results.";
    }
  },

  async generateSuccessStory(freelancerName: string, niche: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a 200-word inspiring success story about a Zambian freelancer named ${freelancerName} who found success in the ${niche} industry through the Zambia Freelancers platform. Focus on overcoming challenges and reaching global markets.`,
        config: {
          systemInstruction: "You are a motivational storyteller for the Zambian creator economy.",
        }
      });
      return response.text || "Success story coming soon!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate story at this time.";
    }
  }
};
