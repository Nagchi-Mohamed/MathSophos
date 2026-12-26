import { generateText as aiGenerateText } from "ai"
import { google } from "@ai-sdk/google"
import { openai } from "@ai-sdk/openai"
import { repairLatexJsonBeforeParse } from "./latex-repair"
import { LATEX_VERIFICATION_AND_FIX_PROTOCOL } from "./ai-prompts"

export interface ModelConfig {
  provider: 'google' | 'openai' | 'anthropic'
  modelId: string
}

export function getModel(config: ModelConfig) {
  if (config.provider === 'google') {
    return google(config.modelId)
  }
  if (config.provider === 'openai') {
    return openai(config.modelId)
  }
  throw new Error(`Unsupported provider: ${config.provider}`)
}

/**
 * System prompt with strict LaTeX formatting rules
 * This is prepended to all AI generation prompts to ensure clean, renderable output
 */
export const LATEX_FORMATTING_SYSTEM_PROMPT = `# STRICT LaTeX FORMATTING RULES - MUST FOLLOW EXACTLY

## CRITICAL RULES:

1. **MATH DELIMITERS:**
   - Use $expression$ for inline math (NO spaces: "$x$" ✓ | "$ x $" ✗)
   - Use $$expression$$ for display math on its own line
   - NEVER mix $ $ and \\( \\) delimiters

2. **TABLE FORMATTING - ABSOLUTE RULES:**
   - NEVER split math expressions across table cells
   - WRONG: | $ | q | < 1$ |
   - CORRECT: | Condition | $|q| < 1$ |
   - Each cell must contain COMPLETE expressions only

3. **COMPLETENESS:**
   - Every $ must have a matching $
   - Every { must have a matching }
   - Every \\begin must have a matching \\end
   - NO line breaks inside math expressions

4. **GEOMETRIC SERIES TABLE TEMPLATE:**
| Expression | Condition | Convergence | Sum Formula |
|---|---|---|---|
| $\\sum_{n=0}^{\\infty} q^n$ | $|q| < 1$ | Converges | $\\frac{1}{1-q}$ |
| $\\sum_{n=1}^{\\infty} q^n$ | $|q| < 1$ | Converges | $\\frac{q}{1-q}$ |
| $\\sum_{n=k}^{\\infty} q^n$ | $|q| < 1$ | Converges | $\\frac{q^k}{1-q}$ |

5. **VALIDATION BEFORE OUTPUT:**
   - Count $ symbols: must be EVEN
   - No math in table | separators
   - All expressions complete in single cells
   - No spaces between $ and expression

FAILURE TO FOLLOW THESE RULES WILL CAUSE RENDERING ERRORS.

${LATEX_VERIFICATION_AND_FIX_PROTOCOL}`;

/**
 * Improves raw AI response text by fixing common LaTeX vs JSON escaping issues
 * before JSON parsing, preserving valid escapes while escaping LaTeX commands.
 */
export function fixLatexJsonEscapes(jsonString: string): string {
  return repairLatexJsonBeforeParse(jsonString)
}

export const generateText = aiGenerateText
