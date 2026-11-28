/**
 * StudyMate AI — Development Testing Configuration
 *
 * SECURITY WARNING (IMPORTANT):
 * Any API key placed in frontend JavaScript or browser LocalStorage is PUBLICLY EXPOSED.
 * Anyone who opens DevTools, Views Page Source, or inspects network traffic can read it.
 *
 * - DO NOT hardcode or commit a real production API key in this file.
 * - For local development/testing ONLY, you may paste a temporary test key below OR
 *   enter it in the app's Settings page (stored in your browser's LocalStorage).
 * - For any public or shared deployment, ALWAYS route Gemini requests through a
 *   secure server-side API proxy where the key is stored in environment variables.
 */
window.StudyMateConfig = {
  // Leave blank in source code. Enter your test key here OR inside Settings -> AI Configuration.
  GEMINI_API_KEY: '',
  GEMINI_MODEL: 'gemini-3.8-flash',
  FALLBACK_MODELS: ['gemini-flash-latest', 'gemini-3.5-flash-lite']
};
