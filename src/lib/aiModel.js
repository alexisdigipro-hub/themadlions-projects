/* The AI model (Alex, 2 Dec 2026: the newest by default). An older Claude model kept in Settings (the 3 and 4
   families, the old default claude-sonnet-4-6) is read as the newest, so nobody has to change it by hand. */
export const AI_MODEL = 'claude-opus-5-5'
export const freshModel = (m) => (!m || /^claude-(3|instant|2|(opus|sonnet|haiku)-(3|4))/i.test(String(m).trim()) ? AI_MODEL : String(m).trim())
