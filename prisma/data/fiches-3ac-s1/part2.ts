import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  makeExercicesSession,
  makePlanif,
} from "./part1";

const ggbBlock = (spec: Record<string, any>) =>
  `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n`;

const red = (txt: string) => `<span class="fiche-red">${txt}</span>`;
const green = (txt: string) => `<span class="fiche-green">${txt}</span>`;
const blue = (txt: string) => `<span class="fiche-blue">${txt}</span>`;

export const FICHES_3AC_S1_PART2: FicheSeedRecord[] = [
  // =========================================================================
  // 6. Théorème de Pythagore (Pages 31–34)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Théorème de Pythagore",
    duration: "8h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Connaître et utiliser le théorème direct de Pythagore.\n- Connaître et utiliser le théorème réciproque de Pythagore.\n- Savoir utiliser le théorème direct et réciproque de Pythagore pour résoudre des problèmes.",
    programContents:
      "- Théorème direct de Pythagore.\n- Théorème réciproque de Pythagore.",
    pedagogicalGuidelines:
      "Associer le théorème de Pythagore aux calculs sur les racines carrées pour exprimer les longueurs exactes, et exploiter la réciproque pour établir la perpendicularité.",
    prerequisites:
      "- Les puissances.\n- Proportionnalité.\n- Théorème direct de Pythagore.\n- Le triangle rectangle et le cercle.\n- Les équations.",
    extensions:
      "- Trigonométrie.\n- Géométrie dans l'espace.\n- Perpendicularité et calcul du volume.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Le Théorème de Pythagore :")}\n${green("- Théorème :")}\n${green("- Exemple :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "$ABC$ est un triangle rectangle en $A$. Le côté $BC$, opposé à l'angle droit, est l'hypoténuse du triangle ; c'est le plus grand côté.\n" +
            "On pose $AC = 8\\text{ cm}$ ; $AB = 6\\text{ cm}$ ; $BC = 10\\text{ cm}$.\n" +
            "Calculer : $AB^2 = \\dots$ ; $AC^2 = \\dots$ ; $BC^2 = \\dots$\n" +
            "Entourer la bonne proposition :\n" +
            "$AB^2 = AC^2 = BC^2$\n" +
            "$AB^2 + BC^2 = AC^2$\n" +
            "$AB^2 + AC^2 = BC^2$\n" +
            "$AB^2 = AC^2 + BC$",
          `${red("Application 1 :")} $ABC$ un triangle rectangle en $C$ tel que : $BC = 4$ et $AC = 2\\sqrt{2}$.\nCalculer $AB$.`,
          `${red("Application 2 :")} $ABC$ un triangle rectangle et isocèle en $A$ tel que $AB = 4\\text{ cm}$.\nSoit $M$ le milieu du côté $[BC]$.\n1. Construire la figure\n2. Calculer $BC$\n3. Déduire le calcul de $AM$`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Théorème de Pythagore :")}`,
          `${green("Théorème :")} Si un triangle est rectangle alors le carré de la longueur de son hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.`,
          `${red("Autrement dit :")} Si $ABC$ est un triangle rectangle en $A$, alors $BC^2 = AB^2 + AC^2$.`,
          `${green("Exemple :")} $ABC$ un triangle rectangle en $A$ tel que $AC = 7\\text{ cm}$ et $AB = 5\\text{ cm}$. Déterminer $BC$ ?\n` +
            "D'après le théorème de Pythagore on a :\n$$BC^2 = AB^2 + AC^2 = 7^2 + 5^2$$\nAinsi $BC = \\sqrt{74}\\text{ en cm}$.",
          `${green("Remarque :")} Utilisation du théorème de Pythagore pour calculer la longueur d'un côté d'un triangle rectangle.`,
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
            "- Proposer les activités aux apprenants\n- Donner des recommandations aux apprenants\n- Corriger les activités et dégager la réciproque du théorème de Pythagore",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Réciproque du Théorème de Pythagore :")}\n${green("- Théorème :")}\n${green("- Exemple :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application 1 aux apprenants\n- Vérifier la rigueur de rédaction de la réciproque",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} $ABC$ est un triangle tel que $AB = 3\\text{ cm}$ et $AC = 4\\text{ cm}$ et $BC = 5\\text{ cm}$.\n` +
            "1. Comparer $BC^2$ et $AB^2 + AC^2$\n2. Construire le triangle $ABC$\n3. Quelle est la nature du triangle $ABC$ ? Vérifier avec un instrument de dessin.",
          `${red("Activité 2 :")} $MNP$ est un triangle tel que $PN = 6\\text{ cm}$ et $MP = 4\\text{ cm}$ et $MN = 5\\text{ cm}$.\n` +
            "1. Comparer $PN^2$ et $MP^2 + MN^2$\n2. Construire le triangle $MNP$\n3. $MNP$ est-il un triangle rectangle ? Justifier.",
          `${red("Application 1 :")} Soit $MNP$ un triangle tel que $NP = 16\\text{ cm}$ et $MP = 12\\text{ cm}$ et $MN = 20\\text{ cm}$.\n$MNP$ est-il un triangle rectangle ? Justifier.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Réciproque du Théorème de Pythagore :")}\n` +
            `${green("Théorème :")} Dans un triangle, si le carré de la longueur d'un côté est égal à la somme des carrés des longueurs des deux autres côtés alors ce triangle est rectangle.\n` +
            `${red("Autrement dit :")} $ABC$ est un triangle. Si $BC^2 = AB^2 + AC^2$, alors le triangle $ABC$ est rectangle en $A$.\n` +
            `${green("Exemple :")} $EFG$ est un triangle tel que $EF = 3$, $EG = 5$ et $FG = 4$. Montrer que $EFG$ est un triangle rectangle ?\n` +
            `${green("Remarque :")} La réciproque du théorème de Pythagore est très pratique pour montrer qu'un triangle est rectangle (perpendicularité).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Rappeler l'énoncé direct et la réciproque du théorème de Pythagore",
          tissageEnseignant:
            "- Faire exprimer l'aire d'un triangle rectangle de deux manières différentes\n- Guider les élèves vers l'égalité $AB \\times AC = AH \\times BC$ sans introduire de relations métriques hors programme",
          tracesEnseignant: `- Présenter la remarque de synthèse :\n${green("- Application des aires dans un triangle rectangle ($AB \\times AC = AH \\times BC$) :")}`,
          evalEnseignant:
            "- Proposer l'application 2 aux apprenants\n- Préparer la série d'exercices N° 6 : « Théorème de Pythagore »",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} Soit $ABC$ un triangle tel que $AB = 2\\sqrt{3}$ et $BC = 4$ et $AC = 2$.\n` +
            "1. Montrer que $ABC$ est un triangle rectangle en $A$ ?\n" +
            "2. $H$ est la projection orthogonale de $A$ sur $(BC)$. En calculant l'aire de $ABC$ de deux façons, calculer $AH$, puis calculer $CH$ avec le théorème de Pythagore.",
        ].join("<br><br>"),
        cours: [
          `${green("Application des aires (Remarque) :")}\n` +
            "$ABC$ est un triangle rectangle en $A$ et $H$ est la projection orthogonale de $A$ sur $(BC)$.\n" +
            "En calculant l'aire du triangle $ABC$ de deux façons différentes :\n" +
            "$$\\mathcal{A}_{ABC} = \\frac{AB \\times AC}{2} = \\frac{AH \\times BC}{2} \\quad \\text{donc} \\quad AB \\times AC = AH \\times BC$$" +
            ggbBlock({
              type: "geometry",
              caption: "Triangle ABC rectangle en A avec hauteur [AH]",
              ggbCommands: [
                "A=(0,0)",
                "B=(0,3)",
                "C=(4,0)",
                "lBC=Line(B,C)",
                "H=Intersect(PerpendicularLine(A,lBC),lBC)",
                "Polygon(A,B,C)",
                "Segment(A,H)",
                "Angle(B,A,C)",
                "Angle(A,H,C)",
              ],
              segments: [{ from: "A", to: "H", color: "#dc2626" }],
              rightAngles: [
                { a: "B", vertex: "A", c: "C", color: "#15803d" },
                { a: "A", vertex: "H", c: "C", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 6 : « Théorème de Pythagore »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Théorème de Pythagore »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 6 : « Théorème de Pythagore »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 6 : « Théorème de Pythagore »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 6 : « Théorème de Pythagore »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Théorème de Pythagore »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 7. Trigonométrie (Pages 35–40)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Trigonométrie",
    duration: "8h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Connaître et utiliser les relations entre le cosinus, le sinus et la tangente, d'un angle aigu et les longueurs des côtés d'un triangle rectangle.\n- Utiliser la calculatrice pour déterminer des valeurs approchées des rapports trigonométriques d'un angle aigu et réciproquement.\n- Savoir et utiliser la relation : $\\cos^2(x) + \\sin^2(x) = 1$ pour calculer $\\sin(x)$ ou $\\cos(x)$ connaissant la valeur de l'un d'eux.\n- Utiliser la relation entre les rapports trigonométriques de deux angles complémentaires.\n- Utiliser la trigonométrie pour résoudre des problèmes.",
    programContents:
      "- Rapports trigonométriques dans un triangle rectangle.\n- Relation entre cosinus, sinus et tangente d'un angle aigu.\n- Rapports trigonométriques de deux angles complémentaires.",
    pedagogicalGuidelines:
      "Travailler exclusivement sur les angles aigus en degrés dans un triangle rectangle, démontrer $\\cos^2\\alpha + \\sin^2\\alpha = 1$ via Pythagore et entraîner à l'utilisation de la calculatrice en mode DEG.",
    prerequisites:
      "- Cosinus dans un triangle rectangle.\n- Triangle rectangle.\n- Racines carrées.\n- Techniques de calcul sur les réels.",
    extensions:
      "- Produit scalaire.\n- Physique.\n- Fonctions trigonométriques.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Les Rapports trigonométriques d'un angle aigu :")}\n${green("- Définition :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $ABC$ un triangle rectangle en $A$ tel que : $BC = 5\\text{ cm}$ et $AB = 4\\text{ cm}$ et $AC = 3\\text{ cm}$.\n` +
            "1) Calculer les rapports suivants : $\\frac{AB}{BC}$ et $\\frac{AC}{BC}$ et $\\frac{AC}{AB}$ ?\n" +
            "2) Comparer les rapports obtenus avec $1$ ?\n" +
            "3) Que remarquez-vous ?",
          `${red("Application 1 :")} $ABC$ est un triangle rectangle en $A$ tel que : $BC = 5\\text{ cm}$ et $AB = 3\\text{ cm}$ et $AC = 4\\text{ cm}$.\nCalculer les rapports trigonométriques de $\\widehat{ACB}$.`,
          `${red("Application 2 :")} $ABC$ est un triangle rectangle en $A$ tel que : $AC = 4$ et $\\sin \\widehat{ABC} = 0{,}625$.\nCalculer $BC$ et $AB$ ?` +
            ggbBlock({
              type: "geometry",
              caption: "Côtés adjacent, opposé et hypoténuse par rapport à l'angle B",
              xRange: [-1.5, 5.2],
              yRange: [-0.9, 4.0],
              ggbCommands: [
                "A=(0,0)",
                "B=(0,3)",
                "C=(4,0)",
                "Polygon(A,B,C)",
                "Angle(B,A,C)",
              ],
              points: {
                A: { x: 0, y: 0, offset: [-12, 8] },
                B: { x: 0, y: 3, offset: [-12, 4] },
                C: { x: 4, y: 0, offset: [6, 8] },
              },
              angles: [{ a: "A", vertex: "B", c: "C", radius: 22, color: "#dc2626" }],
              labels: [
                { x: 2.2, y: 1.9, text: "l'hypoténuse", color: "#0f172a" },
                { x: -1.3, y: 1.5, text: "côté adjacent à ABC", color: "#dc2626" },
                { x: 1.1, y: -0.55, text: "côté opposé à ABC", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("1) Les Rapports trigonométriques d'un angle aigu :")}`,
          `${green("Définition :")} Dans un triangle rectangle :\n` +
            "- le cosinus d'un angle aigu est égal au quotient du côté adjacent sur l'hypoténuse.\n" +
            "- le sinus d'un angle aigu est égal au quotient du côté opposé sur l'hypoténuse.\n" +
            "- la tangente d'un angle aigu est égale au quotient du côté opposé sur le côté adjacent.",
          `${red("Autrement dit :")} Dans un triangle $ABC$ rectangle en $A$, on définit le sinus, le cosinus et la tangente de l'angle aigu $\\widehat{ABC}$ de la manière suivante :\n` +
            "$$\\cos(\\widehat{ABC}) = \\frac{\\text{mesure du côté adjacent}}{\\text{mesure de l'hypoténuse}} = \\frac{AB}{BC}$$\n" +
            "$$\\sin(\\widehat{ABC}) = \\frac{\\text{mesure du côté opposé}}{\\text{mesure de l'hypoténuse}} = \\frac{AC}{BC}$$\n" +
            "$$\\tan(\\widehat{ABC}) = \\frac{\\text{mesure du côté opposé}}{\\text{mesure du côté adjacent}} = \\frac{AC}{AB}$$",
          `${green("Exemple :")} $ABC$ est un triangle rectangle en $A$ tel que : $BC = 5\\text{ cm}$ et $AB = 4\\text{ cm}$ et $AC = 3\\text{ cm}$.\nCalculer les rapports trigonométriques de $\\widehat{ABC}$.`,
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
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Relations entre cosinus, sinus d'un angle aigu :")}\n${green("- Propriété :")}\n${green("- Résultat :")}\n${green("- Exemple 1 :")}\n${red("3) Relations entre cosinus, sinus et tangente d'un angle aigu :")}\n${green("- Propriété :")}\n${green("- Résultat :")}\n${green("- Exemple 2 :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} $ABC$ est un triangle rectangle en $A$\n` +
            "1— Montrer que : $0 < \\sin \\widehat{ABC} < 1$ et $0 < \\cos \\widehat{ABC} < 1$\n" +
            "2— Montrer que : $(\\sin \\widehat{ABC})^2 + (\\cos \\widehat{ABC})^2 = 1$",
          `${red("Activité 2 :")} $ABC$ est un triangle rectangle en $A$\nMontrer que : $$\\tan \\widehat{ABC} = \\frac{\\sin \\widehat{ABC}}{\\cos \\widehat{ABC}}$$`,
          `${red("Application 1 :")} $\\alpha$ est la mesure d'un angle aigu\n` +
            "1— Calculer $\\sin\\alpha$ et $\\tan\\alpha$ sachant que $\\cos\\alpha = 0{,}2$\n" +
            "2— Calculer $\\cos\\alpha$ et $\\sin\\alpha$ sachant que $\\tan\\alpha = \\sqrt{15}$",
          `${red("Application 2 :")}\n` +
            "1- $\\alpha$ est la mesure d'un angle aigu.\nMontrer que : $\\cos^2\\alpha = \\frac{1}{1+\\tan^2\\alpha}$ et $\\sin^2\\alpha = \\frac{\\tan^2\\alpha}{1+\\tan^2\\alpha}$\n" +
            "2- Calculer $\\sin\\alpha$ et $\\cos\\alpha$ sachant que $\\tan\\alpha = 4\\sqrt{3}$",
        ].join("<br><br>"),
        cours: [
          `${red("2) Relations entre cosinus, sinus d'un angle aigu :")}\n` +
            `${green("Propriété :")} $\\alpha$ est la mesure d'un angle aigu.\nDonc $0 < \\cos\\alpha < 1$ et $0 < \\sin\\alpha < 1$ et $\\cos^2\\alpha + \\sin^2\\alpha = 1$\n` +
            `${green("Résultat :")} $\\cos^2\\alpha = 1 - \\sin^2\\alpha$ et $\\sin^2\\alpha = 1 - \\cos^2\\alpha$\n` +
            `${green("Exemple 1 :")} Calculer $\\cos\\alpha$ sachant que $\\sin\\alpha = \\frac{1}{2}$ ?`,
          `${red("3) Relations entre cosinus, sinus et tangente d'un angle aigu :")}\n` +
            `${green("Propriété :")} $\\alpha$ est la mesure d'un angle aigu.\nDonc : $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$\n` +
            `${green("Résultat :")} $\\sin\\alpha = \\cos\\alpha \\times \\tan\\alpha$ et $\\cos\\alpha = \\frac{\\sin\\alpha}{\\tan\\alpha}$\n` +
            `${green("Exemple 2 :")} la suite d'Exemple 1 : Calculer $\\tan\\alpha$`,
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
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("4) Relations trigonométriques de deux angles complémentaires :")}\n${green("- Propriété :")}\n${green("- Exemple :")}\n${green("- Résultat :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $ABC$ est un triangle rectangle en $A$\n` +
            "1— Calculer $\\widehat{ACB} + \\widehat{ABC}$\n" +
            "2— Déterminer les rapports trigonométriques de $\\widehat{ABC}$\n" +
            "3— Déterminer les rapports trigonométriques de $\\widehat{ACB}$\n" +
            "4— Que remarquez-vous ?",
          `${red("Application 1 :")} Sachant que $\\sin 30^\\circ = \\frac{1}{2}$\n` +
            "1— Déduire le calcul de : $\\cos 30^\\circ$ et $\\tan 30^\\circ$\n" +
            "2— Déduire les rapports trigonométriques de l'angle $60^\\circ$",
          `${red("Application 2 :")} Simplifier ce qui suit :\n` +
            "$E = \\cos 25^\\circ + \\cos 70^\\circ - \\sin 65^\\circ + \\sin 20^\\circ$\n" +
            "$F = \\sin 80^\\circ + 7\\sin^2 50^\\circ - \\cos 10^\\circ + 7\\sin^2 40^\\circ$\n" +
            "$G = \\tan 73^\\circ \\times \\tan 17^\\circ - \\sin^2 40^\\circ - \\sin^2 50^\\circ$",
        ].join("<br><br>"),
        cours: [
          `${red("4) Relations trigonométriques de deux angles complémentaires :")}`,
          `${green("Propriété :")} $\\alpha$ et $\\beta$ deux angles complémentaires ($\\alpha + \\beta = 90^\\circ$)\n` +
            "Donc : $\\sin\\alpha = \\cos\\beta$ et $\\cos\\alpha = \\sin\\beta$ et $\\tan\\alpha = \\frac{1}{\\tan\\beta}$",
          `${green("Exemple :")}\n` +
            "$\\sin 30^\\circ = \\cos 60^\\circ$\n" +
            "$\\cos 70^\\circ = \\sin 20^\\circ$\n" +
            "$\\tan 50^\\circ = \\frac{1}{\\tan 40^\\circ}$",
          `${green("Résultat :")}\n` +
            "$\\sin(90^\\circ - \\alpha) = \\cos\\alpha$\n" +
            "$\\cos(90^\\circ - \\alpha) = \\sin\\alpha$\n" +
            "$\\tan(90^\\circ - \\alpha) = \\frac{1}{\\tan\\alpha}$",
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
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("5) Tableau trigonométrique des angles usuels :")}\n${red("6) Application sur Calculatrice :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 7 : « Trigonométrie »",
        }),
        tissageEvaluation: [
          `${blue("Activité 1 : Calculer le cosinus, le sinus ou la tangente d'un angle")}\n` +
            "Pour chacune des calculatrices, il suffit de taper la touche correspondante au calcul demandé suivi de la valeur de l'angle.\n" +
            `${green("Par Exemple :")}\n` +
            "$\\cos 27^\\circ = 0{,}8910065242 \\approx 0{,}89$\n" +
            "$\\sin 42^\\circ = 0{,}6691306064 \\approx 0{,}67$\n" +
            "$\\tan 56^\\circ = 1{,}482560969 \\approx 1{,}48$\n" +
            "Calculer : $\\tan 54^\\circ$ ; $\\cos 38^\\circ$ ; $\\sin 13^\\circ$ ; $\\cos 17^\\circ$ ; $\\sin 86^\\circ$ ; $\\tan 24^\\circ$",
          `${blue("Activité 2 : Calculer la valeur d'un angle connaissant son cosinus, son sinus ou sa tangente.")}\n` +
            `${green("Par Exemple :")} On a $\\sin x = 0{,}456$\nOn trouve $x = 27{,}12929466$\nDonc $x \\approx 27^\\circ$ (valeur approchée).\n` +
            "De même façon déterminer les valeurs approchées de $a$, $b$ et $c$ tels que : $\\sin a = 0{,}75$ ; $\\cos b = 0{,}12$ ; $\\tan c = 2{,}3$.",
        ].join("<br><br>"),
        cours: [
          `${red("5) Tableau trigonométrique des angles usuels :")}` +
            `<table style="width:100%; border-collapse:collapse; margin:6px 0; text-align:center; font-size:9.5px;"><thead><tr style="background:#dbeafe;"><th style="border:1px solid #94a3b8; padding:3px;">$\\alpha$</th><th style="border:1px solid #94a3b8; padding:3px;">$0^\\circ$</th><th style="border:1px solid #94a3b8; padding:3px;">$30^\\circ$</th><th style="border:1px solid #94a3b8; padding:3px;">$45^\\circ$</th><th style="border:1px solid #94a3b8; padding:3px;">$60^\\circ$</th><th style="border:1px solid #94a3b8; padding:3px;">$90^\\circ$</th></tr></thead><tbody><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">$\\sin\\alpha$</td><td style="border:1px solid #94a3b8; padding:3px;">$0$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{1}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{\\sqrt{2}}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{\\sqrt{3}}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$1$</td></tr><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">$\\cos\\alpha$</td><td style="border:1px solid #94a3b8; padding:3px;">$1$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{\\sqrt{3}}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{\\sqrt{2}}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{1}{2}$</td><td style="border:1px solid #94a3b8; padding:3px;">$0$</td></tr><tr><td style="border:1px solid #94a3b8; padding:3px; font-weight:bold;">$\\tan\\alpha$</td><td style="border:1px solid #94a3b8; padding:3px;">$0$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\frac{\\sqrt{3}}{3}$</td><td style="border:1px solid #94a3b8; padding:3px;">$1$</td><td style="border:1px solid #94a3b8; padding:3px;">$\\sqrt{3}$</td><td style="border:1px solid #94a3b8; padding:3px;">Non définie</td></tr></tbody></table>`,
          `${red("6) Application sur Calculatrice :")}\n` +
            "Avant toute utilisation en trigonométrie de la calculatrice, il faudra s'assurer que l'unité d'angle est le degré (un D ou DEG apparaît en haut à droite de l'écran).",
        ].join("<br><br>"),
        notes:
          "Piège classique : une calculatrice réglée en RAD ou GRAD donne des valeurs fausses. Toujours vérifier `DEG` avant un contrôle.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Trigonométrie »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Trigonométrie »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 7 : « Trigonométrie »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 7 : « Trigonométrie »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Trigonométrie »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 8. Angle inscrit et angle au centre (Pages 41–46)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Angle inscrit et angle au centre",
    duration: "6h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Reconnaître les angles au centre.\n- Reconnaître les angles inscrits.\n- Reconnaître les angles inscrits dans un cercle et les angles au centre qui interceptent le même arc.\n- Déterminer la relation entre les angles inscrits et angles au centre qui interceptent le même arc.\n- Utiliser des angles au centre et inscrits dans la résolution des problèmes géométriques.",
    programContents:
      "- Angles inscrits et angles au centre.\n- Relation entre angles inscrits et angle au centre associé.\n- Relation entre angles inscrits interceptant le même arc.",
    pedagogicalGuidelines:
      "Identifier avec précision les angles au centre, angles inscrits (y compris le cas limite de la tangente) et démontrer la relation $\\widehat{BOC} = 2\\widehat{BAC}$ dans le cas simple où un côté passe par le centre.",
    prerequisites:
      "- Cercle – Tangente à un cercle.\n- Triangle rectangle.\n- Deux droites parallèles et une sécante.\n- Les équations.",
    extensions:
      "- Trigonométrie (lycée).\n- Triangles isométriques et triangles semblables.\n- Géométrie dans l'espace.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer des activités aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger les activités et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Angle au centre :")}\n${green("- Définition :")}\n${green("- Exemple :")}\n${red("2) Angle inscrit :")}\n${green("- Définition :")}\n${green("- Exemple :")}\n${green("- Cas particulier :")}\n${red("3) Angle inscrit et angle au centre associé :")}\n${green("- Définition :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Sur chacune des figures ci-dessous, observer la disposition de l'angle $\\widehat{BAC}$.` +
            `<div class="fiche-fig-row">` +
            ggbBlock({
              type: "geometry",
              title: "Fig 1",
              ggbCommands: [
                "A=(0,0)",
                "B=(-1.4,-1.1)",
                "C=(1.4,-1.1)",
                "Circle(A,B)",
                "Ray(A,B)",
                "Ray(A,C)",
              ],
              arcs: [{ center: "A", from: "B", to: "C", color: "#dc2626" }],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Fig 2",
              ggbCommands: [
                "O=(0,0)",
                "Circle(O,1.8)",
                "A=(-0.2,0.5)",
                "B=(-1.5,-0.9)",
                "C=(1.5,-0.9)",
                "Ray(A,B)",
                "Ray(A,C)",
              ],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Fig 3",
              ggbCommands: [
                "O=(0,0)",
                "Circle(O,1.6)",
                "A=(0.7,2.4)",
                "B=(-1.3,-0.9)",
                "C=(1.4,-0.8)",
                "Ray(A,B)",
                "Ray(A,C)",
              ],
            }) +
            `</div>` +
            "Sur la **figure 1**, l'angle $\\widehat{BAC}$ est un angle au centre. Ce n'est pas le cas sur les figures 2 et 3.\n**Quelles semblent être les caractéristiques d'un angle au centre ?**",
          `${red("Activité 2 :")} Sur chacune des figures ci-dessous, observer la disposition de l'angle $\\widehat{BAC}$.` +
            `<div class="fiche-fig-grid-2">` +
            ggbBlock({
              type: "geometry",
              title: "Fig 1",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,1.8)",
                "A=Point(c,0.22)",
                "B=Point(c,0.58)",
                "C=Point(c,0.88)",
                "Segment(A,B)",
                "Segment(A,C)",
              ],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Fig 2",
              ggbCommands: [
                "O=(0,0)",
                "Circle(O,1.8)",
                "A=(0.2,0.6)",
                "B=(-1.4,-1.1)",
                "C=(1.5,-0.9)",
                "Segment(A,B)",
                "Segment(A,C)",
              ],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Fig 3",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,1.8)",
                "A=Point(c,0.28)",
                "B=Point(c,0.65)",
                "C=Point(c,0.92)",
                "Ray(A,B)",
                "Ray(A,C)",
              ],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Fig 4",
              ggbCommands: [
                "O=(0,0)",
                "Circle(O,1.8)",
                "A=(0,1.8)",
                "B=(-1.5,-0.95)",
                "C=(1.9,1.8)",
                "Ray(A,B)",
                "Ray(A,C)",
              ],
            }) +
            `</div>`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Angle au centre :")}\n` +
            `${green("Définition :")} Dans un cercle, un angle au centre est un angle dont le sommet est le centre du cercle.\n` +
            `${green("Exemple :")} $\\widehat{AOB}$ est un ${red("angle au centre")} qui intercepte l'arc $\\overset{\\frown}{AB}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Angle au centre AOB interceptant l'arc AB",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "A=Point(c,0.62)",
                "B=Point(c,0.88)",
                "Segment(O,A)",
                "Segment(O,B)",
              ],
              arcs: [{ center: "O", from: "A", to: "B", color: "#dc2626" }],
              angles: [{ a: "A", vertex: "O", c: "B", color: "#15803d" }],
            }),
          `${red("2) Angle inscrit :")}\n` +
            `${green("Définition :")} Dans un cercle, un angle inscrit est un angle dont le sommet est sur le cercle et dont les côtés coupent le cercle.\n` +
            `${green("Exemple :")} $\\widehat{AMB}$ est un ${red("angle inscrit")} qui intercepte l'arc $\\overset{\\frown}{AB}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Angle inscrit AMB interceptant l'arc AB",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "M=Point(c,0.25)",
                "A=Point(c,0.62)",
                "B=Point(c,0.92)",
                "Segment(M,A)",
                "Segment(M,B)",
              ],
              arcs: [{ center: "O", from: "A", to: "B", color: "#dc2626" }],
              angles: [{ a: "A", vertex: "M", c: "B", color: "#15803d" }],
            }),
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
            "Sur les **figures 1 et 3**, l'angle $\\widehat{BAC}$ est un angle inscrit dans le cercle. Ce n'est pas le cas sur les figures 2 et 4.\n**Quelles semblent être les caractéristiques d'un angle inscrit ?**",
            `${red("Application :")} Dans la figure ci-dessous, la droite $(BF)$ est la tangente au cercle en point $B$.` +
              ggbBlock({
                type: "geometry",
                caption: "Cercle de centre O et tangente (BF)",
                ggbCommands: [
                  "O=(0,0)",
                  "c=Circle(O,2.2)",
                  "B=Point(c,0.26)",
                  "E=Reflect(B,O)",
                  "A=Point(c,0.47)",
                  "C=Point(c,0.96)",
                  "D=Point(c,0.82)",
                  "tB=PerpendicularLine(B,Line(O,B))",
                  "F=Point(tB,1.2)",
                  "Line(B,F)",
                  "Segment(B,E)",
                  "Segment(A,E)",
                  "Segment(A,C)",
                  "Segment(B,C)",
                  "Segment(O,C)",
                  "Segment(O,D)",
                ],
                segments: [
                  { from: "B", to: "E", color: "#dc2626" },
                  { from: "B", to: "C", color: "#dc2626" },
                  { from: "A", to: "C", color: "#15803d" },
                  { from: "A", to: "E", color: "#15803d" },
                ],
              }) +
              "1- Extraire les angles au centre, en déterminant l'arc qu'ils interceptent ?\n" +
              "2- Extraire les angles inscrits, en déterminant l'arc qu'ils interceptent ?\n" +
              "3- Extraire les angles inscrits associés à l'angle $\\widehat{EOC}$",
          ].join("<br><br>"),
        cours: [
            `${green("Cas particulier (Remarque) :")} Lorsque $(AM)$ est la tangente au cercle en $A$ et $[AB]$ est une corde du cercle, l'angle $\\widehat{MAB}$ formé par la tangente et la corde intercepte également l'arc $\\overset{\\frown}{AB}$ et vérifie la même relation.` +
              ggbBlock({
                type: "geometry",
                caption: "Cas particulier : tangente (AM) en A et corde [AB]",
                ggbCommands: [
                  "O=(0,0)",
                  "c=Circle(O,2)",
                  "A=(0,-2)",
                  "B=Point(c,0.1)",
                  "M=(2.4,-2)",
                  "Line(A,M)",
                  "Segment(A,B)",
                  "Segment(O,A)",
                ],
                segments: [{ from: "O", to: "A", dashed: true }],
                rightAngles: [{ a: "O", vertex: "A", c: "M", color: "#15803d" }],
                angles: [{ a: "B", vertex: "A", c: "M", color: "#dc2626" }],
              }),
            `${red("3) Angle inscrit et angle au centre associé :")}\n` +
              `${green("Définition :")} On dit qu'un angle inscrit est associé à un angle au centre s'ils interceptent le même arc.\n` +
              `${green("Exemple :")} $\\widehat{FOG}$ et $\\widehat{FEG}$ interceptent le même arc $\\overset{\\frown}{FG}$. Donc ils sont associés.` +
              ggbBlock({
                type: "geometry",
                caption: "Angle au centre FOG et angle inscrit FEG associés",
                ggbCommands: [
                  "O=(0,0)",
                  "c=Circle(O,2)",
                  "E=Point(c,0.28)",
                  "F=Point(c,0.60)",
                  "G=Point(c,0.90)",
                  "Segment(E,F)",
                  "Segment(E,G)",
                  "Segment(O,F)",
                  "Segment(O,G)",
                ],
                arcs: [{ center: "O", from: "F", to: "G", color: "#dc2626" }],
              }),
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
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${green("- Propriété :")}\n${green("- Exemple :")}\n${red("4) Deux angles inscrits interceptent le même arc de cercle :")}\n${green("- Propriété :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 8 : « Angles au centre et inscrits »",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} la figure ci-contre :` +
            ggbBlock({
              type: "geometry",
              caption: "Angle inscrit BAC et angle au centre BOC",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "A=Point(c,0.27)",
                "C=Reflect(A,O)",
                "B=Point(c,0.90)",
                "Segment(A,C)",
                "Segment(A,B)",
                "Segment(O,B)",
              ],
              arcs: [{ center: "O", from: "C", to: "B", color: "#dc2626" }],
            }) +
            "1. Déterminer l'angle inscrit associé à l'angle $\\widehat{BAC}$ (angle au centre $\\widehat{BOC}$)\n" +
            "2. Montrer que $2\\widehat{BAC} + \\widehat{AOB} = 180^\\circ$ et $\\widehat{BOC} + \\widehat{AOB} = 180^\\circ$\n" +
            "3. Déduire que $\\widehat{BOC} = 2\\widehat{BAC}$ (la propriété obtenue)",
          `${red("Activité 2 :")} On considère la figure ci-dessous telle que $(C)$ est un cercle de centre $O$ :\n` +
            "1- Déterminer la relation entre $\\widehat{AMB}$ et $\\widehat{AOB}$ (vous pouvez utiliser la propriété obtenue dans l'activité 1)\n" +
            "2- Déterminer la relation entre $\\widehat{ANB}$ et $\\widehat{AOB}$ (vous pouvez utiliser la propriété obtenue dans l'activité 1)\n" +
            "3- Déduire la relation entre $\\widehat{AMB}$ et $\\widehat{ANB}$." +
            ggbBlock({
              type: "geometry",
              caption: "Angles AMB, ANB et AOB interceptant l'arc AB",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "M=Point(c,0.22)",
                "N=Point(c,0.40)",
                "A=Point(c,0.65)",
                "B=Point(c,0.88)",
                "Segment(M,A)",
                "Segment(M,B)",
                "Segment(N,A)",
                "Segment(N,B)",
                "Segment(O,A)",
                "Segment(O,B)",
              ],
              arcs: [{ center: "O", from: "A", to: "B", color: "#dc2626" }],
            }),
        ].join("<br><br>"),
        cours: [
          `${green("Propriété :")} La mesure d'un angle inscrit dans un cercle est égale à la moitié de la mesure de l'angle au centre associé.\n` +
            `${green("Exemple :")} L'angle au centre $\\widehat{BOA}$ et l'angle inscrit $\\widehat{BMA}$ interceptent le même arc $\\overset{\\frown}{AB}$.\n` +
            "Alors : $\\widehat{BOA} = 2 \\times \\widehat{BMA}$ ou : $\\widehat{BMA} = \\frac{1}{2} \\times \\widehat{BOA}$" +
            ggbBlock({
              type: "geometry",
              caption: "Relation BOA = 2 BMA (déplacer M sur le grand arc)",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "M=Point(c,0.25)",
                "A=Point(c,0.63)",
                "B=Point(c,0.90)",
                "Segment(M,A)",
                "Segment(M,B)",
                "Segment(O,A)",
                "Segment(O,B)",
              ],
              arcs: [{ center: "O", from: "A", to: "B", color: "#dc2626" }],
              animation: {
                slider: "t",
                min: 0.25,
                max: 2.9,
                step: 0.1,
                speed: 0.75,
                defaultValue: 1.57,
                autoPlay: true,
                description: "Déplacez le point M sur l'arc : l'angle inscrit BMA reste constant et égal à BOA / 2",
              },
            }),
          `${red("4) Deux angles inscrits interceptent le même arc de cercle :")}\n` +
            `${green("Propriété :")} Dans un cercle, si deux angles inscrits interceptent le même arc de cercle (coupent le cercle aux mêmes points), alors ils ont la même mesure.\n` +
            `${green("Exemple :")} Les angles inscrits $\\widehat{BMA}$ et $\\widehat{BNA}$ interceptent le même arc $\\overset{\\frown}{AB}$. Alors : $\\widehat{BMA} = \\widehat{BNA}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Angles inscrits BMA et BNA égaux",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2)",
                "M=Point(c,0.34)",
                "N=Point(c,0.16)",
                "A=Point(c,0.64)",
                "B=Point(c,0.88)",
                "Segment(M,A)",
                "Segment(M,B)",
                "Segment(N,A)",
                "Segment(N,B)",
              ],
            }),
        ].join("<br><br>"),
        continuation: {
          tissageEvaluation:
            `${red("Application :")} On considère la figure ci-contre. Calculer chacun des angles du triangle $ABC$` +
            ggbBlock({
              type: "geometry",
              caption: "Application : diamètre [AM], angle BOM = 90° et BAM = 20°",
              ggbCommands: [
                "O=(0,0)",
                "c=Circle(O,2.2)",
                "A=(-2.16,0.40)",
                "M=Reflect(A,O)",
                "B=Point(c,0.23)",
                "C=Point(c,0.08)",
                "Segment(A,M)",
                "Segment(O,B)",
                "Polygon(A,B,C)",
              ],
              polygons: [{ points: ["A", "B", "C"], stroke: "#dc2626", fill: "none" }],
              rightAngles: [{ a: "B", vertex: "O", c: "M", color: "#2563eb" }],
              angles: [{ a: "M", vertex: "A", c: "B", label: "20°", color: "#2563eb", radius: 28 }],
            }),
          cours: "",
          notes: "",
        },
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 8 : « Angles au centre et inscrits »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Angles au centre et inscrits »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 8 : « Angles au centre et inscrits »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Angles au centre et inscrits »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 9. Triangles Isométriques (Pages 47–51)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Triangles isométriques",
    duration: "6h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Reconnaître les triangles isométriques.\n- Utiliser les cas des triangles isométriques pour résoudre des problèmes.",
    programContents: "- Triangles isométriques.\n- Cas d'isométrie.",
    pedagogicalGuidelines:
      "Mettre en évidence la correspondance des sommets, côtés et angles homologues, puis justifier et appliquer les trois cas d'isométrie (CCC, CAC, ACA) dans des situations géométriques.",
    prerequisites:
      "- Triangles.\n- Droites remarquables dans un triangle.\n- Angles formés par deux droites parallèles et une sécante.\n- Théorème de Thalès.\n- Angles au centre et angles inscrits.\n- Axe de symétrie – Centre de symétrie.\n- Proportionnalité.",
    extensions:
      "- Trigonométrie (lycée).\n- Repère dans le plan.\n- Géométrie dans l'espace.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Isométrie de deux triangles :")}\n${green("- Définition :")}\n${green("- Exemple :")}\n${green("- Propriété :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "1. Construire un triangle $ABC$\n" +
            "2. Calquer le triangle $ABC$\n" +
            "3. a— Décalquer le triangle obtenu sur le papier calque\n" +
            "b— Nommer $E$, $F$ et $G$ les sommets de ce triangle de telle manière que $E$, $F$ et $G$ correspondent respectivement aux sommets $A$, $B$ et $C$.\n" +
            "On dit que $ABC$ et $EFG$ sont **superposables**.\n" +
            "On dit aussi que $ABC$ et $EFG$ sont des **triangles isométriques**.",
          `${red("Application 1 :")} $ABCD$ est un parallélogramme de centre $O$.\nMontrer que les triangles $OAB$ et $OCD$ sont isométriques ?`,
          `${red("Application 2 :")} $ABC$ est un triangle isocèle en $A$ et $H$ est le projeté orthogonal de $A$ sur $(BC)$.\nMontrer que les triangles $AHC$ et $AHB$ sont isométriques ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Isométrie de deux triangles :")}\n` +
            `${green("Définition :")} Deux triangles sont isométriques s'ils sont superposables.\n` +
            `${green("Exemple :")} Les triangles $ABC$ et $EFG$ sont superposables, alors ils sont ${red("isométriques")}.` +
            ggbBlock({
              type: "geometry",
              caption: "Triangles isométriques ABC et EFG (éléments homologues)",
              ggbCommands: [
                "A=(0,0)",
                "B=(-1.6,1.2)",
                "C=(0,3.2)",
                "E=(1.6,0)",
                "F=(3.2,1.2)",
                "G=(1.6,3.2)",
                "Polygon(A,B,C)",
                "Polygon(E,F,G)",
              ],
              polygons: [
                { points: ["A", "B", "C"], fill: "#06b6d4", fillOpacity: 0.16 },
                { points: ["E", "F", "G"], fill: "#f43f5e", fillOpacity: 0.14 },
              ],
              segments: [
                { from: "A", to: "B", ticks: 1 },
                { from: "E", to: "F", ticks: 1 },
                { from: "B", to: "C", ticks: 2 },
                { from: "F", to: "G", ticks: 2 },
                { from: "A", to: "C", ticks: 3 },
                { from: "E", to: "G", ticks: 3 },
              ],
              angles: [
                { a: "B", vertex: "A", c: "C", color: "#dc2626", arcsCount: 1 },
                { a: "F", vertex: "E", c: "G", color: "#dc2626", arcsCount: 1 },
              ],
              labels: [
                { x: 0.8, y: 3.3, text: "sommets homologues", color: "#2563eb" },
                { x: 0.8, y: 1.8, text: "côtés homologues", color: "#db2777" },
                { x: 0.8, y: 0.1, text: "angles homologues", color: "#ea580c" },
              ],
            }) +
            `${green("Propriété :")}\n` +
            "a) Si deux triangles sont isométriques alors leurs côtés sont deux à deux de même longueur.\n" +
            "b) Si deux triangles sont isométriques alors leurs angles sont deux à deux de même mesure.\n" +
            "Dans l'exemple précédent on a :\n" +
            "$AB = EF$ et $AC = EG$ et $BC = FG$\n" +
            "$\\widehat{ABC} = \\widehat{EFG}$ et $\\widehat{CAB} = \\widehat{GEF}$ et $\\widehat{ACB} = \\widehat{EGF}$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Cas d'isométrie :")}\n${green("- 1er cas d'isométrie : Exemple, Propriété")}\n${green("- 2e cas d'isométrie : Exemple, Propriété")}\n${green("- 3e cas d'isométrie : Exemple, Propriété")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 9 : « Triangles isométriques et semblables »",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} $ABC$ est triangle.\n1. Construire un triangle $MNP$ tel que : $AB = MN$ et $AC = MP$ et $BC = NP$\n2. Vérifier que les triangles $ABC$ et $MNP$ sont isométriques`,
          `${red("Activité 2 :")} $ABC$ est triangle.\n1. Construire un triangle $MNP$ tel que : $AB = MN$ et $AC = MP$ et $\\widehat{BAC} = \\widehat{NMP}$\n2. Vérifier que les triangles $ABC$ et $MNP$ sont isométriques`,
          `${red("Activité 3 :")} $ABC$ est triangle.\n1. Construire un triangle $MNP$ tel que : $AB = MN$ et $\\widehat{BAC} = \\widehat{NMP}$ et $\\widehat{CBA} = \\widehat{PNM}$\n2. Vérifier que les triangles $ABC$ et $MNP$ sont isométriques`,
          `${red("Application 1 :")} $ABCD$ est un rectangle. Montrer que les triangles $ABD$ et $ADC$ sont isométriques ?`,
          `${red("Application 2 :")} $[AB]$ et $[CD]$ sont deux diamètres d'un cercle. Montrer que les triangles $CAB$ et $ACD$ sont isométriques ?`,
          `${red("Application 3 :")} $ABC$ et $MNP$ sont deux triangles rectangles respectivement en $A$ et $M$ tels que : $AB = MN$ et $\\widehat{CBA} = 30^\\circ$ et $\\widehat{MPN} = 60^\\circ$. Montrer que les triangles $ABC$ et $MNP$ sont isométriques ?`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Cas d'isométrie :")}`,
          `${green("1er cas d'isométrie :")}\n* ${blue("Exemple :")} Soient $ABC$ et $EFG$ deux triangles tels que : $AB = EF$ et $AC = EG$ et $BC = FG$.` +
            ggbBlock({
              type: "geometry",
              caption: "1er cas d'isométrie (CCC)",
              ggbCommands: [
                "E=(0,2.5)",
                "F=(1.5,1.2)",
                "G=(0,0)",
                "A=(5.5,2.5)",
                "B=(4.0,1.2)",
                "C=(5.5,0)",
                "Polygon(E,F,G)",
                "Polygon(A,B,C)",
              ],
              segments: [
                { from: "E", to: "F", color: "#dc2626", ticks: 2 },
                { from: "A", to: "B", color: "#dc2626", ticks: 2 },
                { from: "F", to: "G", color: "#2563eb", ticks: 1 },
                { from: "B", to: "C", color: "#2563eb", ticks: 1 },
                { from: "E", to: "G", color: "#15803d", ticks: 3 },
                { from: "A", to: "C", color: "#15803d", ticks: 3 },
              ],
            }) +
            "Donc les triangles $ABC$ et $EFG$ sont isométriques.\n" +
            `${green("Propriété :")} Si deux triangles ont leurs côtés deux à deux de même longueur, alors ces deux triangles sont isométriques.`,
          `${green("2e cas d'isométrie :")}\n* ${blue("Exemple :")} Soient $ABC$ et $EFG$ deux triangles tels que : $AB = EF$ et $AC = EG$ et $\\widehat{BAC} = \\widehat{FEG}$.` +
            ggbBlock({
              type: "geometry",
              caption: "2e cas d'isométrie (CAC)",
              ggbCommands: [
                "E=(0,2.5)",
                "F=(1.5,1.2)",
                "G=(0,0)",
                "A=(5.5,2.5)",
                "B=(4.0,1.2)",
                "C=(5.5,0)",
                "Polygon(E,F,G)",
                "Polygon(A,B,C)",
              ],
              segments: [
                { from: "E", to: "F", color: "#dc2626", ticks: 2 },
                { from: "A", to: "B", color: "#dc2626", ticks: 2 },
                { from: "E", to: "G", color: "#1e293b", ticks: 3 },
                { from: "A", to: "C", color: "#1e293b", ticks: 3 },
              ],
              angles: [
                { a: "F", vertex: "E", c: "G", color: "#dc2626", ticks: 1 },
                { a: "B", vertex: "A", c: "C", color: "#dc2626", ticks: 1 },
              ],
            }),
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
        tissageEvaluation: "",
        cours: [
            "Donc les triangles $ABC$ et $EFG$ sont isométriques.\n" +
              `${green("Propriété :")} Si deux triangles ont un angle de même mesure compris entre deux côtés deux à deux de même longueur, alors ces deux triangles sont isométriques.`,
            `${green("3e cas d'isométrie :")}\n* ${blue("Exemple :")} Soient $ABC$ et $EFG$ deux triangles tels que : $BC = FG$ et $\\widehat{ACB} = \\widehat{EGF}$ et $\\widehat{ABC} = \\widehat{EFG}$.` +
              ggbBlock({
                type: "geometry",
                caption: "3e cas d'isométrie (ACA)",
                ggbCommands: [
                  "B=(0,2.4)",
                  "C=(1.0,0)",
                  "A=(2.3,1.5)",
                  "F=(4.4,2.4)",
                  "G=(5.4,0)",
                  "E=(3.1,1.0)",
                  "Polygon(A,B,C)",
                  "Polygon(E,F,G)",
                ],
                segments: [
                  { from: "B", to: "C", color: "#15803d", ticks: 2 },
                  { from: "F", to: "G", color: "#15803d", ticks: 2 },
                ],
                angles: [
                  { a: "A", vertex: "B", c: "C", color: "#2563eb", arcsCount: 2, ticks: 1 },
                  { a: "E", vertex: "F", c: "G", color: "#2563eb", arcsCount: 2, ticks: 1 },
                  { a: "B", vertex: "C", c: "A", color: "#dc2626", arcsCount: 3, ticks: 1 },
                  { a: "F", vertex: "G", c: "E", color: "#dc2626", arcsCount: 3, ticks: 1 },
                ],
              }) +
              "Donc les triangles $ABC$ et $EFG$ sont isométriques.\n" +
              `${green("Propriété :")} Si deux triangles ont un côté de même longueur et les angles adjacents à ce côté deux à deux de mêmes mesures, alors ces deux triangles sont isométriques.`,
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 9 : « Triangles isométriques et semblables »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Triangles isométriques et semblables »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 9 : « Triangles isométriques et semblables »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Triangles isométriques et semblables »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 10. Triangles Semblables (Pages 52–56)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Triangles semblables",
    duration: "6h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Reconnaître les triangles semblables.\n- Utiliser les cas des triangles semblables pour résoudre des problèmes.",
    programContents: "- Triangles semblables.\n- Cas de Similitude.",
    pedagogicalGuidelines:
      "Relier les triangles semblables au théorème de Thalès, insister sur la correspondance entre sommets homologues pour écrire le rapport de similitude $k$ et démontrer les trois cas de similitude.",
    prerequisites:
      "- Triangles.\n- Droites remarquables dans un triangle.\n- Angles formés par deux droites parallèles et une sécante.\n- Théorème de Thalès.\n- Angles au centre et angles inscrits.\n- Axe de symétrie – Centre de symétrie.\n- Proportionnalité.",
    extensions:
      "- Trigonométrie (lycée).\n- Repère dans le plan.\n- Géométrie dans l'espace.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Triangles Semblables :")}\n${green("- Définition :")}\n${green("- Exemple :")}\n${green("- Résultat :")}\n${green("- Propriété :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur la figure ci-contre : $(BC) // (MN)$\n` +
            "1— Montrer que les angles du triangle $ABC$ ont même mesure que les angles du triangle $AMN$\n" +
            "2— Déduire que $\\frac{AB}{AM} = \\frac{AC}{AN} = \\frac{BC}{MN}$\n" +
            "(On dit que les triangles $ABC$ et $AMN$ sont semblables)" +
            ggbBlock({
              type: "geometry",
              caption: "Triangle AMN avec (BC) // (MN)",
              ggbCommands: [
                "A=(0,3.2)",
                "M=(-2,0)",
                "N=(2,0)",
                "B=A+0.45*(M-A)",
                "C=A+0.45*(N-A)",
                "Polygon(A,M,N)",
                "Segment(B,C)",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle tel que $AB = 4\\text{ cm}$, $AC = 6\\text{ cm}$ et $BC = 5\\text{ cm}$. On place $M \\in [AB]$ tel que $AM = 2\\text{ cm}$. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.\n` +
            "1) Montrer que les triangles $AMN$ et $ABC$ sont semblables.\n" +
            "2) Calculer le rapport de similitude puis les longueurs $AN$ et $MN$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Triangles Semblables :")}\n` +
            `${green("Définition :")} Deux triangles semblables sont des triangles qui ont leurs angles deux à deux de même mesure.\n` +
            `${green("Exemple :")} Si on a : $\\begin{cases} \\widehat{ABC} = \\widehat{EFG} \\\\ \\widehat{BAC} = \\widehat{FEG} \\\\ \\widehat{ACB} = \\widehat{EGF} \\end{cases}$ alors les triangles $ABC$ et $EFG$ sont semblables.` +
            ggbBlock({
              type: "geometry",
              caption: "Triangles semblables ABC et EFG",
              ggbCommands: [
                "B=(0,0.4)",
                "A=(1.4,1.5)",
                "C=(1.8,0)",
                "F=(3.0,0.2)",
                "E=(5.1,1.9)",
                "G=(5.7,-0.4)",
                "Polygon(A,B,C)",
                "Polygon(E,F,G)",
              ],
              angles: [
                { a: "B", vertex: "A", c: "C", color: "#dc2626", arcsCount: 1, ticks: 1 },
                { a: "F", vertex: "E", c: "G", color: "#dc2626", arcsCount: 1, ticks: 1 },
                { a: "A", vertex: "B", c: "C", color: "#15803d", arcsCount: 2, ticks: 1 },
                { a: "E", vertex: "F", c: "G", color: "#15803d", arcsCount: 2, ticks: 1 },
                { a: "A", vertex: "C", c: "B", color: "#2563eb", arcsCount: 3, ticks: 1 },
                { a: "E", vertex: "G", c: "F", color: "#2563eb", arcsCount: 3, ticks: 1 },
              ],
            }) +
            `${green("Résultat :")} Si deux triangles sont isométriques alors ils sont semblables.\n` +
            `${green("Propriété :")} Si deux triangles sont semblables alors les longueurs des côtés homologues sont proportionnelles.\n` +
            `${green("Exemple :")} Dans l'exemple précédent on a : les triangles $ABC$ et $EFG$ sont semblables.\n` +
            "Donc on a : $$\\frac{AB}{EF} = \\frac{BC}{FG} = \\frac{AC}{EG}$$\n" +
            "Le nombre $k = \\frac{AB}{EF}$ est appelé le rapport de similitude des triangles $ABC$ et $EFG$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Cas de Similitude :")}\n${green("- Propriété 1 : Exemple")}\n${green("- Propriété 2 : Exemple")}\n${green("- Propriété 3 : Exemple")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 9 : « Triangles isométriques et semblables »",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} $RIT$ est triangle.\n1— Construire un triangle $SOL$ tel que : $\\widehat{SOL} = \\widehat{RIT}$ et $\\widehat{OSL} = \\widehat{RTI}$\n2— Montrer que les triangles $RIT$ et $SOL$ sont semblables`,
          `${red("Activité 2 :")} $ABC$ est triangle.\n1— Construire un triangle $MNP$ tel que : $\\widehat{BAC} = \\widehat{NMP}$ et $\\frac{MN}{AB} = \\frac{MP}{AC}$\n2— $D$ un point de $[AB]$ tel que $AD = MN$, la parallèle à $(BC)$ passant par $D$ coupe $[AC]$ en $F$\na— Montrer que les triangles $ADF$ et $MNP$ sont isométriques\nb— Déduire que les triangles $ABC$ et $MNP$ sont semblables`,
          `${red("Activité 3 :")} $EFG$ est triangle.\n1— Construire un triangle $MNP$ tel que : $\\frac{EF}{MN} = \\frac{EG}{MP} = \\frac{FG}{NP}$\n2— Montrer que les triangles $EFG$ et $MNP$ sont semblables`,
          `${red("Application 1 :")} Soit $ABCD$ un trapèze de bases $[AB]$ et $[CD]$ dont les diagonales $[AC]$ et $[BD]$ se coupent en $O$.\n` +
            "Montrer que les triangles $OAB$ et $OCD$ sont semblables, puis écrire les rapports de proportionnalité entre leurs côtés homologues.",
          `${red("Application 2 :")} Soient $ABC$ et $EFG$ deux triangles tels que $\\widehat{BAC} = \\widehat{FEG} = 50^\\circ$, $AB = 4\\text{ cm}$, $AC = 6\\text{ cm}$, $EF = 6\\text{ cm}$ et $EG = 9\\text{ cm}$.\n` +
            "1) Comparer les rapports $\\frac{EF}{AB}$ et $\\frac{EG}{AC}$.\n" +
            "2) Montrer que les triangles $ABC$ et $EFG$ sont semblables.",
          `${red("Application 3 :")} $ABC$ et $EFG$ deux triangles tels que : $EF = 1\\text{ cm}$ et $FG = 2\\text{ cm}$ et $EG = 3\\text{ cm}$ ; $AB = 2\\text{ cm}$ et $BC = 4\\text{ cm}$ et $AC = 6\\text{ cm}$.\nMontrer que les triangles $ABC$ et $EFG$ sont semblables.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Cas de Similitude :")}\n` +
            `${green("Propriété 1 : 1er cas de similitude :")}\nSi deux triangles sont tels que deux angles de l'un soient respectivement égaux à deux angles de l'autre, ils sont semblables.\n` +
            `* ${blue("Exemple :")} Si : $\\begin{cases} \\widehat{ABC} = \\widehat{EFG} \\\\ \\widehat{BAC} = \\widehat{FEG} \\end{cases}$ alors les triangles $ABC$ et $EFG$ sont semblables.` +
            ggbBlock({
              type: "geometry",
              caption: "1er cas de similitude (AA)",
              ggbCommands: [
                "E=(1.2,2.2)",
                "F=(0,1.0)",
                "G=(1.8,0)",
                "A=(4.2,2.5)",
                "B=(2.7,1.0)",
                "C=(5.0,-0.3)",
                "Polygon(E,F,G)",
                "Polygon(A,B,C)",
              ],
              angles: [
                { a: "E", vertex: "F", c: "G", color: "#dc2626", arcsCount: 1, ticks: 1 },
                { a: "A", vertex: "B", c: "C", color: "#dc2626", arcsCount: 1, ticks: 1 },
                { a: "E", vertex: "G", c: "F", color: "#2563eb", arcsCount: 2, ticks: 1 },
                { a: "A", vertex: "C", c: "B", color: "#2563eb", arcsCount: 2, ticks: 1 },
              ],
            }) +
            `${green("Propriété 2 : 2e cas de similitude :")}\n` +
            "Si deux triangles sont tels :\n" +
            "✓ Qu'un angle de l'un est égal à un angle de l'autre\n" +
            "✓ Que les côtés qui limitent l'un de ces angles sont proportionnels aux côtés qui limitent l'autre angle, ces triangles sont semblables.\n" +
            `* ${blue("Exemple :")} Si : $\\begin{cases} \\widehat{ABC} = \\widehat{EFG} \\\\ \\frac{BA}{FE} = \\frac{BC}{FG} \\end{cases}$ alors les triangles $ABC$ et $EFG$ sont semblables.`,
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
        tissageEvaluation: "",
        cours: [
            ggbBlock({
              type: "geometry",
              caption: "2e cas de similitude (CAC)",
              ggbCommands: [
                "E=(1.2,2.2)",
                "F=(0,1.0)",
                "G=(1.8,0)",
                "A=(4.2,2.5)",
                "B=(2.7,1.0)",
                "C=(5.0,-0.3)",
                "Polygon(E,F,G)",
                "Polygon(A,B,C)",
              ],
              segments: [
                { from: "E", to: "F", color: "#15803d" },
                { from: "A", to: "B", color: "#15803d" },
                { from: "F", to: "G", color: "#2563eb" },
                { from: "B", to: "C", color: "#2563eb" },
              ],
              angles: [
                { a: "E", vertex: "F", c: "G", color: "#dc2626", arcsCount: 1, ticks: 1 },
                { a: "A", vertex: "B", c: "C", color: "#dc2626", arcsCount: 1, ticks: 1 },
              ],
            }),
            `${green("Propriété 3 : 3e cas de similitude :")}\n` +
              "Deux triangles tels que les trois côtés de l'un soient proportionnels aux trois côtés de l'autre sont semblables.\n" +
              `* ${blue("Exemple :")} Si : $\\frac{AB}{EF} = \\frac{BC}{FG} = \\frac{AC}{EG}$ alors les triangles $ABC$ et $EFG$ sont semblables.` +
              ggbBlock({
                type: "geometry",
                caption: "3e cas de similitude (CCC)",
                ggbCommands: [
                  "E=(1.6,2.0)",
                  "F=(0,1.0)",
                  "G=(1.6,0)",
                  "A=(5.0,2.5)",
                  "B=(2.9,1.2)",
                  "C=(5.0,-0.1)",
                  "Polygon(E,F,G)",
                  "Polygon(A,B,C)",
                ],
                segments: [
                  { from: "E", to: "F", color: "#dc2626" },
                  { from: "A", to: "B", color: "#dc2626" },
                  { from: "F", to: "G", color: "#2563eb" },
                  { from: "B", to: "C", color: "#2563eb" },
                  { from: "E", to: "G", color: "#15803d" },
                  { from: "A", to: "C", color: "#15803d" },
                ],
              }),
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 9 : « Triangles isométriques et semblables »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Triangles isométriques et semblables »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 9 : « Triangles isométriques et semblables »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Triangles isométriques et semblables »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },
];
