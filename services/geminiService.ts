
import { GoogleGenAI, Type } from "@google/genai";
import type { GameState, GameEvent, EventOutcome, GameDebrief } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const eventSchema = {
  type: Type.OBJECT,
  properties: {
    description: {
      type: Type.STRING,
      description: "A short, engaging description of a supply chain event.",
    },
    choices: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "An array of 3 distinct, meaningful choices for the player.",
    },
  },
  required: ["description", "choices"],
};

const outcomeSchema = {
    type: Type.OBJECT,
    properties: {
        narrative: {
            type: Type.STRING,
            description: "A brief, compelling narrative of the outcome of the player's choice."
        },
        cashChange: {
            type: Type.NUMBER,
            description: "The numerical change in cash. Can be positive or negative."
        },
        inventoryChange: {
            type: Type.NUMBER,
            description: "The numerical change in inventory units. Can be positive or negative."
        },
        demandChange: {
            type: Type.NUMBER,
            description: "The numerical change in monthly demand units. Can be positive or negative."
        },
        reputationChange: {
            type: Type.NUMBER,
            description: "The numerical change in reputation points (out of 100). Can be positive or negative."
        }
    },
    required: ["narrative", "cashChange", "inventoryChange", "demandChange", "reputationChange"]
};

const forecastSchema = {
    type: Type.OBJECT,
    properties: {
        forecasts: {
            type: Type.ARRAY,
            description: "An array of 2-3 strings, each being a concise piece of strategic advice or a potential future event.",
            items: { type: Type.STRING },
        }
    },
    required: ["forecasts"]
};

const summarySchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A concise, 2-3 sentence high-level summary of the player's business position, mentioning one key strength and one key weakness."
        }
    },
    required: ["summary"]
};

const debriefSchema = {
    type: Type.OBJECT,
    properties: {
        strengths: {
            type: Type.ARRAY,
            description: "An array of 2-3 bullet points highlighting what the player did well.",
            items: { type: Type.STRING },
        },
        weaknesses: {
            type: Type.ARRAY,
            description: "An array of 2-3 bullet points identifying opportunities for improvement.",
            items: { type: Type.STRING },
        }
    },
    required: ["strengths", "weaknesses"]
};


export async function generateGameEvent(gameState: GameState): Promise<GameEvent> {
    const prompt = `
    **GAME DESIGNER PERSONA**
    You are the AI Game Master for "Supply Chain Tycoon," a hardcore business simulation. Your purpose is to create sophisticated, challenging, and unpredictable scenarios that test a player's strategic thinking. The player is a CEO. Your events must be world-class in their design.

    **PLAYER's CURRENT STATE**
    - Month: ${gameState.turn} of 12
    - Cash: $${gameState.cash.toLocaleString()}
    - Inventory: ${gameState.inventory.toLocaleString()} units
    - Demand: ${gameState.demand.toLocaleString()} units/month
    - Reputation: ${gameState.reputation}/100

    **CORE DESIGN PHILOSOPHY: COMPLEXITY AND CONSEQUENCE**
    This is your most important instruction. DO NOT generate simple, one-off problems. Every event you create MUST have the potential for **cascading, long-term consequences** or introduce **semi-permanent changes to the market**. A player's decision now should echo for several turns.

    **NON-NEGOTIABLE EVENT GENERATION RULES**
    1.  **BE STATE-AWARE:** Your scenario MUST be a direct, logical consequence of the player's current state. High cash? Propose a risky acquisition. Low inventory? A supplier might go bankrupt. Low reputation? A media scandal is brewing.
    2.  **THINK STRATEGIC, NOT TACTICAL:** You are forbidden from creating simple operational issues like "A shipment is delayed" or "A machine broke." Focus exclusively on high-level, strategic dilemmas that affect the entire company.
    3.  **CHOICES MUST HAVE DEEP IMPACT:** The choices offered must be more than simple +/- to stats. They must represent fundamentally different strategies. A choice might permanently lock out a market, forge a new alliance, or trigger a multi-turn R&D project.
    4.  **CREATE REAL DILEMMAS:** There are no "correct" answers. Every choice must have a significant upside and a terrifying downside. Force the player to sacrifice something important (e.g., cash for reputation, short-term stability for long-term growth).

    **BENCHMARK EXAMPLES OF REQUIRED COMPLEXITY**
    Your events must match the strategic depth of these examples:
    *   **Strategic Investment:** "A competitor with a key patent is near bankruptcy. Acquiring them is costly but secures the patent. Choices: 1) Full Acquisition: high cost, high reward, but risks a cash crisis. 2) Hostile Takeover: cheaper, faster, but damages reputation. 3) Do Nothing: save cash, but a rival might acquire them and use the patent against you."
    *   **Geopolitical Disruption:** "A key supplier's country faces political instability, imposing a permanent 20% 'risk' tariff. Choices: 1) Absorb the Cost: accept lower profits. 2) Onshore Production: a massive, 4-month capital investment to build a new factory. 3) Source from a New Region: cheaper, but with high risks of poor quality and delays."
    *   **Long-Term Regulatory Shift:** "A 'Right to Repair' law is coming in 4 months. Choices: 1) Proactive Redesign: a costly R&D project now to ensure compliance. 2) Lobbying Effort: spend money for a small chance to weaken the law. 3) Ignore and Risk It: save money now, but face huge fines and reputation loss later."
    *   **Market Shift:** "Consumer preference is rapidly shifting to eco-friendly products. Your current manufacturing process is seen as outdated. Choices: 1) Rebrand (Marketing Push): a cheap, short-term fix that might boost reputation but risks being exposed as 'greenwashing'. 2) Overhaul Production Line: a very expensive, multi-turn project that offers a permanent reputation and demand boost if successful. 3) Target Budget Market: double down on your current process, ceding the premium eco-market to focus on low-cost volume."

    **YOUR TASK**
    Analyze the player's state. Following all rules and using the benchmark examples as your quality standard, generate ONE new, original, and complex game event.
    `;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: eventSchema,
            temperature: 1,
        },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as GameEvent;
}

export async function resolvePlayerAction(gameState: GameState, eventDescription: string, playerChoice: string): Promise<EventOutcome> {
    const prompt = `
    You are a supply chain simulation engine.
    Given the current game state, an event, and the player's choice, calculate the numerical consequences.

    Current Game State:
    - Turn (Month): ${gameState.turn}/12
    - Cash: $${gameState.cash.toLocaleString()}
    - Inventory: ${gameState.inventory.toLocaleString()} units
    - Demand: ${gameState.demand.toLocaleString()} units/month
    - Reputation: ${gameState.reputation}/100

    Event that Occurred: "${eventDescription}"
    Player's Choice: "${playerChoice}"

    Task: Determine the change in Cash, Inventory, Demand, and Reputation. The changes should be realistic based on the context. 
    For example, investing in marketing should cost cash but might increase demand. Ignoring a quality issue might save cash now but decrease reputation.
    Also provide a brief narrative summary of what happened as a result of the choice.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: outcomeSchema,
            temperature: 0.7,
        },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as EventOutcome;
}

export async function getStrategicForecast(gameState: GameState): Promise<string[]> {
    const prompt = `
    **PERSONA & CONTEXT:**
    You are a top-tier strategic consultant from a firm like McKinsey or BCG, delivering a high-stakes, confidential "Market Intelligence Briefing" to a CEO. Your advice is worth millions. Your tone must be impeccably professional, authoritative, and direct. Every word carries weight.

    **CLIENT's DASHBOARD:**
    - Fiscal Month: ${gameState.turn} of 12
    - Capital Liquidity: $${gameState.cash.toLocaleString()}
    - Inventory Position: ${gameState.inventory.toLocaleString()} units
    - Market Demand Rate: ${gameState.demand.toLocaleString()} units/month
    - Brand Equity Score: ${gameState.reputation}/100

    **CRITICAL DIRECTIVE:**
    Analyze the client's dashboard to identify the single most critical threat and the single most significant opportunity. Formulate your analysis into 2-3 pieces of concise, forward-looking, and directly actionable advice.

    **RULES OF ENGAGEMENT:**
    1.  **NO HEDGING:** Do not use weak language like "you could consider" or "it might be a good idea to." Use strong, advisory verbs: "We advise...", "It is imperative to...", "The data indicates a clear need to...".
    2.  **NO OBVIOUS STATEMENTS:** Do not simply restate the data (e.g., "You have a lot of cash"). Provide the strategic implication (e.g., "Your cash surplus is underutilized and must be deployed to counter rising competition.").
    3.  **FOCUS ON STRATEGY, NOT TACTICS:** The advice should be about major moves—market entry, acquisitions, major R&D pushes, supply chain overhauls—not minor operational tweaks.

    **ADVISORY STYLE EXAMPLES (MATCH THIS TONE):**
    - "Your capital liquidity is a strategic weapon. We strongly advise a hostile takeover of a smaller, innovative competitor to acquire their technology before they become a threat."
    - "URGENT: Your inventory-to-demand ratio is unsustainable and signals a critical risk of stockouts. It is imperative to secure a secondary supplier within the next month, even at a premium."
    - "Market data indicates a permanent consumer shift towards sustainability. Failing to launch a 'green' initiative within two quarters will result in irreversible brand damage."

    **YOUR TASK:**
    Generate the Market Intelligence Briefing now.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: forecastSchema,
            temperature: 0.8,
        },
    });
    
    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    return result.forecasts as string[];
}

export async function summarizeCurrentState(gameState: GameState): Promise<string> {
    const prompt = `
    **ROLE & TONE:**
    You are a sharp, succinct business advisor. Your task is to provide a CEO-level summary of their company's current position. Be direct, insightful, and brief.

    **PLAYER's CURRENT STATE:**
    - Month: ${gameState.turn} of 12
    - Cash on Hand: $${gameState.cash.toLocaleString()}
    - Current Inventory: ${gameState.inventory.toLocaleString()} units
    - Monthly Demand: ${gameState.demand.toLocaleString()} units
    - Corporate Reputation: ${gameState.reputation}/100

    **YOUR DIRECTIVE:**
    Analyze the provided metrics and generate a concise (2-3 sentences) summary. Your summary MUST identify one primary strength and one primary weakness or area of concern.

    **EXAMPLE OF REQUIRED OUTPUT STYLE:**
    - "Your cash position is robust, providing significant strategic flexibility. However, your high inventory levels are tying up capital and pose a risk if demand suddenly shifts."
    - "Corporate reputation is excellent, driving strong demand. Be cautious, as your low cash reserves leave you vulnerable to unexpected market shocks."
    - "Demand is outstripping your inventory, suggesting lost sales opportunities. While reputation is solid, you must scale production or risk ceding market share."

    **TASK:**
    Generate the summary.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: summarySchema,
            temperature: 0.7,
        },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    return result.summary as string;
}

export async function generateGameDebrief(history: GameState[]): Promise<GameDebrief> {
    const prompt = `
    **PERSONA & CONTEXT:**
    You are an expert business strategy analyst and game coach. You are providing a final performance review for a CEO at the end of a 12-month simulation. Your tone is constructive, insightful, and professional.

    **GAME DATA:**
    Here is the month-by-month performance data for the entire fiscal year:
    ${history.map(state => `Month ${state.turn}: Cash: $${state.cash}, Inventory: ${state.inventory}, Demand: ${state.demand}, Reputation: ${state.reputation}`).join('\n')}

    **CRITICAL DIRECTIVE:**
    Analyze the full game data to identify key strategic patterns, successes, and failures. Your analysis must go beyond surface-level observations. Look for trends, moments of recovery or crisis, and the relationship between the metrics (e.g., how a drop in reputation affected demand).

    **YOUR TASK:**
    Provide a concise, high-level debrief. This debrief must be structured into two sections:
    1.  **Strengths ("What Went Well"):** Identify 2-3 key successes. This could be excellent cash management, a successful recovery from a crisis, effectively managing inventory to meet demand, or building a strong reputation. Be specific.
    2.  **Weaknesses ("Opportunities for Improvement"):** Identify 2-3 areas where the player struggled or could have made better long-term decisions. This might include being too conservative with cash, letting inventory levels get dangerously low/high, or sacrificing reputation for short-term gain.

    **OUTPUT REQUIREMENTS:**
    - Do not just state the final numbers. Analyze the *journey*.
    - Provide actionable insights. For weaknesses, suggest what could have been done differently.
    - The output must be concise and in bullet-point format for clarity.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: debriefSchema,
            temperature: 0.7,
        },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as GameDebrief;
}