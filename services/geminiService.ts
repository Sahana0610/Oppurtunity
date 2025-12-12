import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Job, UserProfile, ResumeData, SkillRecommendation, ResumeAnalysis } from "../types";

// Initialize Gemini AI
const getApiKey = () => {
  try {
    return process.env.API_KEY;
  } catch (e) {
    console.warn("process.env.API_KEY is not accessible.");
    return undefined;
  }
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey: apiKey || 'MISSING_KEY' });

const modelName = "gemini-2.5-flash";

export const verifyDocumentMock = async (fileName: string): Promise<{ verified: boolean; confidence: number; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        verified: true,
        confidence: 0.98,
        message: "PWD Certificate authenticated successfully. Disability status confirmed."
      });
    }, 2500);
  });
};

export const generateJobRecommendations = async (profile: UserProfile): Promise<Job[]> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return [];
  }

  // UPDATED PROMPT: Explicitly asking for non-tech roles
  const prompt = `
    Generate 5 realistic job postings tailored for a candidate with the following profile:
    - Disability/Condition: ${profile.disabilityType || "General Accessibility Needs"}
    - Skills: ${profile.skills.join(", ")}
    - Location: ${profile.location || "Remote"}
    - Preferred Job Type: ${profile.preferredJobType || "Any"}

    CRITICAL INSTRUCTION: DIVERSIFY THE ROLES. 
    Do NOT limit recommendations to Software/IT. 
    Explicitly include roles such as:
    1. Education (Lecturer, Tutor, Teacher, Academic Counselor)
    2. Administration (Data Entry, Typist, Virtual Assistant, Office Coordinator)
    3. Creative (Content Writer, Translator, Graphic Designer)
    4. Service (Customer Support, Dispatcher)
    
    Ensure the roles match the user's skills but be creative with how those skills apply to these diverse industries.
    Focus on inclusive employers.
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        company: { type: Type.STRING },
        location: { type: Type.STRING },
        salary: { type: Type.STRING },
        type: { type: Type.STRING },
        description: { type: Type.STRING },
        accessibilityFeatures: { 
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        matchScore: { type: Type.NUMBER },
      },
      required: ["id", "title", "company", "location", "salary", "matchScore"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Job[];
  } catch (error) {
    console.error("Error generating jobs:", error);
    return [];
  }
};

export const generateSkillRecommendations = async (jobTitle: string, currentSkills: string[]): Promise<SkillRecommendation[]> => {
  if (!apiKey) return [];

  const prompt = `
    The user is applying for the role: "${jobTitle}".
    Their current skills are: ${currentSkills.join(", ")}.
    
    Recommend 3 additional skills they should learn to increase their chances of success or to prepare for the job.
    For each skill, suggest a general type of resource (e.g. Coursera Course, YouTube Tutorial, Documentation).
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        skill: { type: Type.STRING },
        reason: { type: Type.STRING },
        resourceName: { type: Type.STRING },
        resourceType: { type: Type.STRING },
      },
      required: ["skill", "reason", "resourceName", "resourceType"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as SkillRecommendation[];
  } catch (error) {
    console.error("Error generating skills:", error);
    return [];
  }
};

export const analyzeResume = async (resumeText: string, jobDescription?: string): Promise<ResumeAnalysis> => {
  if (!apiKey) throw new Error("API Key is missing");

  const prompt = `
    Act as an expert Resume Writer and Career Coach.
    
    1. PARSE the provided resume text into a structured JSON format (ResumeData).
    2. ENHANCE the content:
       - Rewrite the executive summary to be punchy and professional.
       - Rewrite experience bullet points using the STAR method (Situation, Task, Action, Result) where possible.
       - Fix grammar and tone.
    3. ANALYZE the resume:
       - Give a score out of 100 based on impact, clarity, and ATS friendliness.
       - Provide overall feedback.
       - If a Job Description is provided, list missing keywords that the candidate should add.
       - List specific improvements made (show original vs enhanced text).

    Resume Text:
    "${resumeText}"

    ${jobDescription ? `Target Job Description:\n"${jobDescription}"` : "Target: General Professional Role"}
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      parsedProfile: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          summary: { type: Type.STRING },
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING },
                company: { type: Type.STRING },
                duration: { type: Type.STRING },
                details: { type: Type.STRING },
              }
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                degree: { type: Type.STRING },
                school: { type: Type.STRING },
                year: { type: Type.STRING },
              }
            }
          }
        }
      },
      score: { type: Type.NUMBER },
      feedback: { type: Type.STRING },
      missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
      improvements: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            section: { type: Type.STRING },
            original: { type: Type.STRING },
            enhanced: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ["section", "original", "enhanced", "explanation"]
        }
      }
    },
    required: ["parsedProfile", "score", "feedback", "improvements"]
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as ResumeAnalysis;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    throw error;
  }
};

// --- NEW INTERVIEW FEATURES ---

export interface InterviewQuestion {
  question: string;
  context: string;
}

export interface InterviewFeedback {
  score: number;
  feedback: string;
  improvedAnswer: string;
}

export const generateInterviewQuestion = async (role: string, difficulty: 'Easy' | 'Medium' | 'Hard'): Promise<InterviewQuestion> => {
  if (!apiKey) throw new Error("API Key Missing");

  const prompt = `Generate one single ${difficulty} interview question for a ${role} position. 
  Make it engaging and specific to the role. 
  Also provide a tiny bit of context or a hint.`;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      question: { type: Type.STRING },
      context: { type: Type.STRING },
    },
    required: ["question", "context"]
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to generate question");
  return JSON.parse(text) as InterviewQuestion;
};

export const evaluateInterviewAnswer = async (question: string, userAnswer: string): Promise<InterviewFeedback> => {
  if (!apiKey) throw new Error("API Key Missing");

  const prompt = `
    You are a friendly, encouraging interview coach.
    Question: "${question}"
    Candidate Answer: "${userAnswer}"

    Evaluate the answer. 
    1. Give a score out of 100.
    2. Provide constructive, encouraging feedback (max 2 sentences).
    3. Provide an example of a stronger answer (keep it concise).
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.NUMBER },
      feedback: { type: Type.STRING },
      improvedAnswer: { type: Type.STRING },
    },
    required: ["score", "feedback", "improvedAnswer"]
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to evaluate answer");
  return JSON.parse(text) as InterviewFeedback;
};