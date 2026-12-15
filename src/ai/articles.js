// Hook for Claude-written newsletter articles (planned as the next feature).
//
// Every story box on a newsletter page is a text element with
// `role: 'article'`, a shared `articleId` linking it to its headline, and a
// `notes` field where the user jots a short brief ("Emma's soccer season,
// they won the final, coach Dave"). The editor already shows those notes and
// a "Write it for me" button that calls `draftArticle` below.
//
// To turn the feature on later:
//   1. Implement `draftArticle` (for example through a small Electron IPC
//      handler that calls the Claude API, so the API key never lives in the
//      web page).
//   2. Make `aiWritingAvailable` return true when it is set up.
// The editor will then put the returned headline and story into the boxes.

export function aiWritingAvailable() {
  return false
}

/**
 * @param {object} req
 * @param {string} req.notes      the user's short brief for this story
 * @param {string} req.headline   current headline text (may be a placeholder)
 * @param {number} req.words      rough length that fits the box
 * @param {string} [req.tone]     e.g. 'warm', 'funny', 'newsy'
 * @returns {Promise<{ headline?: string, text: string }>}
 */
export async function draftArticle(req) {
  void req
  throw new Error('AI writing is not set up yet. It is coming in a future version of HoboPress.')
}

// Roughly how many words fit in a text box, so a drafted story can be
// asked for at the right length.
export function wordsThatFit(el) {
  const cols = el.columns || 1
  const charsPerLine = (el.w / cols / (el.fontSize * 0.5)) * cols
  const lines = el.h / (el.fontSize * (el.lineHeight || 1.2))
  return Math.max(20, Math.round((charsPerLine * lines) / 6))
}
