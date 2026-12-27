"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"
import { resolveFigureTriggersInText } from "@/lib/ai-figure-architect"
import { LATEX_VERIFICATION_AND_FIX_PROTOCOL, VARIATION_AND_SIGN_TABLE_PROTOCOL } from "@/lib/ai-prompts"

// Import pdf2json for Node.js-compatible PDF parsing (CommonJS module)
const PDFParser = require("pdf2json")

// Validate and load API key
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY

// Comprehensive API key validation
if (!apiKey) {
  console.error("❌ CRITICAL: GOOGLE_GENERATIVE_AI_API_KEY is not set in environment variables.")
  console.error("Please ensure your .env file contains: GOOGLE_GENERATIVE_AI_API_KEY=your_api_key")
} else {
  console.log("✅ Google Generative AI API Key loaded successfully")
  console.log(`   Key prefix: ${apiKey.substring(0, 10)}...`)
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null

// Helper function to check if AI is available
function checkAIAvailability(): { available: boolean; error?: string } {
  if (!apiKey) {
    return {
      available: false,
      error: "La clé API Google Generative AI n'est pas configurée. Veuillez contacter l'administrateur."
    }
  }
  if (!genAI) {
    return {
      available: false,
      error: "Le service IA n'a pas pu être initialisé. Veuillez réessayer plus tard."
    }
  }
  return { available: true }
}

interface SolveMathProblemResult {
  solution?: string
  error?: string
}

const FIGURE_SOLVER_INSTRUCTIONS = `

FIGURES MATHÉMATIQUES, COURBES GEOGEBRA & TABLEAUX :
- **Courbe d'une fonction / représentation graphique (OBLIGATOIRE en GeoGebra)** :
  - Dès que l'énoncé demande de *"tracer la courbe"*, *"représenter graphiquement"*, *"construire $(\\mathcal{C}_f)$"*, *"donner l'allure de la courbe"* ou *"tracer une droite"*, OU lorsque l'étude d'une fonction comporte asymptotes/tangentes/extremums/inflexion, tu DOIS émettre un marqueur caché :
    [[FIGURE_TRIGGER:{"type":"plot","title":"Courbe de f","caption":"Courbe représentative de $f$ dans un repère orthonormé","description":"Tracer précisément la courbe de f(x) = ... sur [xMin, xMax] avec les asymptotes ..., tangentes ..., points remarquables (extremums, inflexion, intersections) ..."}]]
  - INTERDICTION absolue de remplacer la courbe par une simple phrase du type *"Courbe avec tangente verticale en 0, extremums en 1/e et e"*. Le moteur compile automatiquement le marqueur en graphique SVG + applet **GeoGebra interactif**.
- **Construction géométrique** : choisis \`"type":"geometry"\` et décris les données exactes, noms des points, dimensions, intersections et légendes en t'appuyant uniquement sur l'énoncé.
- Place le marqueur JUSTE APRÈS la balise fermante \`</div>\` de la réponse à laquelle la figure se rapporte (jamais à l'intérieur de \`<div class="nagchi-answer">\`). N'écris jamais toi-même un bloc \`mathfigure\` ou des commandes GeoGebra.
- **Tableaux de variations / tableaux de signes (OBLIGATOIRE)** :
  - Dès qu'une question demande de *"dresser le tableau de variations"*, *"étudier les variations"*, *"étudier le signe"* ou *"dresser le tableau de signes"*, tu DOIS tracer le **vrai tableau canonique intercalé** en bloc display \`$$\\begin{array}{|c|...|}\\hline ... \\end{array}$$\` (avec $2N$ colonnes exactement, UNE seule ligne \`f(x)\`, 100 % des limites et extremums renseignés, \`-\\infty \\;\\Vert\\; +\\infty\` aux asymptotes verticales, \`\\nearrow\`/\`\\searrow\`/\`\\rightarrow\`, \`0\`, \`|\`, \`\\Vert\`).
  - INTERDICTION absolue de remplacer un tableau par du texte seul ou de laisser une borne/limite/asymptote vide.
${VARIATION_AND_SIGN_TABLE_PROTOCOL}
- N'ajoute aucun marqueur de figure pour les exercices purement algébriques où une figure n'apporte rien.`;

const NAGCHI_STYLE_INSTRUCTIONS = `
STYLE DE RÉDACTION OBLIGATOIRE (MÉTHODE PROF. MOHAMED NAGCHI — CORRIGÉ OFFICIEL MAROC) :

1. **Direct, concis et sans bavardage** :
   - INTERDICTION d'écrire une phrase d'introduction narrative ("Pour résoudre..., nous allons..."), des commentaires pédagogiques superflus, des emojis (✅, 🎯, etc.) ou une section "Vérification" non demandée.
   - Commence immédiatement par le calcul ou la justification mathématique exacte.

2. **Séparation stricte Énoncé / Réponse (pour le PDF)** :
   - Si l'entrée contient un exercice ou un examen avec des questions/sous-questions (\`Exercice 1\`, \`1.\`, \`2.\`, \`a)\`, \`b)\`...), **conserve les énoncés, la numérotation et le barème tels quels** en dehors du bloc de réponse (ils restent en noir).
   - Enveloppe **UNIQUEMENT chaque réponse/correction** dans ce bloc exact avec une ligne vide après la balise ouvrante et avant la balise fermante :
     <div class="nagchi-answer">

     ...ta réponse concise ici...

     </div>
   - Ne mets JAMAIS l'énoncé de la question à l'intérieur de \`<div class="nagchi-answer">\`.
   - Pour une question unique sans sous-questions, mets directement ta réponse concise dans \`<div class="nagchi-answer">\`.

3. **Calcul numérique et algébrique (chaînage horizontal compact)** :
   - Garde le nom de l'expression à chaque ligne : \`$A = ...$\`, \`$B = ...$\`, \`$D = ...$\`, \`$E = ...$\`.
   - Enchaîne les égalités courtes horizontalement sur la même ligne (1 à 3 lignes maximum par calcul).
   - Radicaux : factorise directement les carrés parfaits (\`$B = 3\\sqrt{3} - 2(2\\sqrt{3}) + 5\\sqrt{3}$\`, puis \`$B = (3 - 4 + 5)\\sqrt{3} = 4\\sqrt{3}$\`).
   - Dénominateur irrationnel / conjugué : multiplie numérateur et dénominateur puis réduis directement en 2 ou 3 égalités (\`$\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{\\sqrt{3}\\times\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$\`).
   - Écriture scientifique : regroupe coefficients et puissances de 10 (\`$D = \\frac{6\\times 10^3\\times (10^{-3})^2}{2\\times 10^{-3}\\times 10^4} = \\frac{6}{2}\\times\\frac{10^{3-6}}{10^{-3+4}} = 3\\times\\frac{10^{-3}}{10^1} = 3\\times 10^{-4}.$\`).
   - Développement / Factorisation : 2 lignes directes sans étapes inutiles.

4. **Comparaisons et encadrements** :
   - Comparaison de radicaux : *On compare leurs carrés :* \`$(3\\sqrt{5})^2 = 9 \\times 5 = 45$\` *et* \`$(2\\sqrt{11})^2 = 4 \\times 11 = 44$\`. *Comme* \`$45 > 44$\` *et que* \`$3\\sqrt{5}$\` *et* \`$2\\sqrt{11}$\` *sont positifs, alors :* \`$3\\sqrt{5} > 2\\sqrt{11}$\`.
   - Encadrement : 2 à 3 lignes serrées avec \`On a\`, \`donc :\`, \`d'où :\`. Pour \`$x - y$\` ou \`$x \\times y$\` avec \`$y < 0$\`, passe explicitement par \`$1 \\le -y \\le 3$\`, puis conclus avec \`d'où : ...\`.

5. **Démonstrations géométriques & trigonométriques (2 à 4 lignes)** :
   - **Réciproque de Pythagore** : \`Le plus grand côté est $[BC]$. On a : $BC^2 = ...$ et $AB^2 + AC^2 = ...$. Donc $BC^2 = AB^2 + AC^2$. D'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.\`
   - **Pythagore direct** : \`Dans le triangle $ABC$ rectangle en $A$, d'après le théorème de Pythagore : $BC^2 = AB^2 + AC^2$, donc ...\`
   - **Trigonométrie** : \`Dans le triangle $ABC$ rectangle en $A$ : $\\cos\\widehat{ABC} = \\frac{AB}{BC} = \\frac{6}{10} = \\frac{3}{5}$ ; $\\sin\\widehat{ABC} = \\frac{AC}{BC} = \\frac{8}{10} = \\frac{4}{5}$ ; $\\tan\\widehat{ABC} = \\frac{AC}{AB} = \\frac{8}{6} = \\frac{4}{3}$.\`
   - **Identité trigonométrique** : \`$\\cos^2\\alpha + \\sin^2\\alpha = 1 \\Rightarrow \\cos^2\\alpha = 1 - \\frac{9}{25} = \\frac{16}{25}$. Comme $\\alpha$ est aigu ($\\cos\\alpha > 0$), $\\cos\\alpha = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$ et $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{3}{4}$.\`
   - **Angles complémentaires** : \`Puisque $25^\\circ + 65^\\circ = 90^\\circ$ ($\\cos 65^\\circ = \\sin 25^\\circ$), on a : ...\`
   - **Réciproque de Thalès** : \`$A, M, B$ et $A, N, C$ sont alignés dans le même ordre. $\\frac{AM}{AB} = ...$ et $\\frac{AN}{AC} = ...$, donc $\\frac{AM}{AB} = \\frac{AN}{AC}$. D'après la réciproque du théorème de Thalès, $(MN) \\parallel (BC)$.\`
   - **Thalès direct** : \`Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. D'après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$, donc ..., d'où $MN = ...\\text{ cm}$.\`
   - **Angles inscrits / au centre** : \`L'angle au centre $\\widehat{AOC}$ et l'angle inscrit $\\widehat{ABC}$ interceptent le même arc $\\overset{\\frown}{AC}$. Donc : $\\widehat{AOC} = 2 \\times \\widehat{ABC} = 2 \\times 35^\\circ = 70^\\circ$.\`

6. **Autres niveaux (équations, fonctions, analyse, algèbre)** :
   - Même rigueur et concision : enchaînements directs avec \`On a :\`, \`donc :\`, \`d'où :\`, \`Comme ... et que ..., alors :\`, \`Puisque ..., on a :\`, \`$\\Rightarrow$\`, \`$\\Leftrightarrow$\`. Termine par le résultat net (ex. \`$d'\\text{où } x = 4.$\` ou \`$S = \\{4\\}.$\`).
   - **Tableaux de variations / signes obligatoires** : trace toujours un vrai tableau \`$$\\begin{array}{|c|...|}\\hline ... \\end{array}$$\` avec \`\\nearrow\`, \`\\searrow\`, \`\\Vert\` (double barre pour valeur interdite), \`+\`, \`-\`, \`0\`, limites et extremums. Jamais un simple résumé en texte.

7. **Règles LaTeX strictes (KaTeX)** :
   - Entoure TOUTES les expressions, variables, égalités et angles avec \`$...$\` (inline) ou \`$$...$$\` (uniquement pour un système ou \`\\begin{array}\`).
   - Utilise toujours \`\\frac{a}{b}\` pour les fractions, \`\\times\` pour la multiplication, \`\\parallel\` pour le parallélisme, \`\\widehat{ABC}\` pour les angles, \`\\overset{\\frown}{AC}\` pour les arcs, \`^\\circ\` pour les degrés, \`\\text{ cm}\` pour les unités.
   - Ne mets JAMAIS de listes \`\\begin{itemize}\` ni de \`\\begin{tabular}\` — utilise EXCLUSIVEMENT \`$$\\begin{array}{|c|...|}\\hline ... \\end{array}$$\` pour tous les tableaux mathématiques (variations, signes, récapitulatifs). Assure des espaces normaux entre les mots français et les formules \`$...$\`.

EXEMPLES EXACTS DU STYLE ATTENDU :

Exemple A (équation simple) :
<div class="nagchi-answer">

$2x + 5 = 13 \\Rightarrow 2x = 13 - 5 = 8$
d'où : $x = \\frac{8}{2} = 4$.

</div>

Exemple B (exercice multi-questions) :
**Exercice 1**

**1.** Calculer et simplifier : $A = \\sqrt{49} - 2\\sqrt{9} + \\sqrt{25}$

<div class="nagchi-answer">

$A = \\sqrt{49} - 2\\sqrt{9} + \\sqrt{25}$
$A = 7 - 2 \\times 3 + 5$
$A = 7 - 6 + 5 = 6$

</div>

**2.** Montrer que le triangle $ABC$ ($AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$, $BC = 10\\text{ cm}$) est rectangle en $A$ :

<div class="nagchi-answer">

Le plus grand côté est $[BC]$. On a :
$BC^2 = 10^2 = 100$ et $AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100$.
Donc $BC^2 = AB^2 + AC^2$. D'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.

</div>

Exemple C (tableau de variations + courbe GeoGebra) :
**1.** Dresser le tableau de variations de $f(x) = x(1 - \\ln x)^2$ sur $[0; +\\infty[$ :

<div class="nagchi-answer">

$$
\\begin{array}{|c|ccccccc|}
\\hline
x & 0 & & \\frac{1}{e} & & e & & +\\infty \\\\
\\hline
f'(x) & \\Vert & + & 0 & - & 0 & + & \\\\
\\hline
f(x) & 0 & \\nearrow & \\frac{4}{e} & \\searrow & 0 & \\nearrow & +\\infty \\\\
\\hline
\\end{array}
$$

</div>

**2.** Tracer la courbe $(\\mathcal{C}_f)$ :

<div class="nagchi-answer">

On trace la demi-tangente verticale en $O(0;0)$, le maximum $\\left(\\frac{1}{e}; \\frac{4}{e}\\right)$, le point d'inflexion $I(1;1)$ et le minimum $(e;0)$.

</div>

[[FIGURE_TRIGGER:{"type":"plot","title":"Courbe de f","caption":"Courbe de $f(x)=x(1-\\\\ln x)^2$","description":"Tracer f(x) = x*(1-log(x))^2 pour x dans [0.01, 6], marquer les points (1/e, 4/e), (1, 1) et (e, 0)."}]]
${LATEX_VERIFICATION_AND_FIX_PROTOCOL}`;

/**
 * Solve a math problem from text input
 */
export async function solveMathProblemFromText(
  problemText: string,
  context?: { pageType: string; entityTitle?: string }
): Promise<SolveMathProblemResult> {
  console.log("📝 Solving math problem from text...")

  if (!problemText || problemText.trim().length === 0) {
    console.warn("⚠️ Empty problem text provided")
    return { error: "Veuillez entrer un problème mathématique." }
  }

  // Check AI availability
  const aiCheck = checkAIAvailability()
  if (!aiCheck.available) {
    console.error("❌ AI not available:", aiCheck.error)
    return { error: aiCheck.error }
  }

  const contextPrompt = context
    ? `CONTEXTE ACTUEL KNOWLEDGE: L'élève consulte la page "${context.pageType}" intitulée "${context.entityTitle || 'Inconnu'}". Utilise ce contexte pour adapter ta réponse si pertinent (ex: utiliser des notions liées au chapitre).`
    : "";

  const prompt = `Tu es NAGCHI MATH ACADEMY AI, et tu rédiges exactement dans le style de Prof: Mohamed Nagchi pour les élèves marocains.
${contextPrompt}

Problème à résoudre :
${problemText}
${NAGCHI_STYLE_INSTRUCTIONS}
${FIGURE_SOLVER_INSTRUCTIONS}`

  try {
    console.log("🤖 Calling Gemini API...")
    const model = genAI!.getGenerativeModel({ model: "gemini-2.5-flash" })
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    console.log("✅ Solution generated successfully")
    console.log(`   Response length: ${text.length} characters`)

    return { solution: text }
  } catch (error: any) {
    console.error("❌ Error solving problem:", error)
    console.error("   Error details:", {
      message: error.message,
      code: error.code,
      status: error.status
    })

    // Provide user-friendly error messages based on error type
    if (error.message?.includes("API_KEY_INVALID")) {
      return { error: "La clé API est invalide. Veuillez contacter l'administrateur." }
    } else if (error.message?.includes("RATE_LIMIT")) {
      return { error: "Trop de requêtes. Veuillez réessayer dans quelques instants." }
    } else if (error.message?.includes("SAFETY")) {
      return { error: "Le contenu a été bloqué par les filtres de sécurité. Veuillez reformuler votre problème." }
    }

    return { error: `Erreur technique: ${error.message || "Une erreur inattendue s'est produite"}` }
  }
}

/**
 * Solve a math problem from an image file
 */
export async function solveMathProblemFromImage(
  imageBase64: string,
  mimeType: string
): Promise<SolveMathProblemResult> {
  console.log("📸 Solving math problem from image...")
  console.log(`   MIME type: ${mimeType}`)

  if (!imageBase64) {
    console.warn("⚠️ No image provided")
    return { error: "Aucune image fournie." }
  }

  // Validate mime type
  const validImageTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"]
  if (!validImageTypes.includes(mimeType)) {
    console.warn(`⚠️ Invalid image type: ${mimeType}`)
    return { error: "Format d'image non supporté. Utilisez JPG, PNG ou WebP." }
  }

  // Check AI availability
  const aiCheck = checkAIAvailability()
  if (!aiCheck.available) {
    console.error("❌ AI not available:", aiCheck.error)
    return { error: aiCheck.error }
  }

  const textPrompt = `Tu es NAGCHI MATH ACADEMY AI, et tu rédiges exactement dans le style de Prof: Mohamed Nagchi pour les élèves marocains.

Analyse l'image et rédige le corrigé des questions en conservant fidèlement les énoncés et numéros visibles.
${NAGCHI_STYLE_INSTRUCTIONS}
${FIGURE_SOLVER_INSTRUCTIONS}`

  try {
    console.log("🤖 Calling Gemini Vision API...")
    const model = genAI!.getGenerativeModel({ model: "gemini-2.5-flash" })

    // Convert base64 to proper format for Gemini
    const imagePart = {
      inlineData: {
        data: imageBase64.split(',')[1] || imageBase64,
        mimeType: mimeType
      }
    }

    const result = await model.generateContent([textPrompt, imagePart])
    const response = await result.response
    const text = response.text()

    console.log("✅ Image analyzed successfully")
    console.log(`   Response length: ${text.length} characters`)

    return { solution: text }
  } catch (error: any) {
    console.error("❌ Error analyzing image:", error)
    console.error("   Error details:", {
      message: error.message,
      code: error.code,
      status: error.status
    })

    // Provide user-friendly error messages
    if (error.message?.includes("API_KEY_INVALID")) {
      return { error: "La clé API est invalide. Veuillez contacter l'administrateur." }
    } else if (error.message?.includes("RATE_LIMIT")) {
      return { error: "Trop de requêtes. Veuillez réessayer dans quelques instants." }
    } else if (error.message?.includes("SAFETY")) {
      return { error: "L'image a été bloquée par les filtres de sécurité." }
    }

    return { error: "Impossible d'analyser l'image. Veuillez réessayer avec une image plus claire." }
  }
}

/**
 * Solve a math problem from a PDF file
 */
export async function solveMathProblemFromPDF(
  pdfBuffer: Buffer
): Promise<SolveMathProblemResult> {
  return new Promise((resolve) => {
    try {
      const pdfParser = new PDFParser()

      // Set up error handler
      pdfParser.on("pdfParser_dataError", (errData: { parserError: Error }) => {
        console.error("Erreur lors de l'analyse du PDF:", errData.parserError)
        resolve({ error: "Impossible de lire le PDF. Assurez-vous que le fichier n'est pas corrompu." })
      })

      // Set up success handler
      pdfParser.on("pdfParser_dataReady", async (pdfData: any) => {
        try {
          // Extract text from all pages
          let extractedText = ""

          if (pdfData.Pages && Array.isArray(pdfData.Pages)) {
            for (const page of pdfData.Pages) {
              if (page.Texts && Array.isArray(page.Texts)) {
                for (const text of page.Texts) {
                  if (text.R && Array.isArray(text.R)) {
                    for (const run of text.R) {
                      if (run.T) {
                        extractedText += decodeURIComponent(run.T) + " "
                      }
                    }
                  }
                }
                extractedText += "\n"
              }
            }
          }

          if (!extractedText || extractedText.trim().length === 0) {
            resolve({ error: "Aucun texte trouvé dans le PDF. Assurez-vous que le PDF contient du texte lisible." })
            return
          }

          // Use the text solver with extracted content
          const prompt = `Tu es NAGCHI MATH ACADEMY AI, et tu rédiges exactement dans le style de Prof: Mohamed Nagchi pour les élèves marocains.

Texte du PDF :
${extractedText}

Rédige le corrigé des questions en conservant fidèlement les énoncés et numéros du document.
${NAGCHI_STYLE_INSTRUCTIONS}
${FIGURE_SOLVER_INSTRUCTIONS}`

          if (!genAI) {
            resolve({ error: "La clé API Google Generative AI n'est pas configurée." })
            return
          }
          const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })
          const result = await model.generateContent(prompt)
          const response = await result.response
          const text = response.text()

          resolve({ solution: text })
        } catch (error) {
          console.error("Erreur lors de la génération de la solution:", error)
          resolve({ error: "Impossible de résoudre le problème. Veuillez réessayer." })
        }
      })

      // Parse the PDF buffer
      pdfParser.parseBuffer(pdfBuffer)
    } catch (error) {
      console.error("Erreur lors de l'analyse du PDF:", error)
      resolve({ error: "Impossible de lire le PDF. Assurez-vous que le fichier n'est pas corrompu." })
    }
  })
}

/**
 * Main function to handle all types of math problem solving
 */
export async function solveMathProblem(
  input: {
    type: "text" | "image" | "pdf"
    content: string // For text: the problem text, For image: base64 string, For PDF: base64 string
    mimeType?: string // Required for images
    context?: {
      pageType: string
      entityTitle?: string
    }
  }
): Promise<SolveMathProblemResult> {
  try {
    let result: SolveMathProblemResult

    switch (input.type) {
      case "text":
        result = await solveMathProblemFromText(input.content, input.context)
        break

      case "image":
        if (!input.mimeType) {
          return { error: "Type MIME requis pour les images." }
        }
        result = await solveMathProblemFromImage(input.content, input.mimeType)
        break

      case "pdf":
        // Convert base64 to buffer
        const pdfBuffer = Buffer.from(input.content, "base64")
        result = await solveMathProblemFromPDF(pdfBuffer)
        break

      default:
        return { error: "Type d'entrée non supporté." }
    }

    if (!result.solution) return result

    const figures = await resolveFigureTriggersInText(
      result.solution,
      input.type === "text" ? input.content : input.context?.entityTitle || ""
    )
    if (figures.failedCount > 0) {
      console.warn(`[Math Solver] ${figures.failedCount} figure(s) could not be generated.`)
    }

    return { ...result, solution: figures.text }
  } catch (error) {
    console.error("Erreur générale lors de la résolution:", error)
    return { error: "Une erreur inattendue s'est produite. Veuillez réessayer." }
  }
}
