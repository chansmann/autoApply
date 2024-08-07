// lib/openAIService.js
/* import OpenAI from "openai"; */
const { OpenAI } = require('openai');
const { getPrompt } = require('./prompts');
/* const { Configuration, OpenAIApi } = require('openai'); */

const openai = new OpenAI({
    organization: process.env.OPENAI_ORG_ID,
    project: process.env.OPENAI_PROJECT_ID,
    apiKey: process.env.OPENAI_API_KEY
});

const rateJobOffer = async (jobOfferText) => {
  const completion = await openai.chat.completions.create({
    messages: [
      { role: "system", content: getPrompt('rate') },
      { role: "user", content: jobOfferText }
    ],
    model: "gpt-4o",
    max_tokens: 500,
    temperature: 0.2,
  });

  let content = completion.choices[0].message.content.trim();

    // Bereinigen der Antwort, um sicherzustellen, dass es sich um gültiges JSON handelt
    const jsonMatch = content.match(/```json\n({[\s\S]*})\n```/);

    if (jsonMatch && jsonMatch[1]) {
      content = jsonMatch[1].trim();
    } else {
      console.error("Kein gültiges JSON gefunden:", content);
      throw new Error("Ungültiges JSON-Format erhalten");
    }

  try {
    const jsonResponse = JSON.parse(content);
    return jsonResponse;
  } catch (error) {
    console.error("Fehler beim Parsen des JSON:", error);
    throw new Error("Ungültiges JSON-Format erhalten");
  }
};


const standardizeJobOffer = async (jobOfferText) => {
  const completion = await openai.chat.completions.create({
    messages: [
      { role: "system", content: getPrompt('format') },
      { role: "user", content: jobOfferText }
    ],
    model: "gpt-4o",
    max_tokens: 1500,
    temperature: 0.2,
  });

  let content = completion.choices[0].message.content.trim();

      // Bereinigen der Antwort, um sicherzustellen, dass es sich um gültiges JSON handelt
      const jsonMatch = content.match(/```json\n({[\s\S]*})\n```/);

      if (jsonMatch && jsonMatch[1]) {
        content = jsonMatch[1].trim();
      } else {
        console.error("Kein gültiges JSON gefunden:", content);
        throw new Error("Ungültiges JSON-Format erhalten");
      }

  try {
    const jsonResponse = JSON.parse(content);
    return jsonResponse;
  } catch (error) {
    console.error("Fehler beim Parsen des JSON:", error);
    throw new Error("Ungültiges JSON-Format erhalten");
  }
};



const compareCVWithJob = async (cv, job) => {

  const completion = await openai.chat.completions.create({
    messages: [
      { role: "system", content: getPrompt('match') },
      { role: "user", content: `Consultant CV: ${JSON.stringify(cv)}\n\nStellenausschreibung: ${JSON.stringify(job)}` }
    ],
    model: "gpt-4o",
    max_tokens: 4000,
    temperature: 0.2,
  });

  let content = completion.choices[0].message.content.trim();

      // Bereinigen der Antwort, um sicherzustellen, dass es sich um gültiges JSON handelt
      const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/);

      if (jsonMatch && jsonMatch[1]) {
        content = jsonMatch[1].trim();
      } else {
        console.error("Kein gültiges JSON gefunden:", content);
        throw new Error("Ungültiges JSON-Format erhalten");
      }

  try {
    const jsonResponse = JSON.parse(content);
    return jsonResponse;
  } catch (error) {
    console.error("Fehler beim Parsen des JSON:", error);
    throw new Error("Ungültiges JSON-Format erhalten");
  }
};



module.exports = { standardizeJobOffer, rateJobOffer, compareCVWithJob };
