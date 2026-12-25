import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S1B: FicheSeedRecord[] = [
  // =========================================================================
  // 1SM-S1-04 : Les suites numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les premiers termes d'une suite définie explicitement ou par récurrence.\n- Démontrer par récurrence qu'une suite est majorée, minorée ou bornée.\n- Étudier la monotonie d'une suite (par le signe de $u_{n+1} - u_n$, le quotient $\\frac{u_{n+1}}{u_n}$ ou par récurrence).\n- Maîtriser les suites arithmétiques et géométriques (terme général, somme de termes consécutifs) et utiliser une suite auxiliaire $v_n$ pour étudier une suite arithmético-géométrique ou homographique.",
    programContents:
      "- Génération d'une suite (formule explicite, relation de récurrence).\n- Suites majorées, minorées, bornées ; monotonie d'une suite.\n- Suites arithmétiques et suites géométriques (terme général et somme).\n- Étude de suites récurrentes à l'aide d'une suite auxiliaire ($u_{n+1} = au_n + b$, $u_{n+1} = \\frac{au_n+b}{cu_n+d}$).",
    pedagogicalGuidelines:
      "STRICTEMENT HORS PROGRAMME en 1ère Bac : la notion de limite et de convergence d'une suite ($\\lim u_n$) n'est introduite qu'en 2ème Bac ! Insister sur la démonstration par récurrence des majorations/minorations et sur le passage par la suite auxiliaire $v_n$ pour exprimer $u_n$ en fonction de $n$.",
    prerequisites:
      "- Raisonnement par récurrence (Notions de logique) et fonctions (1BAC SM).",
    extensions:
      "- Limites de suites numériques, théorèmes de convergence et suites adjacentes (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer $u_0, u_1, u_2, u_3$ pour $u_n = \\frac{n}{n+1}$ puis pour $v_0=2,\\; v_{n+1}=3v_n - 1$",
          tissageEnseignant:
            "- Distinguer mode de génération explicite $u_n = f(n)$ et récurrent $u_{n+1} = f(u_n)$\n- Définir suite majorée, minorée, bornée et entraîner à la démonstration par récurrence\n- Présenter les 3 méthodes d'étude de la monotonie d'une suite",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités, bornage et monotonie d'une suite :")}\n${green("- Modes de génération :")}\n${green("- Majoration, minoration par récurrence et monotonie :")}`,
          evalEnseignant:
            "- Faire démontrer par récurrence qu'une suite est bornée puis étudier sa monotonie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On définit la suite $(u_n)$ par $u_0 = 1$ et $\\forall n \\in \\mathbb{N},\\; u_{n+1} = \\frac{1}{2}u_n + 2$.` +
            ggbBlock({
              type: "plot",
              title: "Suite récurrente u_{n+1} = 0.5 u_n + 2",
              caption: "Bornage $1 \\le u_n < 4$ et croissance monotone vers le point fixe $\\ell = 4$",
              xMin: 0,
              xMax: 5,
              yMin: 0,
              yMax: 5,
              grid: true,
              functions: [
                { expr: "0.5*x + 2", label: "f(x)", color: "#2563eb", domain: [0, 5] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 1, y: 2.5, label: "u0->u1", color: "#d97706" },
                { x: 4, y: 4, label: "Point fixe (4;4)", color: "#059669" },
              ],
            }) +
            "1) Calculer $u_1, u_2, u_3$. Quelle conjecture peut-on formuler quant au sens de variation et à un majorant de $(u_n)$ ?\n" +
            "2) Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 1 \\le u_n < 4$, puis étudier le signe de $u_{n+1} - u_n$.",
          `${red("Application 1 :")} Étudier la monotonie des suites :\n` +
            "1) $a_n = \\frac{2n - 1}{n + 3}$ ; 2) $b_n = \\frac{3^n}{n + 1}$ ($n \\ge 1$) ; 3) $c_0 = 0,\\; c_{n+1} = \\sqrt{c_n + 6}$ *(montrer d'abord $0 \\le c_n < 3$)*. ",
        ].join("<br><br>"),
        cours: [
          `${red("I. Généralités, bornage et monotonie :")}`,
          `${green("Définitions :")} Une **suite numérique** $u : I \\to \\mathbb{R}$ ($I = \\mathbb{N}$ ou $\\{n \\in \\mathbb{N} \\mid n \\ge n_0\\}$) est notée $(u_n)_{n \\in I}$.\n` +
            "• **Formule explicite :** $u_n = f(n)$ (ex : $u_n = n^2 - 1$).\n" +
            "• **Suite récurrente :** définie par $u_0$ et $u_{n+1} = f(u_n)$.\n" +
            "• **Suite bornée :** $(u_n)$ est **majorée** par $M$ si $\\forall n, u_n \\le M$ ; **minorée** par $m$ si $\\forall n, u_n \\ge m$ ; **bornée** si $\\exists K \\ge 0,\\; \\forall n,\\; |u_n| \\le K$.",
          `${green("Critères de monotonie :")}\n` +
            "1) **Signe de $u_{n+1} - u_n$ :** $(u_n)$ croissante $\\iff \\forall n, u_{n+1} - u_n \\ge 0$ ; décroissante $\\iff u_{n+1} - u_n \\le 0$.\n" +
            "2) **Quotient (si $\\forall n, u_n > 0$) :** $(u_n)$ croissante $\\iff \\frac{u_{n+1}}{u_n} \\ge 1$ ; décroissante $\\iff \\frac{u_{n+1}}{u_n} \\le 1$.\n" +
            "3) **Par récurrence (si $u_{n+1} = f(u_n)$ avec $f$ croissante) :** On compare $u_1$ et $u_0$, puis on prouve par récurrence l'inégalité entre $u_{n+1}$ et $u_n$.",
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 2 :")} Soit $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = \\frac{4u_n - 1}{u_n + 2}$.\n` +
                "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n > 1$.\n" +
                "2) Calculer $u_{n+1} - u_n$ et en déduire la monotonie de $(u_n)$.",
            ].join("<br><br>"),
            cours: [
              `${green("Démonstration rédigée (Activité : bornage de $u_n$) :")}\n` +
                "• *Initialisation ($n=0$) :* $1 \\le u_0 = 1 < 4$, vrai.\n" +
                "• *Hérédité :* Soit $n \\in \\mathbb{N}$. Supposons $1 \\le u_n < 4$. Alors $\\frac{1}{2} \\le \\frac{1}{2}u_n < 2$, donc $2{,}5 \\le \\frac{1}{2}u_n + 2 < 4$, d'où $1 \\le u_{n+1} < 4$.\n" +
                "• *Conclusion :* $\\forall n \\in \\mathbb{N},\\; 1 \\le u_n < 4$. De plus, $u_{n+1} - u_n = -\\frac{1}{2}u_n + 2 = \\frac{4 - u_n}{2} > 0$, donc $(u_n)$ est **strictement croissante**.",
              `${green("Remarque :")} Pour $u_{n+1} = f(u_n)$ avec $f$ **décroissante**, la suite $(u_n)$ n'est pas monotone (ses termes oscillent autour du point fixe) !`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Simplifier $\\sum_{k=0}^n 3^k$ pour $n=2$ et $n=3$",
          tissageEnseignant:
            "- Démontrer par récurrence ou téléscopage le terme général et la somme des termes consécutifs d'une suite arithmétique puis géométrique\n- Établir la caractérisation de 3 termes consécutifs ($2b = a+c$ et $b^2 = ac$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites arithmétiques et suites géométriques :")}\n${green("- Définitions et formules du terme général :")}\n${green("- Sommes de termes consécutifs et démonstrations :")}`,
          evalEnseignant:
            "- Proposer des calculs de terme général, sommes $S_n$ et détermination de raison",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $(u_n)$ arithmétique de raison $r$. Écrire $u_1 - u_0$, $u_2 - u_1$, ..., $u_n - u_{n-1}$ et additionner membre à membre (somme télescopique).\n` +
            "2) Soit $(v_n)$ géométrique de raison $q \\neq 1$ et $S = \\sum_{k=0}^n v_k$. Calculer $S - qS$ pour retrouver $S$.",
          `${red("Application 3 :")} 1) $(u_n)$ est arithmétique avec $u_4 = 11$ et $u_{10} = 29$. Calculer $r$, $u_0$, $u_n$ et $S = u_4 + u_5 + \\dots + u_{20}$.\n` +
            "2) $(v_n)$ est géométrique à termes positifs avec $v_2 = 12$ et $v_5 = 324$. Calculer $q$, $v_n$ et $T = v_0 + v_1 + \\dots + v_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites arithmétiques et géométriques :")}`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Critère</th><th>Suite arithmétique (raison $r$)</th><th>Suite géométrique (raison $q \\neq 0$)</th></tr>' +
            "<tr><td><b>Définition</b></td><td>$u_{n+1} - u_n = r$</td><td>$v_{n+1} = q \\cdot v_n$</td></tr>" +
            "<tr><td><b>Terme général ($n \\ge p$)</b></td><td>$u_n = u_p + (n - p)r$</td><td>$v_n = v_p \\cdot q^{n - p}$</td></tr>" +
            "<tr><td><b>3 termes consécutifs</b></td><td>$a, b, c$ en P.A. $\\iff 2b = a + c$</td><td>$a, b, c$ en P.G. $\\iff b^2 = ac$</td></tr>" +
            "<tr><td><b>Somme $S = \\sum_{k=p}^n$</b></td><td>$\\frac{(n - p + 1)(u_p + u_n)}{2}$</td><td>$v_p \\cdot \\frac{1 - q^{n - p + 1}}{1 - q}$ *(si $q\\neq 1$)* ; $(n-p+1)v_p$ *(si $q=1$)*</td></tr>" +
            "</table>",
          `${green("Démonstration (Somme géométrique $q \\neq 1$) :")} $S = v_p(1 + q + \\dots + q^m)$ avec $m = n - p$.\n` +
            "En retranchant $qS = v_p(q + q^2 + \\dots + q^{m+1})$, tous les termes intermédiaires s'annulent : $(1 - q)S = v_p(1 - q^{m+1})$, d'où $S = v_p\\frac{1 - q^{n-p+1}}{1 - q}$.",
          `${green("Remarque :")} Attention au **nombre de termes** entre l'indice $p$ et l'indice $n$ : il y en a toujours **$n - p + 1$** !`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Résoudre l'équation du point fixe $x = \\frac{1}{2}x + 2$ puis $x = \\frac{4x - 1}{x + 2}$",
          tissageEnseignant:
            "- Systématiser la méthode de la suite auxiliaire $v_n$ pour exprimer $u_n$ en fonction de $n$ dans les deux grands cas classiques : $u_{n+1} = au_n + b$ et suite homographique $u_{n+1} = \\frac{au_n+b}{cu_n+d}$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Étude des suites récurrentes via une suite auxiliaire :")}\n${green("- Suite arithmético-géométrique ($v_n = u_n - \\ell$) :")}\n${green("- Suite homographique ($v_n = \\frac{u_n - \\alpha}{u_n - \\beta}$ ou $\\frac{1}{u_n - \\alpha}$) :")}`,
          evalEnseignant:
            "- Faire traiter un exemple complet arithmético-géométrique et un exemple homographique + calcul de somme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 1$ et $u_{n+1} = 2u_n - 3$.\n` +
            "1) Résoudre $\\alpha = 2\\alpha - 3$. Poser $v_n = u_n - \\alpha$.\n" +
            "2) Calculer $v_{n+1}$ en fonction de $v_n$, puis exprimer $v_n$ et $u_n$ en fonction de $n$. Calculer $\\sum_{k=0}^n u_k$.",
          `${red("Application 4 (Homographique) :")} Soit $w_0 = 5$ et $w_{n+1} = \\frac{4w_n - 1}{w_n + 2}$ *(on a montré $w_n > 1$)*. On pose $t_n = \\frac{1}{w_n - 1}$.\n` +
            "1) Montrer que $(t_n)$ est arithmétique de raison $\\frac{1}{3}$.\n" +
            "2) En déduire $t_n$ puis $w_n$ en fonction de $n$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Suites récurrentes et suite auxiliaire :")}`,
          `${green("Cas 1 : Suite arithmético-géométrique $u_{n+1} = au_n + b$ ($a \\neq 1$) :")}\n` +
            "• On détermine le point fixe $\\ell$ vérifiant $\\ell = a\\ell + b$, soit $\\ell = \\frac{b}{1 - a}$.\n" +
            "• On pose **$v_n = u_n - \\ell$** : alors $v_{n+1} = (au_n + b) - (a\\ell + b) = a(u_n - \\ell) = a v_n$.\n" +
            "• Donc $(v_n)$ est **géométrique de raison $a$**, d'où $v_n = v_0 a^n$ et **$u_n = \\ell + (u_0 - \\ell)a^n$**.",
          `${green("Cas 2 : Suite homographique $u_{n+1} = \\frac{au_n + b}{cu_n + d}$ :")}\n` +
            "• Si $f(x) = \\frac{ax+b}{cx+d}$ admet **deux points fixes distincts** $\\alpha, \\beta$, la suite $v_n = \\frac{u_n - \\alpha}{u_n - \\beta}$ est **géométrique**.\n" +
            "• Si $f$ admet **un unique point fixe** $\\alpha$, la suite $v_n = \\frac{1}{u_n - \\alpha}$ est **arithmétique**.",
          `${green("Démonstration (Application 4) :")} $t_{n+1} = \\frac{1}{w_{n+1} - 1} = \\frac{w_n + 2}{(4w_n - 1) - (w_n + 2)} = \\frac{w_n + 2}{3(w_n - 1)} = \\frac{(w_n - 1) + 3}{3(w_n - 1)} = \\frac{1}{3} + \\frac{1}{w_n - 1} = t_n + \\frac{1}{3}$. Donc $t_n = t_0 + \\frac{n}{3} = \\frac{1}{4} + \\frac{n}{3} = \\frac{4n + 3}{12}$, et $w_n = 1 + \\frac{12}{4n + 3}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Les suites numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier la monotonie de $u_n = \\frac{3n + 1}{2n + 5}$ et montrer qu'elle est bornée sur $\\mathbb{N}$.\n" +
            "• **Exercice 2 :** Soit $(u_n)$ géométrique telle que $u_3 = 24$ et $u_6 = 192$. Calculer $q$, $u_0$ et $\\sum_{k=3}^{10} u_k$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{3}u_n + 4$.\n" +
            "  1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n < 6$, puis étudier la monotonie de $(u_n)$.\n" +
            "  2) Poser $v_n = u_n - 6$. Exprimer $v_n$, $u_n$ et $S_n = \\sum_{k=0}^n u_k$ en fonction de $n$.\n" +
            "• **Exercice 4 :** Calculer $A_n = 1 + 2x + 3x^2 + \\dots + (n+1)x^n$ pour $x \\neq 1$ (en calculant $(1-x)A_n$).",
          `${red("3. Problème de synthèse (Deux suites auxiliaires) :")}\n` +
            "• **Exercice 5 :** Soit $u_0 = 2$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$.\n" +
            "  1) Montrer que $\\forall n \\in \\mathbb{N},\\; u_n > 1$ et que $(u_n)$ est décroissante.\n" +
            "  2) On pose $v_n = \\frac{u_n - 1}{u_n + 2}$. Montrer que $(v_n)$ est géométrique de raison $\\frac{2}{5}$ et en déduire $u_n$ en fonction de $n$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-05 : Le barycentre dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le barycentre dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les conditions d'existence et construire le barycentre $G$ de 2, 3 ou 4 points pondérés.\n- Connaître et utiliser les propriétés fondamentales : invariance, homogénéité, réduction vectorielle ($\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$), et associativité.\n- Calculer les coordonnées $(x_G ; y_G)$ du barycentre dans un repère.\n- Utiliser le barycentre pour démontrer l'alignement de points, le concours de droites et déterminer des ensembles de points du plan ($\\|\\sum \\alpha_i \\overrightarrow{MA_i}\\| = k$).",
    programContents:
      "- Barycentre de 2, puis 3 et 4 points pondérés.\n- Homogénéité et propriété de réduction vectorielle.\n- Associativité du barycentre (barycentre partiel).\n- Coordonnées analytiques du barycentre et lieux géométriques.",
    pedagogicalGuidelines:
      "Illustrer l'associativité sur les théorèmes de concours classiques (médianes, droites joignant des points divisant les côtés d'un triangle ou quadrilatère). Entraîner systématiquement à réduire $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$ pour reconnaître médiatrices et cercles.",
    prerequisites:
      "- Calcul vectoriel dans le plan et la droite dans le plan (TC).",
    extensions:
      "- Produit scalaire et lieux géométriques (1BAC SM).\n- Barycentre dans l'espace (introduit en géométrie analytique spatiale).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Si $I$ est le milieu de $[AB]$, que vaut $\\overrightarrow{IA} + \\overrightarrow{IB}$ ?",
          tissageEnseignant:
            "- Démontrer l'existence et l'unicité du barycentre de 2 puis de 3 ou 4 points pondérés dès que $\\sum \\alpha_i \\neq 0$\n- Établir homogénéité, position sur $(AB)$ et théorème de réduction vectorielle",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Barycentre de 2 points pondérés et propriétés :")}\n${green("- Existence, unicité et construction :")}\n${green("- Homogénéité et formule de réduction :")}`,
          evalEnseignant:
            "- Faire construire des barycentres à 2 points et exprimer un point comme barycentre des deux autres",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A$ et $B$ deux points distincts et $\\alpha, \\beta \\in \\mathbb{R}$ tels que $\\alpha + \\beta \\neq 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Construction de G = Bar{(A;2), (B;3)} : AG = (3/5)AB",
              xRange: [-0.8, 6.2],
              yRange: [-1, 2.2],
              animation: {
                slider: "beta",
                min: 0,
                max: 6,
                step: 0.25,
                defaultValue: 3,
                autoPlay: true,
                description: "Faire varier le coefficient beta de B pour déplacer G",
              },
              points: {
                A: { x: 0.4, y: 0.6, color: "#1e293b", offset: [-6, -12] },
                G: { x: 3.4, y: 0.6, color: "#dc2626", offset: [-4, 10] },
                B: { x: 5.4, y: 0.6, color: "#1e293b", offset: [4, -12] },
              },
              segments: [{ from: "A", to: "B", color: "#2563eb" }],
            }) +
            "1) À l'aide de la relation de Chasles, transformer $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0}$ pour exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$.\n" +
            "2) Que se passe-t-il si $\\alpha = \\beta$ ? Et si $\\alpha + \\beta = 0$ (avec $\\alpha \\neq 0$)?",
          `${red("Application 1 :")} 1) Construire $G = \\text{Bar}\\{(A; 3), (B; -1)\\}$ et $H = \\text{Bar}\\{(A; 2), (B; 5)\\}$.\n` +
            "2) On donne $\\overrightarrow{AM} = -\\frac{2}{3}\\overrightarrow{AB}$. Exprimer $M$ comme barycentre de $A$ et $B$, puis $A$ comme barycentre de $M$ et $B$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Barycentre de 2 points pondérés :")}`,
          `${green("Théorème et définition :")} Soient $(A;\\alpha)$ et $(B;\\beta)$ deux points pondérés. Si **$\\alpha + \\beta \\neq 0$**, il existe un **unique** point $G$ tel que :\n` +
            "$$\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0} \\qquad \\iff \\qquad \\overrightarrow{AG} = \\frac{\\beta}{\\alpha + \\beta}\\overrightarrow{AB}$$",
          `${green("Démonstration :")} $\\alpha\\overrightarrow{GA} + \\beta(\\overrightarrow{GA} + \\overrightarrow{AB}) = \\vec{0} \\iff (\\alpha + \\beta)\\overrightarrow{GA} = -\\beta\\overrightarrow{AB} \\iff \\overrightarrow{AG} = \\frac{\\beta}{\\alpha + \\beta}\\overrightarrow{AB}$. Comme $\\alpha+\\beta \\neq 0$, ce vecteur définit un unique point $G$ appartenant à $(AB)$.`,
          `${green("Propriétés :")}\n` +
            "• **Homogénéité :** Pour tout $k \\neq 0$, $\\text{Bar}\\{(A;\\alpha), (B;\\beta)\\} = \\text{Bar}\\{(A;k\\alpha), (B;k\\beta)\\}$.\n" +
            "• **Isobarycentre :** Si $\\alpha = \\beta \\neq 0$, $G$ est le **milieu** de $[AB]$.\n" +
            "• **Formule de réduction :** Pour tout point $M$ du plan, **$\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = (\\alpha + \\beta)\\overrightarrow{MG}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Exprimer $G = \\text{Bar}\\{(A;1), (B;1), (C;1)\\}$ à l'aide du milieu $I$ de $[BC]$",
          tissageEnseignant:
            "- Généraliser au barycentre de 3 ou $n$ points pondérés ($\\sum \\alpha_i \\neq 0$)\n- Démontrer l'associativité (barycentre partiel) et l'expression analytique $(x_G ; y_G)$\n- Appliquer à l'alignement, au concours de droites et aux ensembles de points",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Barycentre de 3 ou $n$ points et associativité :")}\n${red("III. Coordonnées et lieux géométriques :")}`,
          evalEnseignant:
            "- Faire prouver un concours de droites par associativité et caractériser des ensembles de points ($\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle et $G = \\text{Bar}\\{(A; 1), (B; 2), (C; 3)\\}$. On pose $I = \\text{Bar}\\{(B; 2), (C; 3)\\}$, $J = \\text{Bar}\\{(A; 1), (C; 3)\\}$ et $K = \\text{Bar}\\{(A; 1), (B; 2)\\}$.\n` +
            "1) Montrer que $G = \\text{Bar}\\{(A; 1), (I; 5)\\}$. En déduire que $G \\in (AI)$.\n" +
            "2) Que conclure pour les droites $(AI)$, $(BJ)$ et $(CK)$ ?",
          `${red("Application 2 :")} Dans un triangle $ABC$, $I$ est le milieu de $[AB]$, $J$ vérifie $\\overrightarrow{AJ} = \\frac{1}{3}\\overrightarrow{AC}$ et $K$ vérifie $\\overrightarrow{KB} + 2\\overrightarrow{KC} = \\vec{0}$.\n` +
            "À l'aide du barycentre $G = \\text{Bar}\\{(A;2), (B;2), (C;1)\\}$ (ou choix adapté), montrer que $I, J, K$ sont alignés ou les droites concourantes.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Barycentre de $n$ points et associativité :")}`,
          `${green("Définition et réduction ($n$ points) :")} Si $\\sum_{i=1}^n \\alpha_i \\neq 0$, il existe un unique $G = \\text{Bar}\\{(A_i; \\alpha_i)\\}_{1\\le i\\le n}$ tel que $\\sum_{i=1}^n \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$, et pour tout point $M$ :\n` +
            "$$\\sum_{i=1}^n \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum_{i=1}^n \\alpha_i\\right)\\overrightarrow{MG} \\qquad ; \\qquad \\overrightarrow{OG} = \\frac{\\sum_{i=1}^n \\alpha_i \\overrightarrow{OA_i}}{\\sum_{i=1}^n \\alpha_i}$$",
          `${green("Théorème (Associativité) :")} Si $G = \\text{Bar}\\{(A;\\alpha), (B;\\beta), (C;\\gamma)\\}$ avec $\\alpha+\\beta+\\gamma\\neq 0$ et si $\\beta+\\gamma\\neq 0$, en notant $H = \\text{Bar}\\{(B;\\beta), (C;\\gamma)\\}$, on a :\n` +
            "$$G = \\text{Bar}\\{(A;\\alpha), (H; \\beta+\\gamma)\\}$$",
          `${green("Démonstration :")} $\\forall M,\\; \\beta\\overrightarrow{MB} + \\gamma\\overrightarrow{MC} = (\\beta+\\gamma)\\overrightarrow{MH}$. En posant $M = G$, $\\alpha\\overrightarrow{GA} + (\\beta+\\gamma)\\overrightarrow{GH} = \\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} + \\gamma\\overrightarrow{GC} = \\vec{0}$.`,
          `${green("Remarque (Centre de gravité) :")} L'isobarycentre de $A, B, C$ est le **centre de gravité** de $ABC$ ($\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA'}$ où $A'$ milieu de $[BC]$).`,
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
              `${red("Application 3 (Coordonnées) :")} Soient $A(-1; 3)$, $B(4; 1)$ et $C(2; -4)$. Déterminer les coordonnées de $G = \\text{Bar}\\{(A; 2), (B; 1), (C; 3)\\}$.`,
              `${red("Application 4 (Ensembles de points) :")} Soient $ABC$ un triangle et $I$ le milieu de $[BC]$. Déterminer l'ensemble des points $M$ du plan vérifiant :\n` +
                "1) $\\|2\\overrightarrow{MA} + \\overrightarrow{MB} - \\overrightarrow{MC}\\| = \\|\\overrightarrow{MB} + \\overrightarrow{MC}\\|$ ;\n" +
                "2) $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = 12$ ;\n" +
                "3) $3\\overrightarrow{MA} - \\overrightarrow{MB} - 2\\overrightarrow{MC}$ et $\\overrightarrow{AB}$ colinéaires *(attention : somme nulle !)*.",
            ].join("<br><br>"),
        cours: [
              `${red("III. Coordonnées analytiques et ensembles de points :")}`,
              `${green("Propriété (Coordonnées dans $(O;\\vec{i};\\vec{j})$) :")} Si $G = \\text{Bar}\\{(A_i; \\alpha_i)\\}$ alors :\n` +
                "$$x_G = \\frac{\\sum \\alpha_i x_{A_i}}{\\sum \\alpha_i} \\qquad \\text{et} \\qquad y_G = \\frac{\\sum \\alpha_i y_{A_i}}{\\sum \\alpha_i}$$",
              `${green("Méthode (Ensembles de points) :")} Pour étudier $\\vec{u}(M) = \\sum \\alpha_i \\overrightarrow{MA_i}$ :\n` +
                "• **Si $\\sum \\alpha_i = S \\neq 0$ :** $\\vec{u}(M) = S\\overrightarrow{MG}$ où $G = \\text{Bar}\\{(A_i;\\alpha_i)\\}$. Ainsi :\n" +
                "  — $\\|S\\overrightarrow{MG}\\| = r \\iff MG = \\frac{r}{|S|}$ : **cercle** de centre $G$ et de rayon $\\frac{r}{|S|}$ (si $r > 0$).\n" +
                "  — $\\|S\\overrightarrow{MG}\\| = \\|S'\\overrightarrow{MG'}\\|$ (avec $|S|=|S'|$) : **médiatrice** de $[GG']$.\n" +
                "• **Si $\\sum \\alpha_i = 0$ :** D'après Chasles, $\\vec{u}(M) = \\sum \\alpha_i (\\overrightarrow{MA_1} + \\overrightarrow{A_1A_i}) = \\sum \\alpha_i \\overrightarrow{A_1A_i}$ est un **vecteur constant indépendant de $M$** !",
            ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 5 : « Le barycentre dans le plan »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Le barycentre dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Le barycentre dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABCD$ un parallélogramme. Montrer que $D = \\text{Bar}\\{(A;1), (B;-1), (C;1)\\}$.\n" +
            "• **Exercice 2 :** Calculer les coordonnées de $G = \\text{Bar}\\{(A;3), (B;-1), (C;2)\\}$ avec $A(1;2), B(-3;4), C(5;0)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Dans un triangle $ABC$, on définit $P, Q, R$ par $\\overrightarrow{AP}=\\frac{1}{3}\\overrightarrow{AB}$, $\\overrightarrow{BQ}=\\frac{1}{3}\\overrightarrow{BC}$ et $\\overrightarrow{CR}=\\frac{1}{3}\\overrightarrow{CA}$.\n" +
            "  1) Exprimer $P, Q, R$ comme barycentres des sommets.\n" +
            "  2) Montrer que les triangles $ABC$ et $PQR$ ont le même centre de gravité $G$.\n" +
            "• **Exercice 4 :** Déterminer les ensembles $(E_1) = \\{M \\mid \\|\\overrightarrow{MA}+2\\overrightarrow{MB}+\\overrightarrow{MC}\\| = \\|2\\overrightarrow{MA}+2\\overrightarrow{MB}\\|\\}$ et $(E_2) = \\{M \\mid \\|2\\overrightarrow{MA}-\\overrightarrow{MB}-\\overrightarrow{MC}\\| = AM\\}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $ABC$ un triangle et $m \\in \\mathbb{R}$. On considère $G_m = \\text{Bar}\\{(A; m^2+1), (B; m), (C; -m)\\}$.\n" +
            "  1) Justifier l'existence de $G_m$ pour tout $m \\in \\mathbb{R}$.\n" +
            "  2) Exprimer $\\overrightarrow{AG_m}$ en fonction de $\\overrightarrow{BC}$, et déterminer le lieu géométrique de $G_m$ lorsque $m$ décrit $\\mathbb{R}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-06 : Produit scalaire dans le plan (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Produit scalaire dans le plan",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique $\\vec{u} \\cdot \\vec{v} = xx' + yy'$, la norme $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$, le déterminant $\\det(\\vec{u},\\vec{v})$ et mesurer un angle via $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Déterminer un vecteur normal à une droite, une équation de droite connaissant un point et un vecteur normal, et la distance d'un point à une droite $d(A, (D)) = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.\n- Déterminer l'équation cartésienne et paramétrique d'un cercle, reconnaître un cercle à partir de $x^2+y^2+ax+by+c=0$, et déterminer l'équation de sa tangente en un point.\n- Étudier la position relative d'un cercle et d'une droite (et d'un point par rapport à un disque).",
    programContents:
      "- Expression analytique du produit scalaire dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Droite dans le plan : vecteur normal $\\vec{n}(a; b)$, orthogonalité et distance point–droite.\n- Étude analytique du cercle : équation cartésienne, représentation paramétrique, tangente, disque ($\\le R^2$) et intersection droite–cercle.",
    pedagogicalGuidelines:
      "Relier le produit scalaire géométrique (TC) aux coordonnées analytiques dans un repère orthonormé direct. Mettre en évidence l'efficacité du critère $d(\\Omega, (D)) < R / = R / > R$ pour étudier l'intersection droite–cercle. Les coniques (ellipse, parabole, hyperbole générales) sont hors programme.",
    prerequisites:
      "- Produit scalaire géométrique et droite dans le plan (TC).\n- Équations du 2nd degré et discriminant $\\Delta$.",
    extensions:
      "- Calcul trigonométrique (démonstration de $\\cos(a-b)$) (1BAC SM S2).\n- Produit scalaire et sphère dans l'espace (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Dans une base orthonormée $(\\vec{i}, \\vec{j})$, calculer $\\vec{i}\\cdot\\vec{i}$, $\\vec{j}\\cdot\\vec{j}$ et $\\vec{i}\\cdot\\vec{j}$",
          tissageEnseignant:
            "- Démontrer $\\vec{u}\\cdot\\vec{v} = xx'+yy'$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v}) = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$\n- Définir vecteur normal $\\vec{n}(a; b)$ à une droite $ax+by+c=0$\n- Démontrer la formule de la distance d'un point $A$ à une droite $(D)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Étude analytique du produit scalaire et angles :")}\n${red("II. La droite dans le plan (vecteur normal et distance) :")}`,
          evalEnseignant:
            "- Faire calculer des angles de triangles, équations de hauteurs/médiatrices et distances point–droite",
        }),
        tissageEvaluation: [`${red("Activité :")} Dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, soient $\\vec{u} = x\\vec{i} + y\\vec{j}$ et $\\vec{v} = x'\\vec{i} + y'\\vec{j}$.\n` +
            "1) Par bilinéarité, développer $(x\\vec{i} + y\\vec{j})\\cdot(x'\\vec{i} + y'\\vec{j})$.\n" +
            "2) En posant $\\theta_1 = (\\vec{i}, \\vec{u})$ et $\\theta_2 = (\\vec{i}, \\vec{v})$, vérifier que $\\sin(\\vec{u},\\vec{v}) = \\frac{xy' - x'y}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$."].join("<br><br>"),
        cours: [`${red("I. Produit scalaire analytique, angles et aire :")}`,
          `${green("Propriété 1 :")} Dans un R.O.N.D $(O;\\vec{i};\\vec{j})$, pour $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ non nuls :\n` +
            "• $\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$ ; $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$.\n" +
            "• $\\cos(\\vec{u}, \\vec{v}) = \\frac{xx' + yy'}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ et **$\\sin(\\vec{u}, \\vec{v}) = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|} = \\frac{xy' - x'y}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$**.\n" +
            "• **Aire d'un triangle $ABC$ :** $\\mathcal{A}_{ABC} = \\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})|$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 1 :")} Soient $A(1; 2)$, $B(4; 3)$ et $C(2; 5)$.\n` +
            "1) Calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$, $\\cos\\widehat{BAC}$, $\\sin\\widehat{BAC}$ et l'aire du triangle $ABC$.\n" +
            "2) Déterminer l'équation de la hauteur issue de $C$ et calculer $d(C, (AB))$."].join("<br><br>"),
        cours: [`${red("II. Droite dans le plan (Vecteur normal et distance) :")}`,
          `${green("Définition et propriété :")} Un **vecteur normal** à $(D)$ est un vecteur non nul orthogonal à tout vecteur directeur de $(D)$.\n` +
            "• Si $(D) : ax + by + c = 0$, alors **$\\vec{n}(a; b)$** est normal à $(D)$ et $\\vec{u}(-b; a)$ est directeur.\n" +
            "• **Distance point–droite :** Pour $A(x_A; y_A)$ et $(D) : ax+by+c=0$ :\n" +
            "$$d(A, (D)) = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$$",
          `${green("Démonstration (Distance $d(A,(D))$) :")} Soit $H(x_H; y_H)$ le projeté orthogonal de $A$ sur $(D)$. Alors $\\overrightarrow{HA}$ et $\\vec{n}(a;b)$ sont colinéaires, d'où $|\\overrightarrow{HA}\\cdot\\vec{n}| = HA\\cdot\\|\\vec{n}\\|$. Or $\\overrightarrow{HA}\\cdot\\vec{n} = a(x_A - x_H) + b(y_A - y_H) = ax_A + by_A - (ax_H + by_H) = ax_A + by_A + c$ (car $H \\in (D)$), d'où $HA = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.`].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Mettre $x^2 - 4x + y^2 + 6y - 3 = 0$ sous forme canonique",
          tissageEnseignant:
            "- Établir les 3 caractérisations d'un cercle (centre–rayon, diamètre $[AB]$, forme canonique de $x^2+y^2+ax+by+c=0$) et sa représentation paramétrique\n- Étudier le disque et l'intersection droite–cercle par comparaison $d(\\Omega, (D))$ vs $R$\n- Déterminer l'équation d'une tangente en un point $A \\in (\\mathcal{C})$ ou passant par un point extérieur",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Étude analytique du cercle et positions relatives :")}\n${green("- Équations cartésienne, diamétrale et paramétrique :")}\n${green("- Positions relatives droite–cercle et tangente :")}`,
          evalEnseignant:
            "- Faire reconnaître un cercle, paramétrer, trouver l'intersection droite–cercle et l'équation de tangente",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(\\mathcal{C})$ le cercle de centre $\\Omega(a; b)$ et de rayon $R > 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle (C) de centre Omega(2,1) et droite tangente (T) en A : d(Omega, T) = R",
              xRange: [-1.5, 6],
              yRange: [-2, 4.5],
              axes: true,
              grid: true,
              points: {
                Omega: { x: 2, y: 1, color: "#2563eb", offset: [-14, -10] },
                A: { x: 3.6, y: 2.2, color: "#dc2626", offset: [6, 6] },
              },
              circles: [{ center: "Omega", radius: 2, color: "#2563eb" }],
              lines: [{ through: ["A", [4.8, 0.6]], color: "#dc2626" }],
              segments: [{ from: "Omega", to: "A", dashed: true, color: "#15803d" }],
            }) +
            "1) Écrire la relation $M(x; y) \\in (\\mathcal{C}) \\iff \\Omega M^2 = R^2$.\n" +
            "2) En posant $x = a + R\\cos\\theta$ et $y = b + R\\sin\\theta$ ($\\theta \\in \\mathbb{R}$), vérifier que $M \\in (\\mathcal{C})$.\n" +
            "3) À quelle condition sur $\\overrightarrow{AM}$ et $\\overrightarrow{\\Omega A}$ la droite $(D)$ passant par $A \\in (\\mathcal{C})$ est-elle tangente à $(\\mathcal{C})$ ?",
          `${red("Application 2 :")} Soit $(E) : x^2 + y^2 - 4x + 2y - 20 = 0$.\n` +
            "1) Montrer que $(E)$ est un cercle $(\\mathcal{C})$ dont on précisera le centre $\\Omega$ et le rayon $R$, puis donner sa représentation paramétrique.\n" +
            "2) Étudier la position relative de $(\\mathcal{C})$ et $(D) : 3x + 4y + 23 = 0$. Déterminer leurs points communs éventuels.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Étude analytique du cercle :")}`,
          `${green("1) Équations du cercle $(\\mathcal{C}(\\Omega(a;b); R))$ :")}\n` +
            "• **Équation cartésienne :** $(x - a)^2 + (y - b)^2 = R^2$.\n" +
            "• **Cercle de diamètre $[AB]$ :** $M \\in (\\mathcal{C}) \\iff \\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0 \\iff (x-x_A)(x-x_B) + (y-y_A)(y-y_B) = 0$.\n" +
            "• **Représentation paramétrique :** $\\begin{cases} x = a + R\\cos\\theta \\\\ y = b + R\\sin\\theta \\end{cases} \\;(\\theta \\in \\mathbb{R})$.",
          `${green("2) Reconnaissance de $x^2 + y^2 + ax + by + c = 0$ :")}\n` +
            "On écrit $\\left(x + \\frac{a}{2}\\right)^2 + \\left(y + \\frac{b}{2}\\right)^2 = \\frac{a^2 + b^2 - 4c}{4}$ (posons $\\Delta = a^2 + b^2 - 4c$) :\n" +
            "• Si $\\Delta > 0$ : **cercle** de centre $\\Omega(-\\frac{a}{2}; -\\frac{b}{2})$ et rayon $R = \\frac{\\sqrt{\\Delta}}{2}$.\n" +
            "• Si $\\Delta = 0$ : singleton $\\{\\Omega\\}$. • Si $\\Delta < 0$ : ensemble vide $\\emptyset$.",
          `${green("3) Disque fermé / ouvert :")} $M$ est à l'**intérieur** de $(\\mathcal{C})$ ssi $(x-a)^2+(y-b)^2 < R^2$ ; à l'**extérieur** ssi $> R^2$.`,
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 3 :")} Sur le cercle $(\\mathcal{C}) : (x-2)^2 + (y+1)^2 = 25$ :\n` +
                "1) Vérifier que $A(5; 3) \\in (\\mathcal{C})$ et donner une équation de la tangente $(T)$ en $A$.\n" +
                "2) Déterminer les équations des deux tangentes à $(\\mathcal{C})$ issues de $P(9; 0)$ (ou parallèles à $3x - 4y = 0$).",
            ].join("<br><br>"),
            cours: [
              `${green("4) Positions relatives droite $(D)$ – cercle $(\\mathcal{C}(\\Omega; R))$ :")}\n` +
                "On calcule la distance $d = d(\\Omega, (D))$ :\n" +
                "• **Si $d > R$ :** $(D) \\cap (\\mathcal{C}) = \\emptyset$ (droite extérieure).\n" +
                "• **Si $d = R$ :** $(D)$ est **tangente** à $(\\mathcal{C})$ en un unique point $H$ (projeté orthogonal de $\\Omega$ sur $(D)$).\n" +
                "• **Si $d < R$ :** $(D)$ coupe $(\\mathcal{C})$ en **deux points distincts** $E, F$ avec $EF = 2\\sqrt{R^2 - d^2}$.",
              `${green("5) Équation de la tangente en $A(x_A; y_A) \\in (\\mathcal{C})$ :")} $(T)$ passe par $A$ et a pour vecteur normal $\\overrightarrow{\\Omega A}$ :\n` +
                "$$M(x;y) \\in (T) \\iff \\overrightarrow{AM} \\cdot \\overrightarrow{\\Omega A} = 0$$",
              `${green("Remarque :")} Pour trouver les deux tangentes issues d'un point extérieur $P$, on écrit $(D) : y - y_P = m(x - x_P)$ (plus le cas vertical éventuel $x = x_P$) et on résout l'équation $d(\\Omega, (D)) = R$ d'inconnue $m$.`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 6 : « Produit scalaire dans le plan »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Produit scalaire dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Produit scalaire dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soient $(D) : 2x - 3y + 5 = 0$ et $A(4; -1)$. Calculer $d(A, (D))$ et déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $(D)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(\\mathcal{C}_m) : x^2 + y^2 - 2mx + 4y + 2m^2 - 4 = 0$.\n" +
            "  1) Pour quelles valeurs de $m \\in \\mathbb{R}$, $(\\mathcal{C}_m)$ est-il un cercle ? Préciser son centre $\\Omega_m$ et son rayon $R_m$.\n" +
            "  2) Quel est l'ensemble des centres $\\Omega_m$ ?\n" +
            "• **Exercice 3 :** Déterminer l'équation du cercle passant par $A(1; 0)$, $B(3; 2)$ et $C(-1; 4)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** On considère $(\\mathcal{C}) : x^2 + y^2 - 2x - 4y - 20 = 0$ et $(D_m) : 3x - 4y + m = 0$.\n" +
            "  1) Préciser le centre $\\Omega$ et le rayon $R$ de $(\\mathcal{C})$.\n" +
            "  2) Discuter selon $m \\in \\mathbb{R}$ le nombre de points d'intersection de $(\\mathcal{C})$ et $(D_m)$.\n" +
            "  3) Déterminer les tangentes à $(\\mathcal{C})$ parallèles à $(D_0)$, ainsi que leurs points de contact.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
