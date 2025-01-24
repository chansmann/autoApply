// lib/openAIService.js
/* import OpenAI from "openai"; */
const { OpenAI } = require("openai");
const { getPrompt } = require("./prompts");
const { Ollama } = require("ollama");
const ollama = new Ollama({
  url: "http://localhost:11434",
});

const { zodToJsonSchema } = require("zod-to-json-schema");
const { z } = require("zod");
/* const { Configuration, OpenAIApi } = require('openai'); */

const openai = new OpenAI({
  organization: process.env.OPENAI_ORG_ID,
  project: process.env.OPENAI_PROJECT_ID,
  apiKey: process.env.OPENAI_API_KEY,
});

const rateJobOffer = async (jobOfferText) => {
  const comparisonSchema = z.object({
    reasons: z.object({
      SAP_focus: z.number(),
      remote_option: z.number(),
      technology_stack: z.number(),
      duration: z.number(),
      occupancy_rate: z.number(),
      language_fit: z.number(),
      methodology_fit: z.number(),
      overall_relevance: z.number(),
    }),
    detailed_feedback: z.object({
      SAP_focus: z.string(),
      remote_option: z.string(),
      technology_stack: z.string(),
      duration: z.string(),
      occupancy_rate: z.string(),
      language_fit: z.string(),
      methodology_fit: z.string(),
      overall_relevance: z.string(),
    }),
    job_match_percentage: z.number(),
  });

  try {
    console.log(`rateJobOffer start`);
    const startTime = performance.now();
    const completion = await ollama.chat({
      model: "phi4",
      messages: [
        { role: "system", content: getPrompt("rate") },
        { role: "user", content: jobOfferText },
      ],
      request_timeout: 1000000,
      options: { temperature: 0.2 },
      format: zodToJsonSchema(comparisonSchema),
    });
    const endTime = performance.now();
    const durationPhi4 = (endTime - startTime) / 1000;
    console.log(`Request to Phi4 took ${durationPhi4} seconds`);

    const response = JSON.parse(completion.message.content);
    console.log("Oh OK:", response);
    return response;
  } catch (error) {
    console.log("Oh No:", error);
    return;
  }
};

const standardizeJobOffer = async (jobOfferText) => {
  const jobOfferSchema = z.object({
    title: z.string(),
    company: z.string().optional(),
    contact: z.string().optional(),
    start_date: z.string().optional(),
    occupancy_rate: z.string().optional(),
    duration: z.string().optional(),
    duration_days: z.number().optional(),
    location: z.string().optional(),
    description: z.string(),
    area: z.string(),
    contact_email: z.string().optional(),
    languages: z.array(
      z.object({
        name: z.string(),
        value: z.number().optional(),
      })
    ),
    requirements: z.array(
      z.object({
        name: z.string(),
        category: z.string().optional(),
        value: z.number().optional(),
      })
    ),
    tasks: z.array(
      z.object({
        name: z.string(),
        category: z.string().optional(),
      })
    ),
  });
  try {
    console.log(`standardizeJobOffer start`);
    const startTime = performance.now();
    const completion = await ollama.chat({
      model: "phi4",
      messages: [
        { role: "system", content: getPrompt("format") },
        { role: "user", content: jobOfferText },
      ],
      request_timeout: 1000000,
      options: { temperature: 0.2 },
      format: zodToJsonSchema(jobOfferSchema),
    });
    const endTime = performance.now();
    const durationPhi4 = (endTime - startTime) / 1000;
    console.log(`Request to Phi4 took ${durationPhi4} seconds`);

    const response = JSON.parse(completion.message.content);
    console.log("Oh OK:", response);
    return response;
  } catch (error) {
    console.log("Oh No:", error);
    return;
  }
};

const compareCVWithJob = async (cv, job) => {
  const matchingSchema = z.object({
    criteria: z.object({
      area_fit: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      SAP_focus: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      technology_stack: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      methodologies: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      project_experience: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      languages: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
      remote_option: z.object({
        percentage: z.number(),
        feedback: z.string(),
      }),
    }),
    overall_match_percentage: z.number(),
  });
  console.log(`compareCVWithJob start`);
  const startTime = performance.now();
  const completion = await ollama.chat({
    model: "phi4",
    messages: [
      { role: "system", content: getPrompt("match") },
      {
        role: "user",
        content: `Consultant CV: ${JSON.stringify(
          cv,
          null,
          2
        )}\n\nStellenausschreibung: ${JSON.stringify(job, null, 2)}`,
      },
    ],
    request_timeout: 1000000,
    options: { temperature: 0.2 },
    format: zodToJsonSchema(matchingSchema),
  });
  const endTime = performance.now();
  const durationPhi4 = (endTime - startTime) / 1000;
  console.log(`Request to Phi4 took ${durationPhi4} seconds`);

  const response = JSON.parse(completion.message.content);
  console.log("Oh OK:", response);
  return response;
};

const classifyEmail = async (emailText) => {
  const emailClassificationSchema = z.object({
    jobausschreibung: z.boolean(),
    urls: z.array(
      z.object({
        url: z.string().optional(),
      })
    ),
    begründung: z.string(),
    ergebnis: z.number(),
  });
  try {
    console.log(`classifyEmail start`);
    const startTime = performance.now();
    const completion = await ollama.chat({
      model: "phi4",
      messages: [
        { role: "system", content: getPrompt("classify") },
        { role: "user", content: emailText },
      ],
      request_timeout: 1000000,
      options: { temperature: 0.2 },
      format: zodToJsonSchema(emailClassificationSchema),
    });
    const endTime = performance.now();
    const durationPhi4 = (endTime - startTime) / 1000;
    console.log(`Request to Phi4 took ${durationPhi4} seconds`);

    const response = JSON.parse(completion.message.content);
    console.log("Oh OK:", response);
    return response;
  } catch (error) {
    console.log("Oh No:", error);
    return;
  }
};

const generateCoverLetter = async (cv, standardizedJobOffer) => {
  const coverLetter = z.object({
    cover_letter: z.string(),
  });
  console.log(`generateCoverLetter start`);
  const startTime = performance.now();
  const completion = await ollama.chat({
    model: "phi4",
    messages: [
      { role: "system", content: getPrompt("coverletter") },
      {
        role: "user",
        content: `Consultant CV: ${JSON.stringify(
          cv,
          null,
          2
        )}\n\nStellenausschreibung: ${JSON.stringify(
          standardizedJobOffer,
          null,
          2
        )}`,
      },
    ],
    request_timeout: 1000000,
    options: { temperature: 0.2 },
    format: zodToJsonSchema(coverLetter),
  });
  const endTime = performance.now();
  const durationPhi4 = (endTime - startTime) / 1000;
  console.log(`Request to Phi4 took ${durationPhi4} seconds`);

  const response = JSON.parse(completion.message.content);
  console.log("Oh OK:", response);
  return response;
};

module.exports = {
  standardizeJobOffer,
  rateJobOffer,
  compareCVWithJob,
  classifyEmail,
  generateCoverLetter,
};
