import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_COLLEGE,
  blue,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.COLLEGE_3AC;
const STREAM = "3ème Année Collège (3APIC)";
const TEXTBOOK = "Al Moufid / Univers Maths / Maxi Maths 3AC";

export const FICHES_3AC_S2: FicheSeedRecord[] = [
  // =========================================================================
  // 3AC-S2-10 : Équations et inéquations
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations et inéquations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du 1er degré à une inconnue dans $\\mathbb{R}$ (y compris à coefficients rationnels ou irrationnels).\n" +
      "- Factoriser une expression algébrique pour résoudre une équation se ramenant au produit nul ($A \\times B = 0$) ou à $x^2 = a$.\n" +
      "- Résoudre une inéquation du 1er degré à une inconnue dans $\\mathbb{R}$ et représenter graphiquement l'ensemble de ses solutions sur une droite graduée.\n" +
      "- Modéliser et résoudre des situations-problèmes numériques ou géométriques par une équation ou une inéquation.",
    programContents:
      "- Équations du 1er degré à une inconnue dans $\\mathbb{R}$ (cas général et cas particuliers).\n" +
      "- Équations se ramenant au produit nul ($A \\times B = 0$) et équation $x^2 = a$.\n" +
      "- Inéquations du 1er degré à une inconnue et représentation graphique des solutions (orientation du crochet).\n" +
      "- Résolution de problèmes concrets.",
    pedagogicalGuidelines:
      "Consolider les acquis de 2AC sur les équations en intégrant les nombres réels (racines carrées) et les identités remarquables pour la factorisation. Insister sur le changement de sens de l'inégalité lors de la multiplication ou division par un nombre strictement négatif, et sur l'orientation rigoureuse du crochet sur la droite graduée. Hors programme : polynômes de degré $\\ge 3$, discriminant $\\Delta$ du 2nd degré et notation formelle des intervalles (réservés au Tronc Commun).",
    prerequisites:
      "- Équations du 1er degré dans $\\mathbb{Q}$ (2AC).\n" +
      "- Développement, factorisation et identités remarquables (3AC S1).\n" +
      "- Racines carrées et ordre et opérations dans $\\mathbb{R}$ (3AC S1).",
    extensions:
      "- Systèmes de deux équations du 1er degré à deux inconnues (3AC S2).\n" +
      "- Fonctions linéaires et affines (3AC S2).\n" +
      "- Équations, inéquations du 2nd degré et tableaux de signes (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver les règles d'égalité et de transposition vues en 2AC.\n" +
            "- Introduire des équations contenant des parenthèses, des dénominateurs et des racines carrées.\n" +
            "- Faire dégager la discussion complète de $ax + b = 0$ selon les valeurs de $a$ et $b$.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations du 1er degré à une inconnue dans $\\mathbb{R}$ :")}\n${green("- Définition et propriété :")}\n${green("- Cas particuliers :")}\n${green("- Méthode et exemples résolus :")}`,
          evalEnseignant:
            "- Proposer l'application sur des équations à dénominateurs et radicaux.\n- Donner des recommandations sur la factorisation par $x$ lors de coefficients irrationnels.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un père a $42$ ans et son fils a $12$ ans. Dans combien d'années l'âge du père sera-t-il le triple de celui de son fils ?\n` +
            "2) Trouver le nombre réel $x$ vérifiant : $x\\sqrt{2} - 3 = x + 1$ (indication : regrouper les termes en $x$ puis factoriser par $x$).\n" +
            "3) Peut-on trouver un réel $x$ tel que $2(x + 3) = 2x + 5$ ? Et tel que $3(x - 1) = 3x - 3$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations du 1er degré à une inconnue dans $\\mathbb{R}$ :")}`,
          `${green("Définition :")} Soient $a$ et $b$ deux nombres réels. Toute égalité pouvant s'écrire sous la forme $ax + b = 0$ est appelée ${blue("équation du premier degré à une inconnue $x$")}.\n` +
            "Résoudre cette équation dans $\\mathbb{R}$ consiste à déterminer tous les nombres réels $x$ qui vérifient l'égalité.",
          `${green("Propriété (Discussion de $ax + b = 0$) :")}\n` +
            "• Si $a \\neq 0$, l'équation admet une **unique solution** : $x = -\\frac{b}{a}$. On écrit $S = \\left\\{-\\frac{b}{a}\\right\\}$.\n" +
            "• Si $a = 0$ et $b \\neq 0$, l'égalité devient $0 \\cdot x = -b$ (impossible) : l'équation n'admet **aucune solution**, $S = \\emptyset$.\n" +
            "• Si $a = 0$ et $b = 0$, l'égalité $0 \\cdot x = 0$ est toujours vraie : **tout réel est solution**, $S = \\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Résoudre dans $\\mathbb{R}$ les équations suivantes :\n` +
              "$a)\\; 5x - 7 = 2x + 8$\n" +
              "$b)\\; \\frac{2x - 3}{4} - \\frac{x + 1}{2} = \\frac{5}{4}$\n" +
              "$c)\\; x\\sqrt{3} - 2 = 2x + \\sqrt{3}$\n" +
              "$d)\\; 3(2x - 1) - 6x = 4$",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples résolus :")}\n` +
              "• **Exemple 1 (avec fractions) :** $\\frac{x - 1}{3} - \\frac{2x + 1}{6} = \\frac{1}{2}$.\n" +
              "On réduit au même dénominateur $6$ : $\\frac{2(x - 1) - (2x + 1)}{6} = \\frac{3}{6}$, soit $2x - 2 - 2x - 1 = 3 \\text{ équivaut à } 0 \\cdot x = 6$, donc $S = \\emptyset$.\n" +
              "• **Exemple 2 (avec racines carrées) :** $x\\sqrt{2} - 3 = x + 1 \\text{ équivaut à } x\\sqrt{2} - x = 1 + 3 \\text{ équivaut à } x(\\sqrt{2} - 1) = 4$.\n" +
              "D'où $x = \\frac{4}{\\sqrt{2} - 1} = \\frac{4(\\sqrt{2} + 1)}{(\\sqrt{2})^2 - 1^2} = 4(\\sqrt{2} + 1) = 4\\sqrt{2} + 4$.",
            `${green("Remarque :")} Pour éliminer la racine carrée au dénominateur, on multiplie toujours par l'expression conjuguée.`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'application de la séance 1 (vérification de la rationalisation du dénominateur).",
          tissageEnseignant:
            "- Faire émerger la propriété du produit nul à partir de valeurs numériques.\n" +
            "- Montrer l'importance de tout regrouper dans un même membre pour se ramener à $= 0$ puis factoriser.",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Équation produit nul et équation $x^2 = a$ :")}\n${green("- Propriété du produit nul :")}\n${green("- Équation $x^2 = a$ :")}\n${green("- Exemples résolus :")}`,
          evalEnseignant:
            "- Proposer des équations déjà factorisées, puis des équations nécessitant facteur commun ou identité remarquable.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soient $A$ et $B$ deux nombres réels. Si $A \\times B = 0$, que peut-on dire de $A$ ou de $B$ ?\n` +
            "2) On pose $E(x) = (2x - 1)^2 - 9$.\n" +
            "   a) Factoriser $E(x)$ à l'aide d'une identité remarquable.\n" +
            "   b) En déduire les solutions de l'équation $(2x - 1)^2 - 9 = 0$.\n" +
            "3) Résoudre de même $x^2 - 7 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équation produit nul et équation $x^2 = a$ :")}`,
          `${green("Propriété 1 (Produit nul) :")} Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :\n` +
            "$$A \\times B = 0 \\text{ équivaut à } A = 0 \\;\\text{ ou }\\; B = 0$$",
          `${green("Propriété 2 (Équation $x^2 = a$) :")} Soit $a$ un nombre réel.\n` +
            "• Si $a > 0$, l'équation $x^2 = a$ (c'est-à-dire $(x - \\sqrt{a})(x + \\sqrt{a}) = 0$) admet **deux solutions** : $\\sqrt{a}$ et $-\\sqrt{a}$.\n" +
            "• Si $a = 0$, l'équation $x^2 = 0$ admet une **unique solution** : $x = 0$.\n" +
            "• Si $a < 0$, l'équation $x^2 = a$ n'admet **aucune solution** car un carré est toujours positif ou nul.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Résoudre dans $\\mathbb{R}$ les équations suivantes :\n` +
              "$a)\\; (3x - 5)(x + \\sqrt{3}) = 0$\n" +
              "$b)\\; 4x^2 - 12x + 9 = 0$\n" +
              "$c)\\; (x + 2)(3x - 1) - (x + 2)(x + 5) = 0$\n" +
              "$d)\\; x^2 - 11 = 0$ ; $e)\\; 2x^2 + 5 = 0$",
          ].join("<br><br>"),
          cours: [
            `${green("Méthode (Se ramener à un produit nul) :")} Pour résoudre une équation de degré $2$ en 3AC :\n` +
              "1. On transpose tous les termes dans le premier membre pour obtenir $= 0$.\n" +
              "2. On **factorise** (facteur commun ou identité remarquable : $a^2 - b^2$, $a^2 \\pm 2ab + b^2$).\n" +
              "3. On applique la règle du produit nul.",
            `${green("Exemples résolus :")}\n` +
              "• **Exemple 1 :** $9x^2 - 4 + (3x - 2)(x + 1) = 0 \\text{ équivaut à } (3x - 2)(3x + 2) + (3x - 2)(x + 1) = 0$\n" +
              "$ \\text{ équivaut à } (3x - 2)[(3x + 2) + (x + 1)] = 0 \\text{ équivaut à } (3x - 2)(4x + 3) = 0$.\n" +
              "Donc $3x - 2 = 0$ ou $4x + 3 = 0$, soit $x = \\frac{2}{3}$ ou $x = -\\frac{3}{4}$. Ainsi $S = \\left\\{-\\frac{3}{4} ; \\frac{2}{3}\\right\\}$.\n" +
              "• **Exemple 2 :** $(x - 1)^2 = 5 \\text{ équivaut à } x - 1 = \\sqrt{5}$ ou $x - 1 = -\\sqrt{5}$, d'où $S = \\{1 - \\sqrt{5} ; 1 + \\sqrt{5}\\}$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les inéquations du 1er degré par une comparaison de deux tarifs.\n" +
            "- Insister sur la conservation ou le renversement du sens de l'inégalité.\n" +
            "- Faire maîtriser la représentation graphique sur une droite graduée (point plein/ouvert et sens du crochet).",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Inéquations du 1er degré dans $\\mathbb{R}$ :")}\n${green("- Définition et règles de résolution :")}\n${green("- Représentation sur une droite graduée :")}`,
          evalEnseignant:
            "- Proposer des inéquations à coefficients négatifs et fractionnaires, avec représentation graphique systématique.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une salle de sport propose deux formules :\n` +
            "• **Formule A :** $25\\text{ DH}$ par séance (sans abonnement).\n" +
            "• **Formule B :** un abonnement annuel de $180\\text{ DH}$ puis $15\\text{ DH}$ par séance.\n" +
            "1) Exprimer le coût de $x$ séances avec la formule A puis avec la formule B.\n" +
            "2) Traduire par une inégalité la phrase : « La formule B est strictement plus avantageuse que la formule A ».\n" +
            "3) Résoudre cette inégalité puis vérifier avec $x = 18$ et $x = 19$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Inéquations du 1er degré à une inconnue dans $\\mathbb{R}$ :")}`,
          `${green("Définition :")} Une ${blue("inéquation du 1er degré à une inconnue $x$")} est une inégalité pouvant se mettre sous l'une des formes $ax + b < 0$, $ax + b \\le 0$, $ax + b > 0$ ou $ax + b \\ge 0$ ($a, b \\in \\mathbb{R}$).`,
          `${green("Propriétés (Règles de résolution) :")} En utilisant les règles de l'ordre dans $\\mathbb{R}$ :\n` +
            "1. On peut **ajouter ou soustraire** un même nombre aux deux membres sans changer le sens.\n" +
            "2. On peut **multiplier ou diviser** les deux membres par un même nombre **strictement positif** ($k > 0$) sans changer le sens.\n" +
            "3. Lorsqu'on multiplie ou divise les deux membres par un même nombre **strictement négatif** ($k < 0$), on **change le sens** de l'inégalité.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Résoudre dans $\\mathbb{R}$ les inéquations suivantes et représenter les solutions sur une droite graduée :\n` +
              "$a)\\; 5x - 7 \\le 2x + 5$\n" +
              "$b)\\; 3 - 4x > 11$\n" +
              "$c)\\; \\frac{x - 1}{3} - \\frac{2x + 1}{6} \\ge \\frac{1}{2}$\n" +
              "$d)\\; x\\sqrt{2} - 1 < 2x + 3$" +
              ggbBlock({
                type: "numberline",
                caption: "Solutions de -4x + 3 > 11 soit x < -2 (borne -2 exclue)",
                min: -6,
                max: 3,
                step: 1,
                intervals: [
                  { from: "-inf", to: -2, rightClosed: false, color: "#dc2626", label: "x < -2" },
                ],
                points: [{ value: -2, label: "-2", filled: false, color: "#dc2626" }],
              }),
          ].join("<br><br>"),
          cours: [
            `${green("Représentation graphique des solutions :")}\n` +
              "• Inégalité **large** ($\\le$ ou $\\ge$) : la borne est **incluse** (point plein / crochet tourné **vers** la partie solution).\n" +
              "• Inégalité **stricte** ($<$ ou $>$) : la borne est **exclue** (point creux / crochet tourné **à l'opposé** de la partie solution)." +
              ggbBlock({
                type: "numberline",
                caption: "Solutions de 2x - 3 >= 0 soit x >= 1,5 (borne 3/2 incluse)",
                min: -2,
                max: 5,
                step: 1,
                intervals: [
                  { from: 1.5, to: "+inf", leftClosed: true, color: "#2563eb", label: "x >= 3/2" },
                ],
                points: [{ value: 1.5, label: "3/2", filled: true, color: "#2563eb" }],
              }),
            `${green("Exemple résolu :")} $-4x + 3 > 11 \\text{ équivaut à } -4x > 8 \\text{ équivaut à } x < \\frac{8}{-4} \\text{ équivaut à } x < -2$.\n` +
              "Les solutions sont tous les nombres réels strictement inférieurs à $-2$.",
          ].join("<br><br>"),
          notes:
            "Piège classique : diviser par un nombre négatif (comme $-4$) impose de **changer le sens** de l'inégalité.",
        },
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Structurer la démarche de mise en équation ou en inéquation en 4 étapes obligatoires.\n" +
            "- Insister sur l'interprétation concrète des solutions (nombre entier positif, unité, contrainte géométrique).",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Résolution de problèmes :")}\n${green("- Les 4 étapes de la mise en équation / inéquation :")}\n${green("- Exemple type résolu (géométrie) :")}`,
          evalEnseignant:
            "- Proposer un problème géométrique et un problème économique à modéliser puis résoudre.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} La longueur d'un rectangle dépasse sa largeur de $5\\text{ cm}$.\n` +
            "On note $x$ la largeur du rectangle (avec $x > 0$).\n" +
            "1) Exprimer sa longueur et son périmètre en fonction de $x$.\n" +
            "2) Pour quelles valeurs de $x$ le périmètre de ce rectangle est-il supérieur ou égal à $34\\text{ cm}$ et inférieur à $54\\text{ cm}$ ?",
          `${red("Application :")} Dans un collège, le prix d'un cahier est $x\\text{ DH}$ et celui d'un stylo est $(x - 4)\\text{ DH}$.\n` +
            "1) Salma achète $3$ cahiers et $5$ stylos pour $52\\text{ DH}$. Trouver le prix d'un cahier et d'un stylo.\n" +
            "2) Karim dispose de $60\\text{ DH}$ et veut acheter $4$ cahiers et $n$ stylos. Combien de stylos peut-il acheter au maximum ?",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Résolution de problèmes :")}`,
          `${green("Méthode (Les 4 étapes) :")}\n` +
            "1. **Choix de l'inconnue :** désigner par $x$ (ou une autre lettre) la grandeur cherchée en précisant son unité et ses contraintes ($x > 0$, entier naturel...).\n" +
            "2. **Mise en équation (ou inéquation) :** traduire les données de l'énoncé par une relation mathématique.\n" +
            "3. **Résolution :** résoudre l'équation ou l'inéquation obtenue.\n" +
            "4. **Vérification et conclusion :** vérifier la cohérence avec l'énoncé et rédiger la phrase de réponse.",
          `${green("Exemple résolu :")} Un triangle a pour côtés $x$, $x + 2$ et $x + 4$ (en $\\text{cm}$). Pour quelle valeur de $x$ son périmètre vaut-il $30\\text{ cm}$ ?\n` +
            "• Choix : soit $x > 0$ le plus petit côté. • Équation : $x + (x + 2) + (x + 4) = 30$.\n" +
            "• Résolution : $3x + 6 = 30 \\text{ équivaut à } 3x = 24 \\text{ équivaut à } x = 8$. • Vérification : $8 + 10 + 12 = 30$ (et $8 + 10 > 12$). Les côtés mesurent $8\\text{ cm}$, $10\\text{ cm}$ et $12\\text{ cm}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 10 : « Équations et inéquations »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Équations et inéquations »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 10 : « Équations et inéquations »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 10 : « Équations et inéquations »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Équations et inéquations »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{R}$ :\n" +
            "  $1)\\; 4(x - 2) - 3(2x + 1) = 5x - 18$ ; $2)\\; \\frac{3x - 1}{5} - \\frac{x + 2}{2} = \\frac{1}{10}$ ;\n" +
            "  $3)\\; (2x - \\sqrt{5})(3x + 1) = 0$ ; $4)\\; 9x^2 - 16 = 0$.\n" +
            "• **Exercice 2 :** Résoudre dans $\\mathbb{R}$ et représenter graphiquement les solutions :\n" +
            "  $1)\\; 2x - 5 \\le 5x + 4$ ; $2)\\; \\frac{2 - x}{3} > \\frac{x + 4}{6}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** On pose $A(x) = (3x - 2)^2 - (x + 4)^2$.\n" +
            "  $1)$ Développer et réduire $A(x)$.\n" +
            "  $2)$ Factoriser $A(x)$ puis résoudre l'équation $A(x) = 0$.\n" +
            "• **Exercice 4 :** Résoudre $(2x - 1)(x + 3) + 4x^2 - 1 = 0$ et $x\\sqrt{5} - 2 \\ge 3x - \\sqrt{5}$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 5 :** Un terrain rectangulaire $ABCD$ a pour longueur $AB = 20\\text{ m}$ et largeur $AD = 12\\text{ m}$. On place $M \\in [AB]$ et $N \\in [AD]$ tels que $AM = AN = x$ (avec $0 < x < 12$).\n" +
            "  $1)$ Exprimer en fonction de $x$ l'aire $\\mathcal{A}_1$ du triangle $AMN$ et l'aire $\\mathcal{A}_2$ du polygone $BCDNM$.\n" +
            "  $2)$ Pour quelles valeurs de $x$ l'aire du polygone $BCDNM$ est-elle inférieure ou égale à $208\\text{ m}^2$ ?\n" +
            "  $3)$ Déterminer $x$ pour que $\\mathcal{A}_1$ soit égale au sixième de l'aire totale du rectangle $ABCD$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-11 : Systèmes d'équations
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Systèmes d'équations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une équation du 1er degré à deux inconnues et vérifier si un couple $(x; y)$ en est solution.\n" +
      "- Résoudre algébriquement un système de deux équations du 1er degré à deux inconnues par substitution et par combinaison linéaire.\n" +
      "- Interpréter et résoudre graphiquement un système comme l'intersection de deux droites dans un repère.\n" +
      "- Mettre en système et résoudre un problème concret à deux inconnues.",
    programContents:
      "- Équation du 1er degré à deux inconnues ($ax + by = c$) et couple solution.\n" +
      "- Système de deux équations du 1er degré à deux inconnues.\n" +
      "- Méthodes algébriques : substitution et combinaison linéaire.\n" +
      "- Résolution graphique (droites sécantes, parallèles, confondues) et résolution de problèmes.",
    pedagogicalGuidelines:
      "Relier l'existence et l'unicité de la solution au fait que les deux droites ont des coefficients directeurs différents ($m_1 \\neq m_2$). Entraîner l'élève à choisir la méthode algébrique la plus économique selon les coefficients du système. Hors programme : méthode des déterminants (Cramer) et systèmes à 3 inconnues (réservés au Tronc Commun).",
    prerequisites:
      "- Équations du 1er degré à une inconnue (3AC S2).\n" +
      "- Calcul algébrique dans $\\mathbb{R}$ et équation réduite d'une droite.",
    extensions:
      "- Équation d'une droite et fonctions affines (3AC S2).\n" +
      "- Systèmes par déterminant, systèmes d'inéquations et programmation linéaire (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire l'équation à deux inconnues et la notion de couple solution via une situation d'achat.\n" +
            "- Dégager la méthode de substitution lorsque l'un des coefficients vaut $1$ ou $-1$.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Système de deux équations du 1er degré :")}\n${green("- Définitions :")}\n${red("II. Méthode de substitution :")}\n${green("- Principe et exemple détaillé :")}`,
          evalEnseignant:
            "- Faire vérifier des couples solutions puis résoudre deux systèmes par substitution.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Au marché de Fès, $2\\text{ kg}$ d'oranges et $3\\text{ kg}$ de pommes coûtent $43\\text{ DH}$, tandis que $1\\text{ kg}$ d'oranges et $2\\text{ kg}$ de pommes coûtent $26\\text{ DH}$.\n` +
            "On note $x$ le prix d'un kg d'oranges et $y$ celui d'un kg de pommes.\n" +
            "1) Traduire chaque information par une équation d'inconnues $x$ et $y$.\n" +
            "2) Vérifier si les couples $(6; 10)$ et $(8; 9)$ vérifient la première équation, puis la deuxième.\n" +
            "3) À partir de la deuxième équation, exprimer $x$ en fonction de $y$, puis remplacer dans la première pour trouver $x$ et $y$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation et système de deux équations du 1er degré à deux inconnues :")}`,
          `${green("Définition 1 :")} Soient $a, b, c \\in \\mathbb{R}$. Toute équation de la forme $ax + by = c$ est une ${blue("équation du 1er degré à deux inconnues")}. Elle admet une infinité de couples solutions $(x; y)$.`,
          `${green("Définition 2 :")} Un ${blue("système de deux équations du 1er degré à deux inconnues $x$ et $y$")} est de la forme :\n` +
            "$$(S) : \\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$$\n" +
            "Résoudre $(S)$, c'est trouver **tous les couples $(x ; y)$** qui vérifient **simultanément** les deux équations.",
          `${red("II. Méthode de substitution :")}`,
          `${green("Principe :")} On isole une inconnue ($x$ ou $y$) dans l'une des équations, puis on remplace (substitue) cette expression dans l'autre équation afin d'obtenir une équation à une seule inconnue.`,
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Le couple $(2; -1)$ est-il solution du système $\\begin{cases} 3x + 2y = 4 \\\\ x - 5y = 7 \\end{cases}$ ?\n` +
              "2) Résoudre par substitution :\n" +
              "$S_1 : \\begin{cases} x - 2y = 3 \\\\ 3x + 5y = 20 \\end{cases}$ ; $S_2 : \\begin{cases} 4x + y = 7 \\\\ 3x - 2y = 8 \\end{cases}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu (par substitution) :")} Résolvons $S_1 : \\begin{cases} x - 2y = 3 & (1) \\\\ 3x + 5y = 20 & (2) \\end{cases}$\n` +
              "• D'après $(1)$, on exprime $x$ en fonction de $y$ : $x = 2y + 3$.\n" +
              "• On remplace $x$ dans $(2)$ : $3(2y + 3) + 5y = 20 \\text{ équivaut à } 6y + 9 + 5y = 20 \\text{ équivaut à } 11y = 11 \\text{ équivaut à } y = 1$.\n" +
              "• On remplace $y = 1$ dans $x = 2y + 3$ : $x = 2(1) + 3 = 5$.\n" +
              "• Vérification : $5 - 2(1) = 3$ et $3(5) + 5(1) = 20$. Donc $S = \\{(5 ; 1)\\}$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'application de la séance 1.",
          tissageEnseignant:
            "- Montrer les limites de la substitution lorsque aucun coefficient n'est $\\pm 1$ (apparition de fractions).\n" +
            "- Faire découvrir la combinaison linéaire en multipliant les équations pour obtenir des coefficients opposés.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Méthode de combinaison linéaire :")}\n${green("- Principe et étapes :")}\n${green("- Exemple résolu complet :")}`,
          evalEnseignant:
            "- Proposer des systèmes à résoudre par combinaison linéaire, puis faire choisir librement la méthode la plus rapide.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère le système $(S) : \\begin{cases} 2x + 3y = 13 & (1) \\\\ 5x - 2y = 4 & (2) \\end{cases}$.\n` +
            "1) Par quels nombres faut-il multiplier $(1)$ et $(2)$ pour que les coefficients de $y$ deviennent opposés ($+6$ et $-6$) ?\n" +
            "2) Additionner membre à membre les deux nouvelles équations pour éliminer $y$ et trouver $x$.\n" +
            "3) De manière analogue, éliminer $x$ (ou remplacer $x$) pour trouver $y$.",
          `${red("Application :")} Résoudre par combinaison linéaire les systèmes suivants :\n` +
            "$S_1 : \\begin{cases} 3x + 4y = 18 \\\\ 2x - 5y = -11 \\end{cases}$ ; $S_2 : \\begin{cases} 5x + 2y = 1 \\\\ 3x + 4y = 9 \\end{cases}$ ; $S_3 : \\begin{cases} \\frac{x}{2} + \\frac{y}{3} = 4 \\\\ x - y = 3 \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Méthode de combinaison linéaire :")}`,
          `${green("Principe :")} On multiplie les deux membres de chaque équation par des nombres non nuls bien choisis afin que les coefficients d'une même inconnue deviennent **opposés** (ou égaux), puis on additionne (ou soustrait) membre à membre pour éliminer cette inconnue.`,
          `${green("Exemple résolu :")} Résolvons $\\begin{cases} 2x + 3y = 13 & (1) \\\\ 5x - 2y = 4 & (2) \\end{cases}$\n` +
            "• **Élimination de $y$ :** on multiplie $(1)$ par $2$ et $(2)$ par $3$ :\n" +
            "$$\\begin{cases} 4x + 6y = 26 \\\\ 15x - 6y = 12 \\end{cases}$$\n" +
            "En additionnant membre à membre : $(4x + 15x) + (6y - 6y) = 26 + 12 \\text{ équivaut à } 19x = 38 \\text{ équivaut à } x = 2$.\n" +
            "• **Calcul de $y$ :** en remplaçant $x = 2$ dans $(1)$ : $2(2) + 3y = 13 \\text{ équivaut à } 3y = 9 \\text{ équivaut à } y = 3$.\n" +
            "• Vérification : $5(2) - 2(3) = 10 - 6 = 4$. D'où $S = \\{(2 ; 3)\\}$.",
          `${green("Remarque :")} La combinaison linéaire est particulièrement efficace quand tous les coefficients sont différents de $1$ et $-1$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire écrire chaque équation sous forme réduite $y = mx + p$.\n" +
            "- Relier le couple solution aux coordonnées du point d'intersection de deux droites.\n" +
            "- Discuter graphiquement les 3 cas possibles (sécantes, strictement parallèles, confondues).",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Résolution graphique et discussion :")}\n${green("- Méthode :")}\n${green("- Les 3 cas possibles (tableau récapitulatif) :")}`,
          evalEnseignant:
            "- Proposer une résolution graphique sur repère et un cas sans solution.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère le système $(S) : \\begin{cases} 2x - y = 1 \\\\ x + y = 5 \\end{cases}$.\n` +
            "1) Écrire chaque équation sous la forme réduite $y = mx + p$.\n" +
            "2) Dans un repère $(O; I; J)$, tracer les droites $(D_1) : y = 2x - 1$ et $(D_2) : y = -x + 5$.\n" +
            "3) Lire les coordonnées du point d'intersection $M$ et vérifier qu'il est solution de $(S)$." +
            ggbBlock({
              type: "plot",
              caption: "Résolution graphique : intersection de (D1) y = 2x - 1 et (D2) y = -x + 5 en M(2;3)",
              xMin: -1,
              xMax: 6,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "2*x - 1", label: "D1: y=2x-1", color: "#2563eb" },
                { expr: "-x + 5", label: "D2: y=-x+5", color: "#dc2626" },
              ],
              points: [{ x: 2, y: 3, label: "M(2;3)", color: "#16a34a" }],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("IV. Résolution graphique d'un système :")}`,
          `${green("Méthode :")} Pour résoudre graphiquement $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$ (avec $b \\neq 0, b' \\neq 0$) :\n` +
            "1. On écrit chaque équation sous forme réduite : $(D_1) : y = m_1 x + p_1$ et $(D_2) : y = m_2 x + p_2$.\n" +
            "2. On trace $(D_1)$ et $(D_2)$ dans un même repère $(O; I; J)$.\n" +
            "3. On lit les coordonnées de leur éventuel point d'intersection.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Résoudre graphiquement le système $\\begin{cases} x - y = -1 \\\\ 2x + y = 4 \\end{cases}$.\n` +
              "2) Sans tracer les droites, déterminer le nombre de solutions de :\n" +
              "   a) $\\begin{cases} 2x - y = 3 \\\\ -4x + 2y = 5 \\end{cases}$ ; b) $\\begin{cases} 3x - y = 2 \\\\ 6x - 2y = 4 \\end{cases}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Tableau récapitulatif des 3 situations :")}` +
              `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:4px;">Condition sur les droites</th><th style="border:1px solid #94a3b8; padding:4px;">Position relative</th><th style="border:1px solid #94a3b8; padding:4px;">Solutions du système</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:4px;">$m_1 \\neq m_2$</td><td style="border:1px solid #94a3b8; padding:4px;">$(D_1)$ et $(D_2)$ <strong>sécantes</strong> en $M(x_0; y_0)$</td><td style="border:1px solid #94a3b8; padding:4px;"><strong>Unique solution</strong> : $S = \\{(x_0; y_0)\\}$</td></tr><tr><td style="border:1px solid #94a3b8; padding:4px;">$m_1 = m_2$ et $p_1 \\neq p_2$</td><td style="border:1px solid #94a3b8; padding:4px;">$(D_1)$ et $(D_2)$ <strong>strictement parallèles</strong></td><td style="border:1px solid #94a3b8; padding:4px;"><strong>Aucune solution</strong> : $S = \\emptyset$</td></tr><tr><td style="border:1px solid #94a3b8; padding:4px;">$m_1 = m_2$ et $p_1 = p_2$</td><td style="border:1px solid #94a3b8; padding:4px;">$(D_1)$ et $(D_2)$ <strong>confondues</strong></td><td style="border:1px solid #94a3b8; padding:4px;"><strong>Infinité de solutions</strong> (tous les points de $(D_1)$)</td></tr></tbody></table>`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Appliquer la démarche en 4 étapes à la résolution de problèmes à deux inconnues.\n" +
            "- Montrer comment un problème d'examen régional enchaîne souvent un système abstrait suivi de son application à un problème concret.",
          tracesEnseignant: `- Présenter le cours :\n${red("V. Résolution de problèmes à deux inconnues :")}\n${green("- Démarche méthodologique :")}\n${green("- Exemple type Examen Régional :")}`,
          evalEnseignant:
            "- Proposer deux problèmes variés (véhicules/roues et géométrie/périmètre).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un parking compte $45$ véhicules (uniquement des voitures à $4$ roues et des motos à $2$ roues) pour un total de $130$ roues.\n` +
            "1) En notant $x$ le nombre de voitures et $y$ le nombre de motos, traduire l'énoncé par un système.\n" +
            "2) Résoudre ce système et vérifier le résultat.",
          `${red("Application :")} 1) Résoudre le système $\\begin{cases} x + y = 50 \\\\ 20x + 50y = 1450 \\end{cases}$.\n` +
            "2) Une caisse contient $50$ billets de $20\\text{ DH}$ et de $50\\text{ DH}$ pour une somme totale de $1450\\text{ DH}$. Quel est le nombre de billets de chaque sorte ?",
        ].join("<br><br>"),
        cours: [
          `${red("V. Résolution de problèmes par un système :")}`,
          `${green("Méthode en 4 étapes :")}\n` +
            "1. **Choix des deux inconnues** ($x$ et $y$) avec leurs unités.\n" +
            "2. **Mise en système** : traduire les deux phrases clés de l'énoncé par deux équations.\n" +
            "3. **Résolution** du système (par substitution ou combinaison linéaire).\n" +
            "4. **Vérification et interprétation** : vérifier les deux conditions et rédiger la phrase réponse.",
          `${green("Exemple résolu (Géométrie) :")} Le périmètre d'un rectangle vaut $36\\text{ cm}$. Si on augmente sa longueur $L$ de $2\\text{ cm}$ et on diminue sa largeur $\\ell$ de $3\\text{ cm}$, sa longueur devient le triple de sa largeur. Trouver $L$ et $\\ell$.\n` +
            "• Système : $\\begin{cases} 2(L + \\ell) = 36 \\\\ L + 2 = 3(\\ell - 3) \\end{cases} \\text{ équivaut à } \\begin{cases} L + \\ell = 18 \\\\ L - 3\\ell = -11 \\end{cases}$.\n" +
            "• Par soustraction : $4\\ell = 29 \\text{ donc } \\ell = 7{,}25\\text{ cm}$ et $L = 10{,}75\\text{ cm}$. Vérification : $2(10{,}75 + 7{,}25) = 36$ et $10{,}75 + 2 = 12{,}75 = 3(4{,}25)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 11 : « Systèmes d'équations »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Systèmes d'équations »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 11 : « Systèmes d'équations »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 11 : « Systèmes d'équations »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Systèmes d'équations »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre algébriquement les systèmes suivants :\n" +
            "  $S_1 : \\begin{cases} 2x - y = 5 \\\\ 3x + 4y = 2 \\end{cases}$ ; $S_2 : \\begin{cases} 3x + 2y = 7 \\\\ 5x - 3y = -1 \\end{cases}$ ; $S_3 : \\begin{cases} x\\sqrt{2} + y = 3 \\\\ x - y\\sqrt{2} = 0 \\end{cases}$.\n" +
            "• **Exercice 2 :** Résoudre graphiquement le système $\\begin{cases} x - 2y = -2 \\\\ x + y = 4 \\end{cases}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Développer et réduire puis résoudre $\\begin{cases} 2(x + 1) - 3(y - 2) = 11 \\\\ \\frac{x - 1}{2} + \\frac{y + 1}{3} = 2 \\end{cases}$.\n" +
            "• **Exercice 4 :** Déterminer $a$ et $b$ pour que le couple $(3; -2)$ soit solution du système $\\begin{cases} ax + by = 1 \\\\ bx - ay = 13 \\end{cases}$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 5 :**\n" +
            "  $1)$ Résoudre le système $\\begin{cases} x + y = 120 \\\\ 4x + 7y = 660 \\end{cases}$.\n" +
            "  $2)$ Une association organise une excursion pour $120$ personnes (enfants et adultes). Le tarif enfant est $40\\text{ DH}$ et le tarif adulte est $70\\text{ DH}$. La recette totale s'élève à $6600\\text{ DH}$. Déterminer le nombre d'enfants et le nombre d'adultes participants.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-12 : Vecteurs et translation
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs et translation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser l'égalité de deux vecteurs, la somme vectorielle et la relation de Chasles pour simplifier des expressions et construire des points.\n" +
      "- Définir et construire le produit $k\\overrightarrow{AB}$ d'un vecteur par un nombre réel $k$.\n" +
      "- Caractériser vectoriellement l'alignement de trois points ($\\overrightarrow{AC} = k\\overrightarrow{AB}$) et le parallélisme de deux droites ($\\overrightarrow{CD} = k\\overrightarrow{AB}$).\n" +
      "- Construire l'image d'un point, d'un segment, d'une droite, d'une demi-droite, d'un angle ou d'un cercle par une translation et utiliser ses propriétés de conservation.",
    programContents:
      "- Rappels : égalité de deux vecteurs, somme de deux vecteurs et relation de Chasles.\n" +
      "- Multiplication d'un vecteur par un nombre réel $k$ et propriétés algébriques.\n" +
      "- Alignement de trois points et parallélisme de deux droites (colinéarité).\n" +
      "- Translation et images des figures géométriques usuelles (propriétés de conservation).",
    pedagogicalGuidelines:
      "Consolider les acquis de 2AC (vecteur, parallélogramme, relation de Chasles) avant d'introduire la multiplication par un réel $k$. Utiliser systématiquement la relation de Chasles pour démontrer l'alignement de trois points ou le parallélisme de deux droites. Hors programme : déterminant de deux vecteurs, bases et repères vectoriels abstraits (réservés au Tronc Commun).",
    prerequisites:
      "- Vecteurs et translation (2AC).\n" +
      "- Parallélogramme et droites des milieux (2AC).\n" +
      "- Théorème de Thalès (3AC S1).",
    extensions:
      "- Repère dans le plan (3AC S2).\n" +
      "- Calcul vectoriel, colinéarité par déterminant et barycentre (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver les trois caractéristiques d'un vecteur, l'égalité vectorielle via le parallélogramme et la relation de Chasles.\n" +
            "- Entraîner les élèves aux simplifications vectorielles et à la caractérisation du milieu.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels sur les vecteurs et relation de Chasles :")}\n${green("- Égalité et milieu :")}\n${green("- Somme et relation de Chasles :")}\n${green("- Exemples résolus :")}`,
          evalEnseignant:
            "- Proposer des constructions de sommes et des simplifications d'expressions vectorielles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un parallélogramme et $I$ le point d'intersection de ses diagonales.\n` +
            "1) Citer des vecteurs égaux à $\\overrightarrow{AB}$, puis des vecteurs opposés à $\\overrightarrow{AD}$.\n" +
            "2) Compléter : $\\overrightarrow{AB} + \\overrightarrow{AD} = \\dots$ ; $\\overrightarrow{AB} + \\overrightarrow{BC} = \\dots$ ; $\\overrightarrow{IA} + \\overrightarrow{IC} = \\dots$." +
            ggbBlock({
              type: "geometry",
              caption: "Somme vectorielle dans le parallélogramme ABCD : AB + AD = AC",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 3.8],
              ggbCommands: [
                "A=(0.4,0.4)",
                "B=(4.0,0.4)",
                "D=(1.6,2.8)",
                "C=(5.2,2.8)",
                "p = Polygon(A,B,C,D)",
                "v1 = Vector(A,B)",
                "v2 = Vector(A,D)",
                "v3 = Vector(A,C)",
                "SetColor(v1,\"#2563eb\")",
                "SetColor(v2,\"#16a34a\")",
                "SetColor(v3,\"#dc2626\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels : égalité, somme et relation de Chasles :")}`,
          `${green("Propriété 1 (Égalité et parallélogramme) :")} Soient $A, B, C, D$ quatre points du plan.\n` +
            "• $\\overrightarrow{AB} = \\overrightarrow{DC} \\text{ équivaut à } ABCD$ est un parallélogramme (éventuellement aplati).\n" +
            "• $\\overrightarrow{AB} = \\overrightarrow{BA} = \\vec{0}$ si et seulement si $A = B$, et $-\\overrightarrow{AB} = \\overrightarrow{BA}$.\n" +
            "• $I$ est le **milieu** de $[AB] \\text{ équivaut à } \\overrightarrow{AI} = \\overrightarrow{IB} \\text{ équivaut à } \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.",
          `${green("Propriété 2 (Somme et relation de Chasles) :")} Pour tous points $A, B, C$ du plan :\n` +
            "$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC} \\quad \\text{(Relation de Chasles)}$$\n" +
            "Règle du parallélogramme : $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC} \\text{ équivaut à } ABCD$ est un parallélogramme.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Simplifier : $\\vec{u} = \\overrightarrow{AB} - \\overrightarrow{CB} + \\overrightarrow{CD} - \\overrightarrow{AD}$ et $\\vec{v} = \\overrightarrow{EF} + \\overrightarrow{GE} + \\overrightarrow{FG}$.\n` +
              "2) Soit $ABC$ un triangle. Construire le point $M$ tel que $\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{AC}$, puis le point $N$ tel que $\\overrightarrow{AN} = \\overrightarrow{BC}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples résolus :")}\n` +
              "• Simplifier $\\vec{w} = \\overrightarrow{MA} - \\overrightarrow{MB} + \\overrightarrow{CB}$ :\n" +
              "$\\vec{w} = \\overrightarrow{MA} + \\overrightarrow{BM} + \\overrightarrow{CB} = (\\overrightarrow{BM} + \\overrightarrow{MA}) + \\overrightarrow{CB} = \\overrightarrow{BA} + \\overrightarrow{CB} = \\overrightarrow{CB} + \\overrightarrow{BA} = \\overrightarrow{CA}$.\n" +
              "• Si $ABCD$ est un parallélogramme, alors $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ et $\\overrightarrow{DA} + \\overrightarrow{DC} = \\overrightarrow{DB}$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le produit $k\\overrightarrow{AB}$ pour $k$ entier, rationnel puis réel quelconque (positif et négatif).\n" +
            "- Énoncer les règles de calcul algébrique sur les vecteurs.",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Multiplication d'un vecteur par un réel $k$ :")}\n${green("- Définition :")}\n${green("- Propriétés algébriques :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Faire construire des points définis par $\\overrightarrow{AM} = k\\overrightarrow{AB}$ et simplifier des expressions avec coefficients.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un segment $[AB]$ de $4\\text{ cm}$ et un point $C \\notin (AB)$.\n` +
            "1) Construire les points $M$ et $N$ sur $(AB)$ tels que $\\overrightarrow{AM} = \\frac{3}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = -\\frac{1}{2}\\overrightarrow{AB}$.\n" +
            "2) Construire $P$ tel que $\\overrightarrow{CP} = 2\\overrightarrow{AB}$. Comparer direction, sens et longueur de $\\overrightarrow{AM}$, $\\overrightarrow{AN}$ et $\\overrightarrow{CP}$ avec $\\overrightarrow{AB}$." +
            ggbBlock({
              type: "geometry",
              caption: "Multiplication d'un vecteur par un réel : AM = 1.5 AB et AN = -0.5 AB",
              xRange: [-2.5, 6.5],
              yRange: [-0.8, 2.6],
              ggbCommands: [
                "N=(-1.5,1.2)",
                "A=(0,1.2)",
                "B=(3.0,1.2)",
                "M=(4.5,1.2)",
                "vAB = Vector(A,B)",
                "vAM = Vector(A,M)",
                "vAN = Vector(A,N)",
                "SetColor(vAB,\"#0f172a\")",
                "SetColor(vAM,\"#2563eb\")",
                "SetColor(vAN,\"#dc2626\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("II. Multiplication d'un vecteur par un nombre réel $k$ :")}`,
          `${green("Définition :")} Soit $\\vec{u} = \\overrightarrow{AB}$ un vecteur non nul et $k$ un nombre réel non nul. Le vecteur $k\\vec{u}$ est le vecteur ayant :\n` +
            "• la **même direction** que $\\vec{u}$ ;\n" +
            "• le **même sens** que $\\vec{u}$ si $k > 0$, et le **sens contraire** si $k < 0$ ;\n" +
            "• pour longueur $k \\cdot AB$ si $k > 0$ et $(-k) \\cdot AB$ si $k < 0$.\n" +
            "Si $k = 0$ ou $\\vec{u} = \\vec{0}$, alors $k\\vec{u} = \\vec{0}$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Sur une droite, placer $E, F$ tels que $EF = 6\\text{ cm}$, puis $G$ et $H$ tels que $\\overrightarrow{EG} = \\frac{2}{3}\\overrightarrow{EF}$ et $\\overrightarrow{FH} = -\\frac{1}{2}\\overrightarrow{EF}$.\n` +
              "2) Simplifier : $\\vec{a} = 3(\\vec{u} - 2\\vec{v}) - 2(\\vec{u} - 3\\vec{v})$ et $\\vec{b} = 2\\overrightarrow{AB} + 3\\overrightarrow{BC} - \\overrightarrow{AC}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Propriétés algébriques :")} Pour tous vecteurs $\\vec{u}, \\vec{v}$ et tous réels $k, k'$ :\n` +
              "• $k(\\vec{u} + \\vec{v}) = k\\vec{u} + k\\vec{v}$ ;\n" +
              "• $(k + k')\\vec{u} = k\\vec{u} + k'\\vec{u}$ ;\n" +
              "• $k(k'\\vec{u}) = (kk')\\vec{u}$ ;\n" +
              "• $1 \\cdot \\vec{u} = \\vec{u}$ et $(-1) \\cdot \\vec{u} = -\\vec{u}$ ;\n" +
              "• $k\\vec{u} = \\vec{0} \\text{ équivaut à } k = 0 \\text{ ou } \\vec{u} = \\vec{0}$.",
            `${green("Remarque (Milieu) :")} $I$ est le milieu de $[AB] \\text{ équivaut à } \\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB} \\text{ équivaut à } \\overrightarrow{AB} = 2\\overrightarrow{AI}$.`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Relier l'égalité $\\overrightarrow{AC} = k\\overrightarrow{AB}$ à l'alignement de $A, B, C$.\n" +
            "- Relier $\\overrightarrow{CD} = k\\overrightarrow{AB}$ au parallélisme de $(AB)$ et $(CD)$.\n" +
            "- Montrer comment la relation de Chasles permet d'établir de telles égalités.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Alignement et parallélisme par les vecteurs :")}\n${green("- Propriété 1 (Alignement) :")}\n${green("- Propriété 2 (Parallélisme) :")}\n${green("- Exemple type démontré :")}`,
          evalEnseignant:
            "- Proposer des démonstrations d'alignement et de parallélisme dans un triangle.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle. On considère les points $M$ et $N$ définis par :\n` +
            "$\\overrightarrow{AM} = 2\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AN} = \\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.\n" +
            "1) Exprimer $\\overrightarrow{AM}$ en fonction de $\\overrightarrow{AN}$. Que peut-on en déduire pour $A, M, N$ ?\n" +
            "2) Soit $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$. En utilisant la relation de Chasles sur $\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ}$, montrer que $\\overrightarrow{IJ} = \\frac{1}{2}\\overrightarrow{BC}$.",
          `${red("Application :")} Soit $ABC$ un triangle. Construire $E$ et $F$ tels que $\\overrightarrow{AE} = 3\\overrightarrow{AB}$ et $\\overrightarrow{AF} = 3\\overrightarrow{AC}$.\n` +
            "1) Exprimer $\\overrightarrow{EF}$ en fonction de $\\overrightarrow{BC}$.\n" +
            "2) En déduire que $(EF) // (BC)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Alignement de trois points et parallélisme :")}`,
          `${green("Propriété 1 (Alignement) :")} Soient $A, B, C$ trois points du plan avec $A \\neq B$.\n` +
            "Les points $A, B$ et $C$ sont **alignés** si et seulement si il existe un nombre réel $k$ tel que :\n" +
            "$$\\overrightarrow{AC} = k\\overrightarrow{AB}$$",
          `${green("Propriété 2 (Parallélisme) :")} Soient $A, B, C, D$ quatre points ($A \\neq B$ et $C \\neq D$).\n` +
            "Les droites $(AB)$ et $(CD)$ sont **parallèles** si et seulement si il existe un nombre réel non nul $k$ tel que :\n" +
            "$$\\overrightarrow{CD} = k\\overrightarrow{AB}$$",
          `${green("Exemple résolu :")} Dans un triangle $ABC$, soient $M$ et $N$ tels que $\\overrightarrow{BM} = \\frac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = 3\\overrightarrow{AC}$. Montrons que $(CM) // (BN)$.\n` +
            "• $\\overrightarrow{CM} = \\overrightarrow{CA} + \\overrightarrow{AB} + \\overrightarrow{BM} = -\\overrightarrow{AC} + \\frac{3}{2}\\overrightarrow{AB}$.\n" +
            "• $\\overrightarrow{BN} = \\overrightarrow{BA} + \\overrightarrow{AN} = -\\overrightarrow{AB} + 3\\overrightarrow{AC} = -2\\left(-\\frac{3}{2}\\overrightarrow{AB} + \\dots\\right)$... Vérifions plutôt avec $\\overrightarrow{AM} = \\frac{3}{2}\\overrightarrow{AB}$ : alors $\\overrightarrow{CM} = \\frac{3}{2}\\overrightarrow{AB} - \\overrightarrow{AC}$ et si $\\overrightarrow{CN} = 2\\overrightarrow{AC}$, alors $\\overrightarrow{BN} = 3\\overrightarrow{AC} - \\overrightarrow{AB}$.\n" +
            "Avec $\\overrightarrow{BN} = -2\\overrightarrow{CM}$ lorsque $\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = 2\\overrightarrow{AC}$ : $\\overrightarrow{CM} = \\frac{1}{2}\\overrightarrow{AB} - \\overrightarrow{AC}$ et $\\overrightarrow{BN} = -\\overrightarrow{AB} + 2\\overrightarrow{AC} = -2\\overrightarrow{CM}$, donc $(CM) // (BN)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver la définition d'une translation de vecteur $\\vec{u}$.\n" +
            "- Établir l'image de chaque figure géométrique usuelle et dégager les propriétés de conservation.",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Translation et images des figures usuelles :")}\n${green("- Définition et caractérisation :")}\n${green("- Images d'un segment, droite, demi-droite, angle, cercle :")}\n${green("- Propriétés de conservation :")}`,
          evalEnseignant:
            "- Proposer des exercices de construction d'images et de démonstrations (rectangle, cercle, alignement).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $t$ la translation de vecteur $\\vec{u} = \\overrightarrow{AB}$. Construire les images par $t$ :\n` +
            "1) d'un triangle $EFG$ ;\n" +
            "2) d'un cercle $\\mathcal{C}(O; 1{,}5\\text{ cm})$.\n" +
            "Comparer les longueurs des côtés, les mesures des angles et les rayons des figures initiales et images." +
            ggbBlock({
              type: "geometry",
              caption: "Image du triangle EFG par la translation de vecteur AB",
              xRange: [-0.6, 6.4],
              yRange: [-0.6, 4.2],
              ggbCommands: [
                "A=(0.3,3.4)",
                "B=(2.8,3.4)",
                "v = Vector(A,B)",
                "E=(0.5,0.4)",
                "F=(2.2,0.4)",
                "G=(1.1,2.2)",
                "Ep=(3.0,0.4)",
                "Fp=(4.7,0.4)",
                "Gp=(3.6,2.2)",
                "t1 = Polygon(E,F,G)",
                "t2 = Polygon(Ep,Fp,Gp)",
                "SetColor(v,\"#dc2626\")",
                "SetColor(t2,\"#2563eb\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("IV. Translation et images de figures :")}`,
          `${green("Définition :")} $M'$ est l'image de $M$ par la translation $t_{\\vec{u}}$ de vecteur $\\vec{u}$ signifie que $\\overrightarrow{MM'} = \\vec{u}$.\n` +
            "Si $t_{\\overrightarrow{AB}}(M) = M'$, alors $\\overrightarrow{MM'} = \\overrightarrow{AB}$ (donc $ABM'M$ est un parallélogramme).",
          `${green("Propriétés (Images des figures usuelles) :")} Par une translation :\n` +
            "• L'image d'un **segment** $[MN]$ est un segment $[M'N']$ parallèle et de **même longueur** ($M'N' = MN$).\n" +
            "• L'image d'une **droite** $(D)$ est une droite $(D')$ **parallèle** à $(D)$.\n" +
            "• L'image d'une **demi-droite** $[MN)$ est une demi-droite $[M'N')$ parallèle et de même sens.\n" +
            "• L'image d'un **angle** $\\widehat{EFG}$ est un angle $\\widehat{E'F'G'}$ de **même mesure**.\n" +
            "• L'image d'un **cercle** $\\mathcal{C}(O; r)$ est le cercle $\\mathcal{C}'(O'; r)$ de **même rayon** où $O'$ est l'image de $O$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 3\\text{ cm}$ et $AC = 4\\text{ cm}$. Soit $t$ la translation de vecteur $\\overrightarrow{BC}$.\n` +
              "1) Construire $A'$ l'image de $A$ et $C'$ l'image de $C$ par $t$.\n" +
              "2) Quelle est l'image du triangle $ABC$ par $t$ ?\n" +
              "3) En déduire la mesure de l'angle $\\widehat{CA'C'}$ et la longueur $A'C'$.",
          ].join("<br><br>"),
          cours: [
            `${green("Conséquence (Conservations) :")} La translation conserve **l'alignement**, **les distances**, **le parallélisme**, **l'orthogonalité**, **les milieux**, **les mesures d'angles** et **les aires**.`,
            `${green("Exemple résolu :")} Si $A', B', C'$ sont les images respectives de $A, B, C$ par $t$, et si $(AB) \\perp (AC)$, alors comme la translation conserve les mesures d'angles, $\\widehat{B'A'C'} = \\widehat{BAC} = 90^\\circ$, donc $(A'B') \\perp (A'C')$.`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 12 : « Vecteurs et translation »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « Vecteurs et translation »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 12 : « Vecteurs et translation »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 12 : « Vecteurs et translation »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « Vecteurs et translation »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $A, B, C, D$ sont quatre points quelconques. Simplifier :\n" +
            "  $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{CD} - \\overrightarrow{AD} + \\overrightarrow{BC}$ et $\\vec{v} = 2(\\overrightarrow{AB} - \\overrightarrow{AC}) + 3\\overrightarrow{BC}$.\n" +
            "• **Exercice 2 :** Construire dans un triangle $ABC$ les points $M$ et $N$ tels que $\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = 2\\overrightarrow{AC}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soit $ABCD$ un parallélogramme et $E, F$ les points définis par $\\overrightarrow{AE} = 3\\overrightarrow{AB}$ et $\\overrightarrow{CF} = -2\\overrightarrow{CD}$.\n" +
            "  $1)$ Exprimer $\\overrightarrow{DE}$ et $\\overrightarrow{BF}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$.\n" +
            "  $2)$ En déduire que $(DE) // (BF)$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 4\\text{ cm}$ et $AC = 3\\text{ cm}$. Soit $I$ le milieu de $[BC]$ et $t$ la translation qui transforme $A$ en $I$.\n" +
            "  $1)$ Construire $B'$ et $C'$ images respectives de $B$ et $C$ par $t$.\n" +
            "  $2)$ Montrer que $AB'IC$ est un parallélogramme.\n" +
            "  $3)$ Déterminer l'image de la droite $(AB)$ et de l'angle $\\widehat{BAC}$ par $t$. En déduire la nature du triangle $IB'C'$.\n" +
            "  $4)$ Calculer $B'C'$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-13 : Repère dans le plan
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Repère dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Lire et placer les coordonnées d'un point dans un repère orthonormé $(O; I; J)$.\n" +
      "- Calculer les coordonnées d'un vecteur $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$ et utiliser l'égalité de deux vecteurs par leurs coordonnées.\n" +
      "- Calculer les coordonnées de $\\vec{u} + \\vec{v}$, de $k\\vec{u}$ et du milieu d'un segment $[AB]$.\n" +
      "- Calculer la distance entre deux points dans un repère orthonormé et l'utiliser pour déterminer la nature d'un triangle ou d'un quadrilatère.",
    programContents:
      "- Repère orthogonal et repère orthonormé $(O; I; J)$.\n" +
      "- Coordonnées d'un point et coordonnées d'un vecteur $\\overrightarrow{AB}$.\n" +
      "- Égalité de deux vecteurs, somme de deux vecteurs et produit d'un vecteur par un réel.\n" +
      "- Coordonnées du milieu d'un segment.\n" +
      "- Distance entre deux points dans un repère orthonormé.",
    pedagogicalGuidelines:
      "Justifier la formule de la distance à l'aide du théorème de Pythagore dans le triangle rectangle formé par les projections parallèles aux axes. Insister sur le fait que la formule de distance $AB = \\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ n'est valable que dans un repère orthonormé. Hors programme : produit scalaire analytique et déterminant (Tronc Commun / 1BAC).",
    prerequisites:
      "- Repérage dans le plan (1AC).\n" +
      "- Vecteurs et translation (3AC S2).\n" +
      "- Théorème de Pythagore et racines carrées (3AC S1).",
    extensions:
      "- Équation d'une droite et résolution graphique de systèmes (3AC S2).\n" +
      "- Géométrie analytique et produit scalaire (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Rappeler le repère orthonormé $(O; I; J)$ et la lecture de l'abscisse et de l'ordonnée d'un point.\n" +
            "- Introduire les coordonnées d'un vecteur $\\overrightarrow{AB}$ comme les déplacements horizontaux et verticaux de $A$ vers $B$.\n" +
            "- Établir l'égalité de deux vecteurs et les coordonnées de $\\vec{u}+\\vec{v}$ et $k\\vec{u}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Repère et coordonnées d'un vecteur :")}\n${green("- Coordonnées d'un vecteur :")}\n${green("- Égalité et opérations sur les vecteurs :")}`,
          evalEnseignant:
            "- Proposer des calculs de coordonnées de vecteurs et la recherche du 4e sommet d'un parallélogramme.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé $(O; I; J)$, placer les points $A(1; 2)$ et $B(4; 3)$.\n` +
            "1) De combien d'unités se déplace-t-on horizontalement puis verticalement pour aller de $A$ à $B$ ?\n" +
            "2) Calculer $x_B - x_A$ et $y_B - y_A$.\n" +
            "3) Placer $C(0; -1)$ et $D(3; 0)$. Comparer $(x_D - x_C; y_D - y_C)$ avec $(x_B - x_A; y_B - y_A)$. Que dire de $ABDC$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Coordonnées du vecteur AB : déplacement (xB - xA ; yB - yA)",
              xRange: [-1, 5.5],
              yRange: [-2, 4.5],
              showGrid: true,
              showAxes: true,
              ggbCommands: [
                "A=(1,2)",
                "B=(4,3)",
                "C=(0,-1)",
                "D=(3,0)",
                "v1 = Vector(A,B)",
                "v2 = Vector(C,D)",
                "SetColor(v1,\"#2563eb\")",
                "SetColor(v2,\"#16a34a\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("I. Coordonnées d'un point et d'un vecteur :")}`,
          `${green("Rappel :")} Un repère $(O; I; J)$ est **orthogonal** si $(OI) \\perp (OJ)$ ; il est **orthonormé** s'il est orthogonal et $OI = OJ = 1$. Tout point $M$ est repéré par son couple de coordonnées $(x_M ; y_M)$ (abscisse ; ordonnée).`,
          `${green("Propriété 1 (Coordonnées d'un vecteur) :")} Dans un repère $(O; I; J)$, soient $A(x_A ; y_A)$ et $B(x_B ; y_B)$.\n` +
            "Les coordonnées du vecteur $\\overrightarrow{AB}$ sont :\n" +
            "$$\\overrightarrow{AB}(x_B - x_A \\;;\\; y_B - y_A)$$",
          `${green("Propriété 2 (Égalité et opérations) :")} Soient $\\vec{u}(x ; y)$, $\\vec{v}(x' ; y')$ et $k \\in \\mathbb{R}$.\n` +
            "• $\\vec{u} = \\vec{v} \\text{ équivaut à } x = x' \\text{ et } y = y'$ ;\n" +
            "• $\\vec{u} + \\vec{v}$ a pour coordonnées $(x + x' \\;;\\; y + y')$ ;\n" +
            "• $k\\vec{u}$ a pour coordonnées $(kx \\;;\\; ky)$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} On donne $A(-2; 3)$, $B(4; 1)$ et $C(2; -3)$.\n` +
              "1) Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ et $2\\overrightarrow{AB} - \\overrightarrow{AC}$.\n" +
              "2) Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme.\n" +
              "3) Calculer les coordonnées du point $E$ image de $C$ par la translation de vecteur $\\overrightarrow{AB}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu :")} Soient $A(1; 2)$, $B(5; 4)$ et $C(3; -1)$. Trouvons $D(x_D; y_D)$ tel que $ABCD$ soit un parallélogramme.\n` +
              "• $ABCD$ est un parallélogramme $ \\text{ équivaut à } \\overrightarrow{AB} = \\overrightarrow{DC}$.\n" +
              "• $\\overrightarrow{AB}(5-1; 4-2) = (4; 2)$ et $\\overrightarrow{DC}(3 - x_D; -1 - y_D)$.\n" +
              "• Donc $3 - x_D = 4 \\text{ donc } x_D = -1$ et $-1 - y_D = 2 \\text{ donc } y_D = -3$. Ainsi $D(-1 ; -3)$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger le calcul du 4e sommet d'un parallélogramme.",
          tissageEnseignant:
            "- Démontrer la formule des coordonnées du milieu $M$ à l'aide de l'égalité vectorielle $\\overrightarrow{AM} = \\overrightarrow{MB}$.\n" +
            "- Travailler le problème inverse : retrouver une extrémité connaissant le milieu et l'autre extrémité.",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Coordonnées du milieu d'un segment :")}\n${green("- Propriété et démonstration :")}\n${green("- Exemples résolus :")}`,
          evalEnseignant:
            "- Proposer des calculs de milieux et de symétriques d'un point par rapport à un autre.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(x_A; y_A)$, $B(x_B; y_B)$ et $M(x_M; y_M)$ le milieu du segment $[AB]$.\n` +
            "1) Quelle relation vectorielle lie $\\overrightarrow{AM}$ et $\\overrightarrow{MB}$ ?\n" +
            "2) Traduire cette égalité à l'aide des coordonnées pour exprimer $x_M$ et $y_M$ en fonction de $x_A, x_B, y_A, y_B$.",
          `${red("Application :")} On donne $E(-3; 4)$, $F(5; -2)$ et $I(1; 3)$.\n` +
            "1) Calculer les coordonnées du milieu $K$ de $[EF]$.\n" +
            "2) Calculer les coordonnées du point $G$ symétrique de $E$ par rapport à $I$.\n" +
            "3) Calculer les coordonnées du milieu de $[EG]$ et vérifier qu'il coïncide avec $I$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Coordonnées du milieu d'un segment :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, le **milieu $M$** du segment $[AB]$ avec $A(x_A; y_A)$ et $B(x_B; y_B)$ a pour coordonnées :\n` +
            "$$M\\left(\\frac{x_A + x_B}{2} \\;;\\; \\frac{y_A + y_B}{2}\\right)$$",
          `${green("Exemples résolus :")}\n` +
            "• **Milieu :** Pour $A(-4; 5)$ et $B(2; -1)$, le milieu $M$ de $[AB]$ est $M\\left(\\frac{-4+2}{2} ; \\frac{5+(-1)}{2}\\right) = M(-1 ; 2)$.\n" +
            "• **Symétrique :** Trouver $A'$ symétrique de $A(2; -3)$ par rapport à $I(5; 1)$.\n" +
            "$I$ est le milieu de $[AA']$, donc $\\frac{2 + x_{A'}}{2} = 5 \\text{ donc } x_{A'} = 8$ et $\\frac{-3 + y_{A'}}{2} = 1 \\text{ donc } y_{A'} = 5$. D'où $A'(8 ; 5)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer la formule de distance $AB$ dans un repère orthonormé via le triangle rectangle $ABH$ et le théorème de Pythagore.\n" +
            "- Exploiter la formule pour reconnaître la nature d'un triangle (isocèle, équilatéral, rectangle) ou d'un quadrilatère.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Distance entre deux points dans un repère orthonormé :")}\n${green("- Propriété et justification :")}\n${green("- Remarque et exemple résolu :")}`,
          evalEnseignant:
            "- Proposer des calculs de distances exactes (avec racines carrées) et de natures géométriques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé $(O; I; J)$, placer $A(1; 1)$, $B(5; 4)$ et $H(5; 1)$.\n` +
            "1) Quelle est la nature du triangle $ABH$ ? Calculer les longueurs $AH$ et $BH$.\n" +
            "2) En appliquant le théorème de Pythagore dans $ABH$, calculer $AB$." +
            ggbBlock({
              type: "geometry",
              caption: "Calcul de la distance AB via Pythagore dans ABH rectangle en H",
              xRange: [-0.5, 6.2],
              yRange: [-0.5, 5.2],
              showGrid: true,
              showAxes: true,
              ggbCommands: [
                "A=(1,1)",
                "B=(5,4)",
                "H=(5,1)",
                "t = Polygon(A,H,B)",
                "SetColor(t,\"#2563eb\")",
              ],
              rightAngles: [{ a: "A", vertex: "H", c: "B", color: "#dc2626" }],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("III. Distance dans un repère orthonormé :")}`,
          `${green("Propriété :")} Dans un **repère orthonormé** $(O; I; J)$, la distance entre deux points $A(x_A; y_A)$ et $B(x_B; y_B)$ est donnée par :\n` +
            "$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$",
          `${green("Remarques :")}\n` +
            "• Si $\\overrightarrow{AB}(x; y)$, alors $AB = \\sqrt{x^2 + y^2}$.\n" +
            "• Cette formule n'est valable **que** dans un repère **orthonormé**.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Dans un repère orthonormé $(O; I; J)$, on donne $E(-1; 2)$, $F(3; 5)$ et $G(2; -2)$.\n` +
              "1) Calculer les distances $EF$, $EG$ et $FG$.\n" +
              "2) En déduire la nature précise du triangle $EFG$.\n" +
              "3) Calculer le rayon du cercle circonscrit à $EFG$ et les coordonnées de son centre.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu :")} Montrons que $A(1; 2)$, $B(4; 3)$ et $C(2; -1)$ forment un triangle rectangle isocèle.\n` +
              "• $AB = \\sqrt{(4-1)^2 + (3-2)^2} = \\sqrt{9 + 1} = \\sqrt{10}$ ;\n" +
              "• $AC = \\sqrt{(2-1)^2 + (-1-2)^2} = \\sqrt{1 + 9} = \\sqrt{10}$ ;\n" +
              "• $BC = \\sqrt{(2-4)^2 + (-1-3)^2} = \\sqrt{4 + 16} = \\sqrt{20}$.\n" +
              "On a $AB = AC = \\sqrt{10}$ (isocèle en $A$) et $AB^2 + AC^2 = 10 + 10 = 20 = BC^2$. D'après la réciproque du théorème de Pythagore, $ABC$ est **rectangle et isocèle en $A$**.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 13 : « Repère dans le plan »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Repère dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 13 : « Repère dans le plan »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Repère dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Dans un repère orthonormé $(O; I; J)$, on place $A(-2; 1)$, $B(3; 3)$ et $C(1; -2)$.\n" +
            "  $1)$ Calculer les coordonnées de $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ et du milieu $M$ de $[BC]$.\n" +
            "  $2)$ Calculer les distances $AB$, $AC$ et $BC$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** On donne $P(2; 4)$, $Q(-1; 1)$, $R(2; -2)$ et $S(5; 1)$.\n" +
            "  $1)$ Montrer que $\\overrightarrow{PQ} = \\overrightarrow{SR}$. En déduire la nature de $PQRS$.\n" +
            "  $2)$ Calculer $PQ$, $QR$ et $PR$, puis prouver que $PQRS$ est un carré.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 3 :** Dans un repère orthonormé $(O; I; J)$, on considère $A(1; 4)$, $B(-3; 1)$ et $C(4; 0)$.\n" +
            "  $1)$ Calculer les coordonnées de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, puis montrer que $AB = AC = 5$ et $BC = 5\\sqrt{2}$.\n" +
            "  $2)$ En déduire la nature du triangle $ABC$.\n" +
            "  $3)$ Déterminer les coordonnées du centre $K$ et le rayon $R$ du cercle circonscrit au triangle $ABC$.\n" +
            "  $4)$ Déterminer les coordonnées du point $D$ image de $C$ par la translation de vecteur $\\overrightarrow{AB}$. Quelle est la nature du quadrilatère $ABDC$ ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-14 : Équation d'une droite
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équation d'une droite",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître l'équation réduite $y = mx + p$ d'une droite, son coefficient directeur $m$ et son ordonnée à l'origine $p$, ainsi que les cas particuliers $y = b$ et $x = a$.\n" +
      "- Vérifier l'appartenance d'un point à une droite et tracer une droite donnée par son équation réduite.\n" +
      "- Déterminer l'équation réduite d'une droite passant par deux points donnés.\n" +
      "- Utiliser les conditions de parallélisme ($m = m'$) et de perpendicularité ($m \\times m' = -1$) pour justifier des positions relatives ou déterminer des équations de droites (médiatrice, hauteur...).",
    programContents:
      "- Équation réduite d'une droite : $y = mx + p$ (coefficient directeur $m$ et ordonnée à l'origine $p$).\n" +
      "- Cas particuliers des droites parallèles aux axes : $y = b$ et $x = a$.\n" +
      "- Équation d'une droite passant par deux points et représentation graphique.\n" +
      "- Condition de parallélisme ($m = m'$) et condition de perpendicularité dans un repère orthonormé ($m \\times m' = -1$).",
    pedagogicalGuidelines:
      "Traiter explicitement les cas particuliers des droites parallèles à l'axe des abscisses ($y=b$) et à l'axe des ordonnées ($x=a$). Lier la pente $m = \\frac{y_B - y_A}{x_B - x_A}$ à la colinéarité et à la variation des fonctions affines. Hors programme : équation cartésienne générale $ax + by + c = 0$ et vecteur directeur/normal (réservés au Tronc Commun).",
    prerequisites:
      "- Repère dans le plan (3AC S2).\n" +
      "- Équations du 1er degré et fractions (3AC S2).\n" +
      "- Fonctions affines et proportionnalité.",
    extensions:
      "- Fonctions linéaires et affines et résolution graphique de systèmes (3AC S2).\n" +
      "- Droite dans le plan, vecteur directeur et équation cartésienne (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire émerger la relation affine $y = mx + p$ reliant les coordonnées des points alignés sur une droite.\n" +
            "- Introduire le critère d'appartenance d'un point et les cas des droites parallèles aux axes.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équation réduite d'une droite :")}\n${green("- Propriété et vocabulaire ($m$ et $p$) :")}\n${green("- Appartenance d'un point et cas particuliers :")}`,
          evalEnseignant:
            "- Proposer des vérifications d'appartenance et des lectures de $m$ et $p$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère les points $A(0; 1)$, $B(1; 3)$, $C(2; 5)$ et $E(3; 6)$ dans un repère $(O; I; J)$.\n` +
            "1) Calculer $2x + 1$ pour l'abscisse $x$ de chacun de ces points et comparer le résultat à leur ordonnée $y$.\n" +
            "2) Placer $A, B, C$ et $E$ : quels points sont alignés ?\n" +
            "3) Quelle relation vérifient tous les points de la droite $(OI)$ ? Et ceux d'une droite parallèle à $(OJ)$ passant par $(4; 0)$ ?",
          `${red("Application :")} Soit $(D)$ la droite d'équation réduite $y = -3x + 4$.\n` +
            "1) Préciser son coefficient directeur et son ordonnée à l'origine.\n" +
            "2) Les points $A(2; -2)$ et $B(-1; 6)$ appartiennent-ils à $(D)$ ?\n" +
            "3) Calculer l'abscisse du point $C \\in (D)$ d'ordonnée $10$, puis l'ordonnée de $K \\in (D)$ d'abscisse $\\frac{1}{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation réduite d'une droite :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, toute droite $(D)$ non parallèle à l'axe des ordonnées $(OJ)$ a une **équation réduite** de la forme :\n` +
            "$$(D) : y = mx + p$$\n" +
            "• $m$ s'appelle le **coefficient directeur** (ou **pente**) de $(D)$ ;\n" +
            "• $p$ s'appelle l'**ordonnée à l'origine** (la droite coupe l'axe $(OJ)$ au point $(0 ; p)$).",
          `${green("Critère d'appartenance :")} Un point $M(x_M ; y_M)$ appartient à $(D)$ si et seulement si ses coordonnées vérifient l'équation : $y_M = m x_M + p$.`,
          `${green("Cas particuliers :")}\n` +
            "• Toute droite parallèle à l'axe des abscisses $(OI)$ a une équation de la forme $y = b$ (pente $m = 0$).\n" +
            "• Toute droite parallèle à l'axe des ordonnées $(OJ)$ a une équation de la forme $x = a$ (elle n'a pas de pente).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir la formule du coefficient directeur $m = \\frac{y_B - y_A}{x_B - x_A}$ à partir de deux points.\n" +
            "- Montrer comment trouver $p$ puis comment tracer une droite à l'aide d'un tableau de deux valeurs.",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Équation d'une droite passant par deux points et tracé :")}\n${green("- Formule de la pente :")}\n${green("- Exemple résolu et tableau de valeurs :")}`,
          evalEnseignant:
            "- Faire déterminer des équations réduites passant par deux points et tracer des droites.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(AB)$ une droite d'équation $y = mx + p$ passant par $A(1; 3)$ et $B(3; 7)$.\n` +
            "1) Remplacer les coordonnées de $A$ et $B$ dans $y = mx + p$ pour obtenir deux égalités.\n" +
            "2) En soustrayant membre à membre, exprimer $m$ en fonction de $x_A, y_A, x_B, y_B$ et calculer $m$.\n" +
            "3) En déduire $p$, puis construire un tableau de deux points pour tracer $(D') : y = -\\frac{1}{2}x + 3$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Déterminer l'équation d'une droite et la représenter :")}`,
          `${green("Propriété (Coefficient directeur) :")} Si la droite $(AB)$ passe par deux points $A(x_A ; y_A)$ et $B(x_B ; y_B)$ avec $x_A \\neq x_B$, alors son coefficient directeur est :\n` +
            "$$m = \\frac{y_B - y_A}{x_B - x_A}$$\n" +
            "*(Si $x_A = x_B$, la droite $(AB)$ est parallèle à $(OJ)$ et a pour équation $x = x_A$.)*",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Déterminer l'équation réduite de la droite $(AB)$ passant par $A(2; -1)$ et $B(4; 5)$.\n` +
              "2) Déterminer l'équation réduite de $(EF)$ avec $E(-3; 4)$ et $F(-3; 1)$.\n" +
              "3) Tracer dans un repère $(O; I; J)$ la droite $(\\Delta) : y = 2x - 3$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu :")} Déterminons l'équation de $(AB)$ avec $A(-1; 4)$ et $B(3; -4)$.\n` +
              "• Calcul de $m$ : $m = \\frac{-4 - 4}{3 - (-1)} = \\frac{-8}{4} = -2$, donc $y = -2x + p$.\n" +
              "• Calcul de $p$ : comme $A(-1; 4) \\in (AB)$, on a $4 = -2(-1) + p \\text{ donc } 4 = 2 + p \\text{ donc } p = 2$.\n" +
              "• Conclusion : $(AB) : y = -2x + 2$." +
              `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">$x$</th><th style="border:1px solid #94a3b8; padding:3px;">$0$</th><th style="border:1px solid #94a3b8; padding:3px;">$2$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">$y = -2x + 2$</td><td style="border:1px solid #94a3b8; padding:3px;">$2$</td><td style="border:1px solid #94a3b8; padding:3px;">$-2$</td></tr></tbody></table>`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire conjecturer sur un repère la condition sur les coefficients directeurs pour que deux droites soient parallèles.\n" +
            "- Appliquer cette condition pour vérifier le parallélisme ou déterminer l'équation d'une parallèle passant par un point.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Parallélisme de deux droites :")}\n${green("- Propriété :")}\n${green("- Exemple résolu :")}`,
          evalEnseignant:
            "- Proposer des recherches d'équations de parallèles et des vérifications de parallélisme.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O; I; J)$, tracer $(D_1) : y = 2x + 1$ et $(D_2) : y = 2x - 2$.\n` +
            "1) Quelle est la position relative de $(D_1)$ et $(D_2)$ ?\n" +
            "2) Soient $A(0; 1), B(1; 3) \\in (D_1)$ et $C(0; -2), E(1; 0) \\in (D_2)$. Calculer $\\overrightarrow{AB}$ et $\\overrightarrow{CE}$ : que constate-t-on ?",
          `${red("Application :")} 1) Les droites $(D) : y = \\frac{3}{2}x - 1$ et $(D') : 3x - 2y + 5 = 0$ sont-elles parallèles ?\n` +
            "2) Déterminer l'équation réduite de la droite $(\\Delta)$ parallèle à $(L) : y = -4x + 7$ et passant par $A(2; -3)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Parallélisme de deux droites :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, soient $(D) : y = mx + p$ et $(D') : y = m'x + p'$ deux droites.\n` +
            "$$(D) // (D') \\text{ équivaut à } m = m'$$\n" +
            "*Deux droites ont la même direction (sont parallèles) si et seulement si elles ont le même coefficient directeur.*",
          `${green("Remarque :")} Si $m = m'$ et $p = p'$, les droites sont **confondues** ; si $m = m'$ et $p \\neq p'$, elles sont **strictement parallèles** (aucun point commun).`,
          `${green("Exemple résolu :")} Déterminons l'équation de $(D')$ parallèle à $(D) : y = 3x - 5$ passant par $A(1; 4)$.\n` +
            "• Comme $(D') // (D)$, elle a la même pente $m' = 3$, donc $(D') : y = 3x + p'$.\n" +
            "• Comme $A(1; 4) \\in (D')$, on a $4 = 3(1) + p' \\text{ donc } p' = 1$. D'où $(D') : y = 3x + 1$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire découvrir dans un repère orthonormé la relation $m \\times m' = -1$ (à l'aide de la réciproque de Pythagore).\n" +
            "- Appliquer la perpendicularité au calcul de l'équation d'une médiatrice ou d'une hauteur.",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Perpendicularité de deux droites (repère orthonormé) :")}\n${green("- Propriété :")}\n${green("- Exemple résolu (médiatrice) :")}`,
          evalEnseignant:
            "- Proposer des recherches d'équations de perpendiculaires et de médiatrice d'un segment.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère **orthonormé** $(O; I; J)$, on trace $(D_1) : y = 2x + 1$, $(D_2) : y = 2x - 2$ et $(D_3) : y = -\\frac{1}{2}x + 2$.\n` +
            "1) Vérifier que $A(0; 1) \\in (D_1)$, $B(1; 3) \\in (D_1)$ et $C(2; 1) \\in (D_3)$.\n" +
            "2) Calculer $OP^2$, $OQ^2$ et $PQ^2$ pour $O(0;0)$, $P(1; 2)$ et $Q(2; -1)$. Que dire de $(OP)$ et $(OQ)$ ?\n" +
            "3) Calculer le produit des pentes de $(D_1)$ et $(D_3)$." +
            ggbBlock({
              type: "plot",
              caption: "Droites parallèles (D1, D2) et perpendiculaire (D3) dans un repère orthonormé",
              xMin: -3,
              xMax: 5,
              yMin: -3,
              yMax: 5,
              grid: true,
              functions: [
                { expr: "2*x + 1", label: "D1: y=2x+1", color: "#2563eb" },
                { expr: "2*x - 2", label: "D2: y=2x-2", color: "#16a34a" },
                { expr: "-0.5*x + 2", label: "D3: y=-0.5x+2", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("IV. Perpendicularité de deux droites :")}`,
          `${green("Propriété :")} Dans un **repère orthonormé** $(O; I; J)$, soient $(D) : y = mx + p$ et $(D') : y = m'x + p'$ (avec $m \\neq 0$ et $m' \\neq 0$).\n` +
            "$$(D) \\perp (D') \\text{ équivaut à } m \\times m' = -1$$",
          `${green("Remarque :")} Une droite d'équation $x = a$ (verticale) et une droite d'équation $y = b$ (horizontale) sont perpendiculaires.`,
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Dans un repère orthonormé $(O; I; J)$, on donne $A(1; 2)$ et $B(5; 0)$.\n` +
              "1) Déterminer l'équation réduite de la droite $(AB)$.\n" +
              "2) Calculer les coordonnées du milieu $M$ de $[AB]$.\n" +
              "3) En déduire l'équation réduite de la **médiatrice** $(\\Delta)$ du segment $[AB]$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu :")} Déterminons l'équation de $(D')$ perpendiculaire à $(\\Delta) : y = 3x - 4$ passant par $A(6; 1)$.\n` +
              "• Soit $m'$ le coefficient directeur de $(D')$. Comme $(D') \\perp (\\Delta)$, on a $3 \\times m' = -1 \\text{ donc } m' = -\\frac{1}{3}$.\n" +
              "• Donc $(D') : y = -\\frac{1}{3}x + p'$. Comme $A(6; 1) \\in (D')$, on obtient $1 = -\\frac{1}{3}(6) + p' \\text{ donc } 1 = -2 + p' \\text{ donc } p' = 3$.\n" +
              "• Conclusion : $(D') : y = -\\frac{1}{3}x + 3$.",
          ].join("<br><br>"),
          notes:
            "Rappel : la condition $m \\times m' = -1$ n'est valable que dans un repère **orthonormé**.",
        },
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 14 : « Équation d'une droite »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 14 : « Équation d'une droite »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 14 : « Équation d'une droite »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 14 : « Équation d'une droite »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 14 : « Équation d'une droite »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 14 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $(D) : y = -2x + 5$.\n" +
            "  $1)$ Les points $E(1; 3)$ et $F(-2; 8)$ appartiennent-ils à $(D)$ ?\n" +
            "  $2)$ Déterminer l'équation réduite de la droite $(AB)$ avec $A(-1; 4)$ et $B(3; -2)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** On considère $(\\Delta) : y = \\frac{1}{2}x - 3$ et $C(4; -1)$.\n" +
            "  $1)$ Vérifier si $C \\in (\\Delta)$. $2)$ Trouver l'équation de $(D_1)$ parallèle à $(\\Delta)$ passant par $K(2; 5)$.\n" +
            "  $3)$ Trouver l'équation de $(D_2)$ perpendiculaire à $(\\Delta)$ passant par $K(2; 5)$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 3 :** Dans un repère orthonormé $(O; I; J)$, on place $A(2; 3)$, $B(-2; 1)$ et $C(0; -3)$.\n" +
            "  $1)$ Déterminer l'équation réduite de $(AB)$ et celle de $(BC)$.\n" +
            "  $2)$ Montrer que $(AB) \\perp (BC)$.\n" +
            "  $3)$ Calculer les coordonnées de $M$ milieu de $[AC]$, puis déterminer l'équation de la médiatrice $(\\Delta)$ de $[AC]$.\n" +
            "  $4)$ Résoudre le système formé par les équations de $(AB)$ et $(\\Delta)$ pour trouver leur point d'intersection.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-15 : Fonctions linéaires et affines
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions linéaires et affines",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer l'image d'un nombre et déterminer l'antécédent d'un nombre par une fonction linéaire $f(x) = ax$ ou affine $g(x) = ax + b$.\n" +
      "- Déterminer le coefficient et l'expression d'une fonction linéaire ($a = \\frac{f(x)}{x}$) ou affine ($a = \\frac{g(x_1)-g(x_2)}{x_1-x_2}$).\n" +
      "- Représenter graphiquement une fonction linéaire et une fonction affine et effectuer des lectures graphiques (image, antécédent, intersection).\n" +
      "- Modéliser des situations de proportionnalité, de pourcentages, de tarification ou de géométrie à l'aide de fonctions linéaires ou affines.",
    programContents:
      "- Fonction linéaire $f(x) = ax$ : définition, coefficient, lien avec la proportionnalité et les pourcentages.\n" +
      "- Représentation graphique d'une fonction linéaire (droite passant par l'origine $O$).\n" +
      "- Fonction affine $g(x) = ax + b$ : définition, cas particuliers, proportionnalité des accroissements.\n" +
      "- Représentation graphique d'une fonction affine et lectures graphiques.",
    pedagogicalGuidelines:
      "Lier explicitement l'expression $g(x) = ax + b$ à l'équation réduite de la droite $(D_g) : y = ax + b$. Exploiter les situations de pourcentages (augmentation/réduction de $t\\%$) et les problèmes de comparaison de deux tarifs. Hors programme : fonctions du 2nd degré (parabole), fonction homographique (hyperbole), limites et dérivées.",
    prerequisites:
      "- Proportionnalité et pourcentages (1AC/2AC).\n" +
      "- Équations du 1er degré et équation réduite d'une droite (3AC S2).",
    extensions:
      "- Généralités sur les fonctions, fonction carré et homographique (Tronc Commun).\n" +
      "- Dérivation et étude de fonctions (1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Partir d'un tableau de proportionnalité (débit d'eau ou périmètre d'un carré) pour définir la fonction linéaire $f(x) = ax$.\n" +
            "- Introduire le vocabulaire image / antécédent et la formule du coefficient $a = \\frac{f(x)}{x}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction linéaire :")}\n${green("- Définition et vocabulaire :")}\n${green("- Lien avec la proportionnalité et coefficient :")}\n${green("- Application aux pourcentages :")}`,
          evalEnseignant:
            "- Proposer des calculs d'images, d'antécédents et la détermination d'une fonction linéaire à partir d'un nombre non nul et son image.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un robinet remplit un réservoir à raison de $12\\text{ L/min}$. On note $V(t)$ le volume d'eau versé après $t$ minutes.\n` +
            "1) Compléter le tableau suivant et vérifier que c'est un tableau de proportionnalité :" +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Durée $t$ (min)</th><th style="border:1px solid #94a3b8; padding:3px;">$2$</th><th style="border:1px solid #94a3b8; padding:3px;">$5$</th><th style="border:1px solid #94a3b8; padding:3px;">$7$</th><th style="border:1px solid #94a3b8; padding:3px;">$t$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Volume $V(t)$ (L)</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td></tr></tbody></table>` +
            "2) Calculer $V(8)$ et déterminer $t$ tel que $V(t) = 108$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction linéaire :")}`,
          `${green("Définition :")} Soit $a$ un nombre réel connu. La relation qui à tout réel $x$ associe le nombre $ax$ s'appelle une **fonction linéaire** de coefficient $a$, notée $f : x \\mapsto ax$ ou $f(x) = ax$.\n` +
            "• $f(x)$ est l'**image** de $x$ par $f$ ;\n" +
            "• $x$ est l'**antécédent** de $f(x)$ par $f$.",
          `${green("Propriété (Coefficient) :")} Si $f$ est une fonction linéaire, alors pour tout nombre réel non nul $x \\neq 0$ :\n` +
            "$$a = \\frac{f(x)}{x}$$",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 1)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 1 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")} 1) Soit $f(x) = -\\frac{3}{2}x$. Calculer $f(4)$, $f(-2)$ et l'antécédent de $9$.\n` +
              "2) $h$ est une fonction linéaire telle que $h(3) = -12$. Déterminer $h(x)$, puis calculer $h(\\sqrt{2})$.\n" +
              "3) Un article coûte $x\\text{ DH}$. Après une remise de $20\\%$, exprimer son nouveau prix $p(x)$ en fonction de $x$.",
          ].join("<br><br>"),
        cours: [
            `${green("Pourcentages et fonction linéaire :")}\n` +
              "• Augmenter un nombre $x$ de $t\\%$ revient à lui appliquer la fonction linéaire $x \\mapsto \\left(1 + \\frac{t}{100}\\right)x$.\n" +
              "• Diminuer un nombre $x$ de $t\\%$ revient à lui appliquer la fonction linéaire $x \\mapsto \\left(1 - \\frac{t}{100}\\right)x$.",
            `${green("Exemple résolu :")} Déterminer la fonction linéaire $f$ telle que $f(-2) = 10$.\n` +
              "• Le coefficient vaut $a = \\frac{f(-2)}{-2} = \\frac{10}{-2} = -5$, donc $f(x) = -5x$.\n" +
              "• Antécédent de $35$ : on résout $f(x) = 35 \\text{ équivaut à } -5x = 35 \\text{ équivaut à } x = -7$.",
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'application sur le coefficient $a$ et la remise de $20\\%$.",
          tissageEnseignant:
            "- Relier les couples $(x; f(x))$ à une droite passant par l'origine $O(0; 0)$.\n" +
            "- Faire lire graphiquement l'image d'un nombre et l'antécédent d'un nombre, et vérifier l'appartenance d'un point à la droite.",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Représentation graphique d'une fonction linéaire :")}\n${green("- Propriété :")}\n${green("- Lecture graphique et appartenance :")}`,
          evalEnseignant:
            "- Proposer des tracés de fonctions linéaires et des lectures graphiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = 2x$.\n` +
            "1) Calculer $f(-1)$, $f(0)$, $f(1)$ et $f(2)$, puis placer les points $(x; f(x))$ dans un repère $(O; I; J)$.\n" +
            "2) Quelle figure forment ces points ? Par quel point particulier passe-t-elle toujours ?" +
            ggbBlock({
              type: "plot",
              caption: "Fonction linéaire f(x) = a·x : la droite passe toujours par l'origine O(0;0)",
              xMin: -3,
              xMax: 4,
              yMin: -4,
              yMax: 7,
              grid: true,
              functions: [{ expr: "2*x", label: "f(x) = a·x", color: "#16a34a" }],
              points: [
                { x: 0, y: 0, label: "O(0;0)", color: "#0f172a" },
                { x: 1, y: 2, label: "A(1;2)", color: "#16a34a" },
              ],
              animation: {
                slider: "a",
                min: -3,
                max: 3,
                step: 0.5,
                speed: 0.8,
                defaultValue: 2,
                autoPlay: true,
                description: "Faites varier la pente a : la droite pivote toujours autour de l'origine O(0;0)",
              },
            }),
          `${red("Application :")} 1) Tracer dans un repère $(O; I; J)$ la représentation graphique $(D)$ de $g(x) = -\\frac{2}{3}x$.\n` +
            "2) Vérifier si $M(3; -2)$ et $N(-6; 3)$ appartiennent à $(D)$.\n" +
            "3) Lire graphiquement l'image de $-3$ et l'antécédent de $2$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Représentation graphique d'une fonction linéaire :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, l'ensemble des points $M(x ; f(x))$ constituant la représentation graphique d'une fonction linéaire $f(x) = ax$ est la **droite passant par l'origine $O(0; 0)$** et le point $A(1 ; a)$ (ou tout autre point $(x_0 ; ax_0)$ avec $x_0 \\neq 0$).`,
          `${green("Appartenance et lecture graphique :")}\n` +
            "• Un point $M(x_M; y_M)$ appartient à $(D_f) \\text{ équivaut à } f(x_M) = y_M$.\n" +
            "• **Lire l'image de $x_0$ :** partir de $x_0$ sur l'axe des abscisses, rejoindre $(D_f)$ verticalement puis lire sur l'axe des ordonnées.\n" +
            "• **Lire l'antécédent de $y_0$ :** partir de $y_0$ sur l'axe des ordonnées, rejoindre $(D_f)$ horizontalement puis lire sur l'axe des abscisses.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        title: "la séance 4",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la fonction affine $g(x) = ax + b$ via un tarif fixe + consommation.\n" +
            "- Démontrer la propriété de proportionnalité des accroissements $a = \\frac{g(x_1) - g(x_2)}{x_1 - x_2}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Fonction affine :")}\n${green("- Définition et cas particuliers :")}\n${green("- Propriété des accroissements :")}\n${green("- Exemple résolu :")}`,
          evalEnseignant:
            "- Proposer de déterminer $g(x)$ connaissant deux images distinctes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un taxi facture $7{,}5\\text{ DH}$ de prise en charge puis $4\\text{ DH}$ par kilomètre parcouru.\n` +
            "1) Exprimer le prix $P(x)$ (en DH) en fonction de la distance $x$ (en km). Compléter le tableau :" +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Distance $x$ (km)</th><th style="border:1px solid #94a3b8; padding:3px;">$0$</th><th style="border:1px solid #94a3b8; padding:3px;">$2$</th><th style="border:1px solid #94a3b8; padding:3px;">$5$</th><th style="border:1px solid #94a3b8; padding:3px;">$10$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Prix $P(x)$ (DH)</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\dots$</td></tr></tbody></table>` +
            "2) Est-ce une situation de proportionnalité ? Calculer $\\frac{P(5) - P(2)}{5 - 2}$ et $\\frac{P(10) - P(5)}{10 - 5}$. Que constate-t-on ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction affine :")}`,
          `${green("Définition :")} Soient $a$ et $b$ deux nombres réels. La fonction définie sur $\\mathbb{R}$ par $g(x) = ax + b$ s'appelle une **fonction affine**.\n` +
            "• $a$ est le **coefficient** (taux d'accroissement) ; $b$ est l'ordonnée à l'origine ($g(0) = b$).\n" +
            "• **Cas particuliers :** Si $b = 0$, $g(x) = ax$ est **linéaire**. Si $a = 0$, $g(x) = b$ est **constante**.",
          `${green("Propriété (Proportionnalité des accroissements) :")} Si $g$ est une fonction affine, alors pour tous nombres réels distincts $x_1 \\neq x_2$ :\n` +
            "$$a = \\frac{g(x_1) - g(x_2)}{x_1 - x_2}$$",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-5",
        kind: "seance",
        title: "la séance 5",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 3)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 3 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")} 1) Soit $g$ une fonction affine telle que $g(2) = 5$ et $g(-1) = -4$. Déterminer l'expression de $g(x)$.\n` +
              "2) Calculer $g(0)$, $g(\\frac{1}{3})$ et résoudre l'équation $g(x) = 11$.",
          ].join("<br><br>"),
        cours: [
            `${green("Exemple résolu :")} Déterminons la fonction affine $f$ sachant que $f(1) = 4$ et $f(3) = -2$.\n` +
              "• Calcul de $a$ : $a = \\frac{f(3) - f(1)}{3 - 1} = \\frac{-2 - 4}{2} = \\frac{-6}{2} = -3$. Donc $f(x) = -3x + b$.\n" +
              "• Calcul de $b$ : comme $f(1) = 4$, on a $-3(1) + b = 4 \\text{ donc } b = 7$.\n" +
              "• Conclusion : $f(x) = -3x + 7$. (Vérification : $f(3) = -9 + 7 = -2$.)",
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-6",
        kind: "seance",
        title: "la séance 6",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Lier explicitement $g(x) = ax + b$ à la droite d'équation réduite $y = ax + b$.\n" +
            "- Faire comparer graphiquement deux fonctions (linéaire et affine) et interpréter leur point d'intersection.",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Représentation graphique d'une fonction affine :")}\n${green("- Propriété et lien avec l'équation d'une droite :")}\n${green("- Comparaison graphique et point d'intersection :")}`,
          evalEnseignant:
            "- Proposer le tracé de deux fonctions sur un même repère et la résolution graphique de $f(x) = g(x)$ et $f(x) > g(x)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O; I; J)$, on considère $f(x) = 2x$ et $g(x) = 2x + 1$ et $h(x) = -x + 4$.\n` +
            "1) Tracer $(D_f)$, $(D_g)$ et $(D_h)$. Quelle est la position relative de $(D_f)$ et $(D_g)$ ?\n" +
            "2) Lire les coordonnées du point d'intersection $M$ de $(D_f)$ et $(D_h)$, puis vérifier par le calcul en résolvant $f(x) = h(x)$." +
            ggbBlock({
              type: "plot",
              caption: "Représentations de f(x) = 2x, g(x) = 2x + 1 et h(x) = -x + 4",
              xMin: -3,
              xMax: 5,
              yMin: -4,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "2*x", label: "f(x)=2x", color: "#16a34a" },
                { expr: "2*x + 1", label: "g(x)=2x+1", color: "#2563eb" },
                { expr: "-x + 4", label: "h(x)=-x+4", color: "#dc2626" },
              ],
            }),
          `${red("Application :")} Soit $g(x) = -2x + 5$. Tracer $(D_g)$ dans un repère $(O; I; J)$ et lire l'antécédent de $1$ puis résoudre graphiquement $g(x) \\ge 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("IV. Représentation graphique d'une fonction affine :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, la représentation graphique d'une fonction affine $g(x) = ax + b$ est la **droite $(D_g)$ d'équation réduite $y = ax + b$**.\n` +
            "• $(D_g)$ passe par le point $(0 ; b)$ et est parallèle à la droite représentant la fonction linéaire $x \\mapsto ax$.",
          `${green("Intersection de deux droites :")}\n` +
            "Si $(D_f)$ et $(D_g)$ se coupent en $M(x_0; y_0)$, alors $x_0$ est la solution de l'équation **$f(x) = g(x)$** et $y_0 = f(x_0) = g(x_0)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 15 : « Fonctions linéaires et affines »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 15 : « Fonctions linéaires et affines »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 15 : « Fonctions linéaires et affines »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 15 : « Fonctions linéaires et affines »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 15 : « Fonctions linéaires et affines »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 15 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $f$ est la fonction linéaire telle que $f(5) = -15$.\n" +
            "  $1)$ Déterminer $f(x)$. $2)$ Calculer $f(-2)$ et trouver le nombre dont l'image est $12$.\n" +
            "• **Exercice 2 :** Déterminer la fonction affine $g$ vérifiant $g(1) = -1$ et $g(4) = 5$, puis tracer $(D_g)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Sur un graphique, une droite $(D)$ passe par $A(0; 3)$ et $B(2; -1)$.\n" +
            "  $1)$ Déterminer la fonction affine $g$ représentée par $(D)$.\n" +
            "  $2)$ Le point $C(-3; 9)$ appartient-il à $(D)$ ? $3)$ Calculer l'abscisse du point d'intersection de $(D)$ avec l'axe $(OI)$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 4 :** Une bibliothèque propose deux tarifs :\n" +
            "  – Tarif 1 : $10\\text{ DH}$ par livre emprunté ;\n" +
            "  – Tarif 2 : abonnement de $80\\text{ DH}$ puis $5\\text{ DH}$ par livre emprunté.\n" +
            "  $1)$ Exprimer en fonction du nombre $x$ de livres empruntés les coûts $f(x)$ (Tarif 1) et $g(x)$ (Tarif 2).\n" +
            "  $2)$ Représenter $(D_f)$ et $(D_g)$ dans un même repère orthogonal ($1\\text{ cm}$ pour $2$ livres en abscisse, $1\\text{ cm}$ pour $20\\text{ DH}$ en ordonnée).\n" +
            "  $3)$ Résoudre $f(x) = g(x)$ et interpréter graphiquement. À partir de combien de livres le Tarif 2 est-il plus avantageux ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-16 : Géométrie dans l'espace
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et justifier l'orthogonalité d'une droite et d'un plan dans des solides usuels (cube, pavé droit, pyramide, cône).\n" +
      "- Calculer des longueurs, aires et volumes dans l'espace en appliquant les théorèmes de Pythagore et de Thalès.\n" +
      "- Calculer l'effet d'un agrandissement ou d'une réduction de rapport $k$ sur les longueurs ($k$), les aires ($k^2$) et les volumes ($k^3$).\n" +
      "- Déterminer la section d'une pyramide ou d'un cône par un plan parallèle à sa base et calculer le volume du solide réduit ou du tronc.",
    programContents:
      "- Position relative et orthogonalité d'une droite et d'un plan dans l'espace.\n" +
      "- Application des théorèmes de Pythagore et de Thalès dans l'espace et calcul de volumes (pavé, prisme, cylindre, pyramide, cône).\n" +
      "- Agrandissement et réduction : conservation des angles, facteurs $k$, $k^2$ et $k^3$.\n" +
      "- Section plane d'une pyramide ou d'un cône parallèlement à la base.",
    pedagogicalGuidelines:
      "Mobiliser des solides concrets (cube, pavé droit, pyramide régulière, cône) pour travailler l'orthogonalité droite-plan et les triangles rectangles cachés dans l'espace. Insister sur le passage de $k$ (longueurs) à $k^2$ (aires) et $k^3$ (volumes), notamment pour le calcul du volume d'un tronc de pyramide ou de cône ($V_{\\text{tronc}} = V - V'$). Hors programme : produit scalaire, produit vectoriel et équation de plans dans l'espace.",
    prerequisites:
      "- Prisme droit et cylindre (1AC), pyramide et cône de révolution (2AC).\n" +
      "- Théorème de Thalès et théorème de Pythagore (3AC S1).",
    extensions:
      "- Géométrie analytique dans l'espace (1BAC SM / 2BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Observer sur un pavé droit les positions relatives droite-plan (parallèle, incluse, sécante, orthogonale).\n" +
            "- Énoncer le critère d'orthogonalité droite-plan et sa conséquence.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Orthogonalité d'une droite et d'un plan dans l'espace :")}\n${green("- Propriété et conséquence :")}\n${green("- Exemple résolu sur un pavé droit :")}`,
          evalEnseignant:
            "- Faire justifier des perpendicularités d'arêtes ou de diagonales dans un cube ou un pavé droit.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCDEFGH$ un pavé droit tel que $AB = 4\\text{ cm}$, $BC = 3\\text{ cm}$ et $AE = 5\\text{ cm}$.\n` +
            "1) Quelle est la position de l'arête $(AE)$ par rapport à $(AB)$ et $(AD)$ ? Que peut-on dire de $(AE)$ et du plan $(ABCD)$ ?\n" +
            "2) Quelle est la nature du triangle $EAC$ ? Expliquer pourquoi $(AE) \\perp (AC)$." +
            ggbBlock({
              type: "geometry",
              caption: "Pavé droit ABCDEFGH dans l'espace et diagonale EC",
              xRange: [-0.8, 6.2],
              yRange: [-0.6, 4.8],
              ggbCommands: [
                "A=(0.4,0.4)",
                "B=(3.6,0.4)",
                "C=(4.8,1.5)",
                "D=(1.6,1.5)",
                "E=(0.4,3.4)",
                "F=(3.6,3.4)",
                "G=(4.8,4.5)",
                "H=(1.6,4.5)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(E,F)",
                "s6 = Segment(F,G)",
                "s7 = Segment(G,H)",
                "s8 = Segment(H,E)",
                "s9 = Segment(A,E)",
                "s10 = Segment(B,F)",
                "s11 = Segment(C,G)",
                "s12 = Segment(D,H)",
                "d = Segment(E,C)",
                "SetColor(d,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Dans un cube $ABCDEFGH$ d'arête $6\\text{ cm}$, montrer que $(BF) \\perp (ABC)$, puis en déduire la nature du triangle $FBD$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Orthogonalité d'une droite et d'un plan dans l'espace :")}`,
          `${green("Propriété :")} Une droite $(D)$ est **perpendiculaire (orthogonale) à un plan $(P)$** en un point $O$ si elle est perpendiculaire à **deux droites sécantes** contenues dans ce plan $(P)$.`,
          `${green("Conséquence fondamentale :")} Si une droite $(D)$ est perpendiculaire à un plan $(P)$, alors $(D)$ est orthogonale à **toute droite** contenue dans $(P)$.\n` +
            "*En particulier, si $(D)$ coupe $(P)$ en $O$, alors $(D)$ est perpendiculaire à toute droite de $(P)$ passant par $O$.*",
          `${green("Exemple résolu :")} Dans le pavé droit $ABCDEFGH$, la face $ABFE$ est un rectangle donc $(AE) \\perp (AB)$, et la face $ADHE$ est un rectangle donc $(AE) \\perp (AD)$. Comme $(AB)$ et $(AD)$ sont deux droites sécantes du plan $(ABCD)$, on a $(AE) \\perp (ABCD)$. La droite $(AC)$ étant contenue dans $(ABCD)$, on en déduit $(AE) \\perp (AC)$, donc $EAC$ est rectangle en $A$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Mobiliser les théorèmes de Pythagore et de Thalès dans des triangles rectangles extraits de solides usuels.\n" +
            "- Récapituler les formules d'aires et de volumes (cube, pavé, prisme, cylindre, pyramide, cône).",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Calculs de longueurs et volumes des solides usuels :")}\n${green("- Tableau récapitulatif des volumes :")}\n${green("- Exemple résolu (Pythagore dans l'espace) :")}`,
          evalEnseignant:
            "- Proposer des calculs de diagonales, hauteurs et volumes dans un pavé, un cylindre et une pyramide.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $SABCD$ une pyramide régulière à base carrée $ABCD$ de côté $AB = 6\\text{ cm}$, de centre $O$ et d'arête latérale $SA = 9\\text{ cm}$.\n` +
            "1) Calculer $AC$ puis $OA$ dans la base carrée $ABCD$.\n" +
            "2) Sachant que $(SO) \\perp (ABCD)$, calculer la hauteur $SO$ de la pyramide.\n" +
            "3) Calculer le volume de la pyramide $SABCD$." +
            ggbBlock({
              type: "geometry",
              caption: "Pyramide régulière SABCD dans l'espace de hauteur SO",
              xRange: [-0.6, 5.6],
              yRange: [-0.6, 4.8],
              ggbCommands: [
                "A=(0.5,0.4)",
                "B=(3.7,0.4)",
                "C=(4.7,1.4)",
                "D=(1.5,1.4)",
                "O=(2.6,0.9)",
                "S=(2.6,4.2)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(S,A)",
                "s6 = Segment(S,B)",
                "s7 = Segment(S,C)",
                "s8 = Segment(S,D)",
                "h = Segment(S,O)",
                "SetColor(h,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Un cône de révolution a un rayon de base $r = 3\\text{ cm}$ et une génératrice $SM = 5\\text{ cm}$. Calculer sa hauteur $SO$ puis son volume exact (en fonction de $\\pi$).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Calcul de longueurs et volumes dans les solides usuels :")}`,
          `${green("Tableau des volumes ($\\mathcal{B}$ = aire de la base, $h$ = hauteur) :")}` +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:4px;">Solide</th><th style="border:1px solid #94a3b8; padding:4px;">Formule du volume</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:4px;">Cube d'arête $a$ / Pavé droit ($L, \\ell, h$)</td><td style="border:1px solid #94a3b8; padding:4px;">$V = a^3$ $\\quad / \\quad$ $V = L \\times \\ell \\times h$</td></tr><tr><td style="border:1px solid #94a3b8; padding:4px;">Prisme droit / Cylindre de révolution</td><td style="border:1px solid #94a3b8; padding:4px;">$V = \\mathcal{B} \\times h$ $\\quad$ ($V_{\\text{cyl}} = \\pi r^2 h$)</td></tr><tr><td style="border:1px solid #94a3b8; padding:4px;">Pyramide / Cône de révolution</td><td style="border:1px solid #94a3b8; padding:4px;">$V = \\frac{1}{3} \\mathcal{B} \\times h$ $\\quad$ ($V_{\\text{cône}} = \\frac{1}{3}\\pi r^2 h$)</td></tr></tbody></table>`,
          `${green("Exemple résolu (Pavé droit) :")} Pour $AB = 4\\text{ cm}$, $BC = 3\\text{ cm}$ et $AE = 5\\text{ cm}$ :\n` +
            "• Dans $ABC$ rectangle en $B$ : $AC^2 = AB^2 + BC^2 = 16 + 9 = 25 \\text{ donc } AC = 5\\text{ cm}$.\n" +
            "• Dans $EAC$ rectangle en $A$ : $EC^2 = EA^2 + AC^2 = 25 + 25 = 50 \\text{ donc } EC = \\sqrt{50} = 5\\sqrt{2}\\text{ cm}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire découvrir expérimentalement sur un carré puis un cube comment varient périmètre, aire et volume lorsqu'on multiplie les longueurs par $k$.\n" +
            "- Énoncer le théorème d'agrandissement et de réduction ($k$, $k^2$, $k^3$).",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Agrandissement et réduction :")}\n${green("- Définition :")}\n${green("- Théorème fondamental ($k$, $k^2$, $k^3$) :")}\n${green("- Exemples résolus :")}`,
          evalEnseignant:
            "- Proposer des calculs d'aires et de volumes après agrandissement ou réduction, ainsi que la recherche du rapport $k$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un cube a pour arête $a = 3\\text{ cm}$. On multiplie toutes ses arêtes par $k = 2$.\n` +
            "1) Calculer pour le petit cube puis pour le grand cube : l'arête, l'aire d'une face et le volume.\n" +
            "2) Par combien ont été multipliés l'arête, l'aire d'une face et le volume ?\n" +
            "3) Reprendre la question si l'on multiplie les arêtes par $k = \\frac{1}{3}$.",
          `${red("Application :")} Un récipient cylindrique a une aire de base $\\mathcal{B} = 40\\text{ cm}^2$ et un volume $V = 240\\text{ cm}^3$.\n` +
            "1) On réalise une maquette réduite de rapport $k = \\frac{1}{2}$. Calculer la nouvelle aire de base $\\mathcal{B}'$ et le nouveau volume $V'$.\n" +
            "2) Un autre modèle agrandi a un volume de $6480\\text{ cm}^3$. Quel est le rapport d'agrandissement $k'$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Agrandissement et réduction :")}`,
          `${green("Définition :")} Lorsqu'on multiplie toutes les longueurs d'une figure ou d'un solide par un réel $k > 0$ :\n` +
            "• si $k > 1$, on obtient un **agrandissement** de rapport $k$ ;\n" +
            "• si $0 < k < 1$, on obtient une **réduction** de rapport $k$.",
          `${green("Théorème fondamental :")} Lors d'un agrandissement ou d'une réduction de rapport $k > 0$ :\n` +
            "1. Les **longueurs** (et périmètres) sont multipliées par **$k$** : $L' = k \\times L$.\n" +
            "2. Les **aires** sont multipliées par **$k^2$** : $\\mathcal{A}' = k^2 \\times \\mathcal{A}$.\n" +
            "3. Les **volumes** sont multipliés par **$k^3$** : $V' = k^3 \\times V$.\n" +
            "4. Les mesures des **angles** (ainsi que le parallélisme et la perpendicularité) sont **conservées**.",
          `${green("Exemple résolu :")} Un cône a un volume $V = 160\\text{ cm}^3$. Si on le réduit de rapport $k = \\frac{1}{4}$, le nouveau volume est $V' = \\left(\\frac{1}{4}\\right)^3 \\times 160 = \\frac{160}{64} = 2{,}5\\text{ cm}^3$.`,
        ].join("<br><br>"),
        notes:
          "Piège majeur : lors d'une réduction/agrandissement de rapport $k$, les aires sont multipliées par **$k^2$** et les volumes par **$k^3$** (jamais par $k$ !).",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Mobiliser Thalès pour identifier la nature et le rapport de la section d'une pyramide ou d'un cône par un plan parallèle à la base.\n" +
            "- Faire calculer le volume de la petite pyramide (ou cône) puis celui du tronc.",
          tracesEnseignant: `- Présenter le cours :\n${red("IV. Section d'une pyramide ou d'un cône par un plan parallèle à la base :")}\n${green("- Propriété et rapport de réduction :")}\n${green("- Volume du tronc de pyramide / cône :")}`,
          evalEnseignant:
            "- Proposer un problème complet de section parallèle et de tronc (format Examen Régional).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une pyramide $SABCD$ a une hauteur $SO = 12\\text{ cm}$ et une base carrée $ABCD$ de côté $6\\text{ cm}$.\n` +
            "On la coupe par un plan parallèle à sa base passant par $O' \\in [SO]$ tel que $SO' = 4\\text{ cm}$. La section est le quadrilatère $A'B'C'D'$.\n" +
            "1) En utilisant Thalès dans $SAB$ et $SBC$, calculer $k = \\frac{SO'}{SO}$ et le côté $A'B'$.\n" +
            "2) Calculer l'aire de $A'B'C'D'$ et le volume $V'$ de la petite pyramide $SA'B'C'D'$ de deux manières (formule directe et via $k^2, k^3$).\n" +
            "3) En déduire le volume du tronc de pyramide $ABCDA'B'C'D'$." +
            ggbBlock({
              type: "geometry",
              caption: "Section d'une pyramide SABCD par un plan parallèle à la base",
              xRange: [-0.6, 5.6],
              yRange: [-0.6, 5.0],
              ggbCommands: [
                "A=(0.5,0.4)",
                "B=(3.7,0.4)",
                "C=(4.7,1.4)",
                "D=(1.5,1.4)",
                "S=(2.6,4.5)",
                "Ap=(1.55,2.45)",
                "Bp=(3.15,2.45)",
                "Cp=(3.65,2.95)",
                "Dp=(2.05,2.95)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(S,A)",
                "s6 = Segment(S,B)",
                "s7 = Segment(S,C)",
                "s8 = Segment(S,D)",
                "sec = Polygon(Ap,Bp,Cp,Dp)",
                "SetColor(sec,\"#2563eb\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("IV. Section d'une pyramide ou d'un cône par un plan parallèle à la base :")}`,
          `${green("Propriété :")} Lorsqu'on coupe une pyramide (ou un cône de révolution) de hauteur $SO$ par un plan parallèle à sa base passant par $O' \\in [SO]$ :\n` +
            "• La section obtenue est une **réduction** de la base (un polygone semblable de même nature pour une pyramide ; un disque pour un cône) de rapport :\n" +
            "$$k = \\frac{SO'}{SO}$$\n" +
            "• La petite pyramide (ou le petit cône) de sommet $S$ est une **réduction** du solide initial de rapport $k$.\n" +
            "• Le volume du **tronc** (partie inférieure) est : $V_{\\text{tronc}} = V_{\\text{grand}} - V_{\\text{petit}} = (1 - k^3) V_{\\text{grand}}$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Un cône de révolution de hauteur $SO = 9\\text{ cm}$ a pour base un disque de rayon $R = 6\\text{ cm}$. On le coupe parallèlement à la base à $3\\text{ cm}$ du sommet $S$.\n` +
              "1) Calculer le coefficient de réduction $k$ et le rayon $r$ du disque de section.\n" +
              "2) Calculer le volume exact $V$ du grand cône, puis $V'$ du petit cône et $V_{\\text{tronc}}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu (Cône) :")} Avec $SO = 9$, $R = 6$ et $SO' = 3$ :\n` +
              "• $k = \\frac{SO'}{SO} = \\frac{3}{9} = \\frac{1}{3}$, donc $r = k \\times R = \\frac{1}{3} \\times 6 = 2\\text{ cm}$.\n" +
              "• Volume du grand cône : $V = \\frac{1}{3} \\pi R^2 \\times SO = \\frac{1}{3} \\pi \\times 36 \\times 9 = 108\\pi\\text{ cm}^3$.\n" +
              "• Volume du petit cône : $V' = k^3 \\times V = \\left(\\frac{1}{3}\\right)^3 \\times 108\\pi = \\frac{108\\pi}{27} = 4\\pi\\text{ cm}^3$.\n" +
              "• Volume du tronc de cône : $V_{\\text{tronc}} = 108\\pi - 4\\pi = 104\\pi\\text{ cm}^3$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 16 : « Géométrie dans l'espace »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 16 : « Géométrie dans l'espace »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 16 : « Géométrie dans l'espace »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 16 : « Géométrie dans l'espace »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 16 : « Géométrie dans l'espace »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 16 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Un cube a pour volume $27\\text{ cm}^3$. On réalise un agrandissement de rapport $k = 3$. Calculer l'arête, l'aire totale et le volume du cube agrandi.\n" +
            "• **Exercice 2 :** Un cylindre de rayon $4\\text{ cm}$ a un volume de $160\\pi\\text{ cm}^3$. Calculer sa hauteur.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Dans un pavé droit $ABCDEFGH$, $AB = 8\\text{ cm}$, $BC = 6\\text{ cm}$ et $CG = 5\\text{ cm}$.\n" +
            "  $1)$ Calculer $AC$ puis $AG$. $2)$ Calculer le volume de la pyramide $GABCD$.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 4 :** $SABCD$ est une pyramide de hauteur $[SA]$ telle que $(SA) \\perp (ABCD)$, $ABCD$ étant un rectangle avec $AB = 4\\text{ cm}$, $AD = 3\\text{ cm}$ et $SA = 6\\text{ cm}$.\n" +
            "  $1)$ Montrer que $SAB$ et $SAD$ sont rectangles en $A$, puis calculer $SB$ et $SD$.\n" +
            "  $2)$ Calculer le volume $V$ de la pyramide $SABCD$.\n" +
            "  $3)$ On coupe $SABCD$ par un plan parallèle à la base passant par $M \\in [SA]$ tel que $SM = 4\\text{ cm}$. Calculer le coefficient de réduction $k$, l'aire de la section $MNPR$ et le volume $V'$ de la pyramide $SMNPR$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3AC-S2-17 : Statistique
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer et exploiter les effectifs cumulés croissants (ECC), les fréquences et fréquences cumulées croissantes (FCC).\n" +
      "- Calculer la moyenne arithmétique, déterminer le mode (ou classe modale) et la médiane (ou classe médiane) d'une série statistique discrète ou regroupée en classes.\n" +
      "- Représenter une série statistique par un diagramme en bâtons ou un histogramme.\n" +
      "- Comparer la dispersion de deux séries statistiques de même moyenne à l'aide de l'étendue et de la répartition des valeurs.",
    programContents:
      "- Rappels : effectifs, fréquences, pourcentages, effectifs cumulés croissants (ECC) et fréquences cumulées croissantes (FCC).\n" +
      "- Paramètres de position : moyenne arithmétique, mode (classe modale), médiane (cas discret pair/impair et classe médiane).\n" +
      "- Représentations graphiques (diagramme en bâtons, histogramme).\n" +
      "- Approche intuitive de la dispersion : étendue.",
    pedagogicalGuidelines:
      "Consolider les notions de 2AC (ECC, fréquences, moyenne pondérée) avant d'introduire le mode, la médiane et l'étendue. Expliquer avec précision la méthode de détermination de la médiane pour un effectif total $N$ impair puis pair, ainsi que le repérage de la médiane à l'aide du tableau des ECC ou des FCC ($\\ge 50\\%$). Hors programme : variance, écart-type, quartiles et boîtes à moustaches (réservés au Tronc Commun).",
    prerequisites:
      "- Tableaux statistiques, effectifs cumulés, fréquences et moyenne pondérée (2AC).\n" +
      "- Proportionnalité et pourcentages.",
    extensions:
      "- Paramètres de dispersion (variance, écart-type) et quartiles (Tronc Commun).\n" +
      "- Probabilités (2BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver le vocabulaire statistique (population, caractère, valeur, effectif, fréquence, ECC, FCC).\n" +
            "- Revoir le calcul de la moyenne arithmétique pondérée et la lecture d'un diagramme en bâtons.",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels et moyenne arithmétique :")}\n${green("- Définitions et formules :")}\n${green("- Exemple complet avec tableau :")}`,
          evalEnseignant:
            "- Proposer un tableau d'effectifs à compléter (ECC, fréquences, moyenne) et des questions de pourcentages.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On a relevé les notes (sur $20$) obtenues par $25$ élèves lors d'un devoir :\n` +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Note $x_i$</th><th style="border:1px solid #94a3b8; padding:3px;">$8$</th><th style="border:1px solid #94a3b8; padding:3px;">$10$</th><th style="border:1px solid #94a3b8; padding:3px;">$12$</th><th style="border:1px solid #94a3b8; padding:3px;">$14$</th><th style="border:1px solid #94a3b8; padding:3px;">$16$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Effectif $n_i$</td><td style="border:1px solid #94a3b8; padding:3px;">$3$</td><td style="border:1px solid #94a3b8; padding:3px;">$6$</td><td style="border:1px solid #94a3b8; padding:3px;">$8$</td><td style="border:1px solid #94a3b8; padding:3px;">$5$</td><td style="border:1px solid #94a3b8; padding:3px;">$3$</td></tr></tbody></table>` +
            "1) Quel est l'effectif total $N$ ? Combien d'élèves ont obtenu une note $\\le 12$ ?\n" +
            "2) Calculer la fréquence en pourcentage des élèves ayant eu $12$, puis la moyenne de la classe." +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Répartition des notes de la classe",
              caption: "Diagramme en bâtons des notes sur 20",
              labels: ["8", "10", "12", "14", "16"],
              values: [3, 6, 8, 5, 3],
              color: "#2563eb",
            }),
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels : effectifs, fréquences et moyenne arithmétique :")}`,
          `${green("Définitions :")}\n` +
            "• L'**effectif total $N$** est la somme de tous les effectifs : $N = n_1 + n_2 + \\dots + n_p$.\n" +
            "• L'**effectif cumulé croissant (ECC)** d'une valeur $x_i$ est la somme des effectifs des valeurs inférieures ou égales à $x_i$.\n" +
            "• La **fréquence** de la valeur $x_i$ est $f_i = \\frac{n_i}{N}$ (en pourcentage : $\\frac{n_i}{N} \\times 100\\%$). La **fréquence cumulée croissante (FCC)** est $\\frac{\\text{ECC}}{N}$.",
          `${green("Moyenne arithmétique :")} La moyenne $m$ (ou $\\bar{x}$) d'une série statistique est :\n` +
            "$$m = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N}$$",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Le nombre de frères et sœurs des $20$ élèves d'une classe est donné ci-dessous :\n` +
              "• $0$ ($2$ élèves) ; $1$ ($5$ élèves) ; $2$ ($7$ élèves) ; $3$ ($4$ élèves) ; $4$ ($2$ élèves).\n" +
              "1) Dresser le tableau des effectifs, ECC, fréquences et FCC.\n" +
              "2) Calculer le nombre moyen de frères et sœurs.\n" +
              "3) Quel est le pourcentage d'élèves ayant au moins $2$ frères et sœurs ?",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu (sur l'activité) :")} Pour la série des $25$ notes :\n` +
              "• $m = \\frac{3\\times 8 + 6\\times 10 + 8\\times 12 + 5\\times 14 + 3\\times 16}{25} = \\frac{24 + 60 + 96 + 70 + 48}{25} = \\frac{298}{25} = 11{,}92$.\n" +
              "• Pourcentage des notes $\\ge 10$ : il y a $6 + 8 + 5 + 3 = 22$ élèves, soit $\\frac{22}{25} \\times 100 = 88\\%$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire découvrir le mode et la médiane sur de petites listes ordonnées (effectif impair puis pair).\n" +
            "- Relier la recherche de la médiane dans un grand tableau à la ligne des ECC (ou FCC $\\ge 50\\%$).",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Paramètres de position : mode et médiane (série discrète) :")}\n${green("- Définition du mode :")}\n${green("- Définition et détermination de la médiane ($N$ pair et $N$ impair) :")}`,
          evalEnseignant:
            "- Proposer une série avec $N$ impair et une série avec $N$ pair sous forme de tableau avec ECC.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un professeur relève les notes ordonnées d'un groupe de $11$ élèves :\n` +
            "$7 \\;;\\; 9 \\;;\\; 10 \\;;\\; 10 \\;;\\; 11 \\;;\\; 12 \\;;\\; 13 \\;;\\; 14 \\;;\\; 14 \\;;\\; 14 \\;;\\; 18$.\n" +
            "1) Quelle est la note qui revient le plus souvent ?\n" +
            "2) Quelle note partage cette série ordonnée en deux groupes de même effectif ($5$ notes avant, $5$ notes après) ?\n" +
            "3) Un $12^{\\text{e}}$ élève rejoint le groupe avec la note $16$. Comment déterminer la valeur médiane maintenant ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Mode et médiane d'une série discrète :")}`,
          `${green("Définition 1 (Mode) :")} Le **mode** d'une série statistique est toute valeur du caractère qui a le **plus grand effectif**. *(Une série peut avoir plusieurs modes.)*`,
          `${green("Définition 2 (Médiane $M$) :")} Dans une série ordonnée par valeurs croissantes d'effectif total $N$, la **médiane** est une valeur qui partage la série en deux groupes de même effectif (au moins $50\\%$ des valeurs sont $\\le M$ et au moins $50\\%$ sont $\\ge M$).\n` +
            "• Si $N$ est **impair**, la médiane est la valeur de rang $\\frac{N + 1}{2}$ (première valeur dont l'ECC $\\ge \\frac{N+1}{2}$).\n" +
            "• Si $N$ est **pair**, la médiane est la demi-somme (moyenne) des valeurs de rangs $\\frac{N}{2}$ et $\\frac{N}{2} + 1$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Le nombre d'enfants par famille dans un immeuble est donné dans le tableau suivant :\n` +
              `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Nombre d'enfants</th><th style="border:1px solid #94a3b8; padding:3px;">$0$</th><th style="border:1px solid #94a3b8; padding:3px;">$1$</th><th style="border:1px solid #94a3b8; padding:3px;">$2$</th><th style="border:1px solid #94a3b8; padding:3px;">$3$</th><th style="border:1px solid #94a3b8; padding:3px;">$4$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Effectif</td><td style="border:1px solid #94a3b8; padding:3px;">$3$</td><td style="border:1px solid #94a3b8; padding:3px;">$7$</td><td style="border:1px solid #94a3b8; padding:3px;">$9$</td><td style="border:1px solid #94a3b8; padding:3px;">$4$</td><td style="border:1px solid #94a3b8; padding:3px;">$3$</td></tr></tbody></table>` +
              "1) Compléter par la ligne des ECC. 2) Déterminer le mode, la moyenne et la médiane de cette série.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples résolus :")}\n` +
              "• **Cas $N$ impair ($N = 25$, série des notes de la séance 1) :** $\\frac{N+1}{2} = 13$. Les ECC sont $3 ; 9 ; 17 ; 22 ; 25$. Le $13^{\\text{e}}$ rang se trouve dans l'ECC $17$, donc la médiane est $M = 12$.\n" +
              "• **Cas $N$ pair ($N = 12$) :** pour $7; 9; 10; 10; 11; 12; 13; 14; 14; 14; 16; 18$, les rangs $\\frac{12}{2} = 6$ et $7$ valent $12$ et $13$. Donc $M = \\frac{12 + 13}{2} = 12{,}5$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Traiter le cas des séries regroupées en classes (centre de classe, moyenne, classe modale, classe médiane et histogramme).\n" +
            "- Introduire l'étendue et l'approche intuitive de la dispersion en comparant deux séries de même moyenne.",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Séries regroupées en classes :")}\n${green("- Centre de classe, moyenne, classe modale et classe médiane :")}\n${red("IV. Approche intuitive de la dispersion (étendue) :")}`,
          evalEnseignant:
            "- Proposer une série en classes et une comparaison de dispersion entre deux élèves.",
        }),
        tissageEvaluation: [
          `${red("Activité 1 (Classes) :")} Les salaires mensuels (en DH) de $40$ employés d'une entreprise sont regroupés ci-dessous :\n` +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Classe $[a; b[$</th><th style="border:1px solid #94a3b8; padding:3px;">$[3000; 4000[$</th><th style="border:1px solid #94a3b8; padding:3px;">$[4000; 5000[$</th><th style="border:1px solid #94a3b8; padding:3px;">$[5000; 6000[$</th><th style="border:1px solid #94a3b8; padding:3px;">$[6000; 7000[$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Effectif $n_i$</td><td style="border:1px solid #94a3b8; padding:3px;">$10$</td><td style="border:1px solid #94a3b8; padding:3px;">$14$</td><td style="border:1px solid #94a3b8; padding:3px;">$10$</td><td style="border:1px solid #94a3b8; padding:3px;">$6$</td></tr></tbody></table>` +
            "1) Calculer le centre de chaque classe, puis estimer le salaire moyen.\n" +
            "2) Quelle est la classe modale ? Quelle est la classe médiane ?",
          `${red("Activité 2 (Dispersion) :")} Deux élèves ont obtenu la même moyenne $12$ sur $5$ devoirs :\n` +
            "• Salma : $11 ; 12 ; 12 ; 12 ; 13$ $\\quad$ • Karim : $4 ; 8 ; 12 ; 17 ; 19$.\n" +
            "Calculer pour chacun l'écart entre la plus grande et la plus petite note. Qui a les notes les plus régulières ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Série statistique regroupée en classes :")}`,
          "• Le **centre de la classe** $[a ; b[$ est $c_i = \\frac{a + b}{2}$. On calcule la moyenne en remplaçant chaque classe par son centre : $m = \\frac{\\sum n_i c_i}{N}$.\n" +
            "• La **classe modale** est la classe qui a le plus grand effectif (lorsque les classes ont la même amplitude).\n" +
            "• La **classe médiane** est la première classe dont l'ECC est supérieur ou égal à $\\frac{N}{2}$ (ou FCC $\\ge 50\\%$).",
          ggbBlock({
            type: "chart",
            chartType: "histogram",
            title: "Histogramme des salaires (en DH)",
            caption: "Histogramme des effectifs par classe de salaires",
            labels: ["[3000;4000[", "[4000;5000[", "[5000;6000[", "[6000;7000["],
            values: [10, 14, 10, 6],
            color: "#16a34a",
          }),
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Un radar enregistre la vitesse (en $\\text{km/h}$) de $50$ voitures :\n` +
              "$[60; 70[$ ($8$), $[70; 80[$ ($15$), $[80; 90[$ ($17$), $[90; 100[$ ($10$).\n" +
              "1) Calculer la vitesse moyenne. 2) Déterminer la classe modale et la classe médiane.",
          ].join("<br><br>"),
          cours: [
            `${red("IV. Approche intuitive de la dispersion :")}`,
            `${green("Définition (Étendue) :")} L'**étendue** d'une série statistique est la différence entre sa plus grande valeur et sa plus petite valeur :\n` +
              "$$e = x_{\\max} - x_{\\min}$$",
            `${green("Propriété :")} Entre deux séries statistiques de même moyenne, celle dont les valeurs sont les plus regroupées autour de la moyenne (plus faible étendue) est dite **moins dispersée** (ou plus régulière / homogène).\n` +
              "*Dans l'activité 2 :* $e_{\\text{Salma}} = 13 - 11 = 2$ et $e_{\\text{Karim}} = 19 - 4 = 15$. Salma est nettement moins dispersée (plus régulière) que Karim.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 17 : « Statistique »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 17 : « Statistique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 17 : « Statistique »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 17 : « Statistique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 17 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit la série de notes : $6 ; 8 ; 10 ; 10 ; 12 ; 13 ; 15 ; 15 ; 15 ; 17$. Calculer la moyenne, l'étendue, le mode et la médiane.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** On relève les durées d'appels (en min) d'un standard sur $60$ appels :\n" +
            "  $[0; 4[$ ($12$), $[4; 8[$ ($20$), $[8; 12[$ ($18$), $[12; 16[$ ($10$).\n" +
            "  $1)$ Dresser le tableau avec centres de classes, ECC et fréquences en $\\%$.\n" +
            "  $2)$ Calculer la durée moyenne d'un appel et déterminer la classe modale et la classe médiane.",
          `${red("3. Problème de synthèse (Type Examen Régional) :")}\n` +
            "• **Exercice 3 :** Le tableau ci-dessous donne les notes d'une classe de $30$ élèves à un devoir :\n" +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">Note</th><th style="border:1px solid #94a3b8; padding:3px;">$7$</th><th style="border:1px solid #94a3b8; padding:3px;">$9$</th><th style="border:1px solid #94a3b8; padding:3px;">$11$</th><th style="border:1px solid #94a3b8; padding:3px;">$13$</th><th style="border:1px solid #94a3b8; padding:3px;">$16$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">Effectif</td><td style="border:1px solid #94a3b8; padding:3px;">$4$</td><td style="border:1px solid #94a3b8; padding:3px;">$x$</td><td style="border:1px solid #94a3b8; padding:3px;">$9$</td><td style="border:1px solid #94a3b8; padding:3px;">$7$</td><td style="border:1px solid #94a3b8; padding:3px;">$4$</td></tr></tbody></table>` +
            "  $1)$ Déterminer l'effectif manquant $x$.\n" +
            "  $2)$ Calculer la note moyenne, le mode, la médiane et l'étendue.\n" +
            "  $3)$ Quel est le pourcentage d'élèves ayant obtenu une note supérieure ou égale à $11$ ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
