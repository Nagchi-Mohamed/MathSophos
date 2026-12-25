import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  blue,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_TC;
const STREAM = "TC_SCIENCES";
const TEXTBOOK = "An-Najah / Al Moufid en Mathématiques TCS";

export const FICHES_TC_S1A: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S1-01 : Arithmétique dans N (8h) — Référence complète Dyrassa / An-Najah
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Arithmétique dans N",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les notions de parité ($n = 2k$ ou $n = 2k+1$), de divisibilité, de diviseur et de multiple dans $\\mathbb{N}$ pour démontrer des propriétés arithmétiques.\n- Appliquer les critères de divisibilité par $2, 3, 4, 5$ et $9$ et étudier la divisibilité d'expressions dépendant de $n$.\n- Tester si un entier naturel $n \\ge 2$ est premier (arrêt à $p^2 \\le n$) et décomposer tout entier en produit de facteurs premiers.\n- Déterminer et utiliser le $\\text{PGCD}(a;b)$ et le $\\text{PPCM}(a;b)$ pour résoudre des problèmes concrets.",
    programContents:
      "- Ensemble $\\mathbb{N}$ et $\\mathbb{N}^*$, nombres pairs et impairs, opérations sur la parité et parité de $n(n+1)$.\n- Multiples et diviseurs dans $\\mathbb{N}$, critères de divisibilité par $2, 3, 4, 5$ et $9$.\n- Nombres premiers, test de primalité et décomposition en produit de facteurs premiers.\n- Plus Grand Commun Diviseur ($a \\wedge b$), nombres premiers entre eux et Plus Petit Commun Multiple ($a \\vee b$).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, initier aux modes de démonstration arithmétique par disjonction des cas ($n = 2k$ ou $n = 2k+1$) et par recherche de diviseurs communs. Respecter impérativement la frontière : les congruences modulo $n$ et les théorèmes de Bézout et de Gauss relèvent exclusivement de la 1ère et 2ème Bac Sciences Mathématiques.",
    prerequisites:
      "- Division euclidienne, critères de divisibilité, multiples et diviseurs (Collège).\n- Identités remarquables et factorisation.",
    extensions:
      "- Arithmétique dans $\\mathbb{Z}$ (1BAC SM et 2BAC SM).\n- Les ensembles de nombres $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup:
            "- Rappeler la différence entre nombre entier naturel, entier relatif et décimal\n- Écrire un entier pair et un entier impair quelconques",
          tissageEnseignant:
            "- Introduire les ensembles $\\mathbb{N}$ et $\\mathbb{N}^*$, les symboles $\\in$ et $\\notin$\n- Définir parité dans $\\mathbb{N}$ et établir le tableau des opérations ($a+b$, $a-b$, $a\\times b$)\n- Démontrer par disjonction des cas que $n(n+1)$ est pair, puis traiter multiples, diviseurs et critères de divisibilité par $2, 3, 4, 5, 9$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ensemble $\\mathbb{N}$ :")}\n${red("II. Divisibilité dans $\\mathbb{N}$ :")}\n${green("- 1) Nombres pairs et impairs (+ Démonstrations) :")}\n${green("- 2) Multiples et diviseurs :")}\n${green("- 3) Critères de divisibilité :")}`,
          evalEnseignant:
            "- Proposer les Applications 1 à 5 (appartenance $\\in/\\notin$, parité numérique et algébrique, diviseurs/multiples et critères de divisibilité)",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Parmi les nombres suivants : $0\\;;\\; 8\\;;\\; \\sqrt{25}\\;;\\; \\sqrt{34}\\;;\\; 12{,}5\\;;\\; \\frac{12}{3}\\;;\\; -4$, préciser ceux qui sont des nombres entiers naturels.`,
          `${red("Application 1 :")} Compléter par $\\in$ ou $\\notin$ :\n` +
            "$15\\,\\dots\\,\\mathbb{N} \\quad;\\quad \\frac{2\\pi}{3}\\,\\dots\\,\\mathbb{N}^* \\quad;\\quad \\sqrt{12}\\,\\dots\\,\\mathbb{N} \\quad;\\quad \\frac{15}{3}\\,\\dots\\,\\mathbb{N}^* \\quad;\\quad 0\\,\\dots\\,\\mathbb{N}^* \\quad;\\quad \\sqrt{49}\\,\\dots\\,\\mathbb{N}$.",
          `${red("Activité 2 :")} Soit $n \\in \\mathbb{N}$. On pose $A = n(n + 1)$ et $B = n^2 + 3n + 5$.\n` +
            "1) Calculer $A$ et $B$ pour $n = 0, 1, 2, 3$. Quelle conjecture émettre sur la parité de $A$ et de $B$ ?\n" +
            "2) Montrer que pour tout $k \\in \\mathbb{N}$, si $n = 2k$ alors $B$ est impair, et si $n = 2k+1$ alors $B$ est encore impair.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ensemble des nombres entiers naturels $\\mathbb{N}$ :")}`,
          `${green("Définition :")}\n` +
            "• Les nombres entiers naturels forment un ensemble qu'on note **$\\mathbb{N}$** tel que : $\\mathbb{N} = \\{0; 1; 2; 3; 4; 5; \\dots\\}$.\n" +
            "• Les nombres entiers naturels **non nuls** forment un ensemble qu'on note **$\\mathbb{N}^*$** tel que : $\\mathbb{N}^* = \\{1; 2; 3; 4; 5; \\dots\\}$.",
          `${green("Exemples :")} • $3$ est un entier naturel, on écrit **$3 \\in \\mathbb{N}$**.\n` +
            "• $-5$ n'est pas un entier naturel, on écrit **$-5 \\notin \\mathbb{N}$**.\n" +
            "• $4$ est un entier naturel non nul, on écrit **$4 \\in \\mathbb{N}^*$**, mais $0 \\notin \\mathbb{N}^*$.",
          `${green("Remarques :")} • L'ensemble $\\mathbb{N}$ est **infini** : si $n \\in \\mathbb{N}$, son successeur $n + 1$ appartient aussi à $\\mathbb{N}$.\n` +
            "• $\\in$ se lit « appartient à » et $\\notin$ se lit « n'appartient pas à ».",
          `${red("II. Divisibilité dans $\\mathbb{N}$ :")}`,
          `${green("1) Nombres pairs – Nombres impairs : a) Définition :")}\n` +
            "Soit $a \\in \\mathbb{N}$ :\n" +
            "• On dit que $a$ est un **nombre pair** s'il existe $k \\in \\mathbb{N}$ tel que **$a = 2k$**.\n" +
            "• On dit que $a$ est un **nombre impair** s'il existe $k \\in \\mathbb{N}$ tel que **$a = 2k + 1$**.\n" +
            `${green("Exemples :")} $144 = 2 \\times 72$ donc $144$ est pair ; $161 = 2 \\times 80 + 1$ donc $161$ est impair.`,
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 2 :")} 1) Étudier la parité des nombres suivants :\n` +
                "$1359 + 59321 \\quad;\\quad 978^2 - 65^2 \\quad;\\quad 732 \\times 753 \\quad;\\quad 5^4 + 3^7$.\n" +
                "2) Soit $n \\in \\mathbb{N}$ ; étudier la parité des nombres suivants :\n" +
                "$2n + 3 \\quad;\\quad 4n^2 + 2n + 5 \\quad;\\quad 1 + (n + 1)^2 + (n + 2)^2$.",
              `${red("Application 3 :")} Soit $n \\in \\mathbb{N}$. Étudier la parité des nombres suivants :\n` +
                "$A = n^2 + 3n + 2 \\quad;\\quad B = n^2 + 7n + 13 \\quad;\\quad C = (n + 3)(n + 4) + 2025$.\n" +
                "*(Indication : factoriser $A = (n+1)(n+2)$ et écrire $B = n(n+1) + 6n + 13$.)*",
            ].join("<br><br>"),
            cours: [
              `${green("b) Opérations sur les nombres pairs et impairs — Propriété :")}\n` +
                `<table class="fiche-table"><thead><tr><th>$a$</th><th>$b$</th><th>$a + b$</th><th>$a - b\\;(a>b)$</th><th>$a \\times b$</th></tr></thead><tbody>` +
                `<tr><td>Pair</td><td>Pair</td><td>Pair</td><td>Pair</td><td>Pair</td></tr>` +
                `<tr><td>Pair</td><td>Impair</td><td>Impair</td><td>Impair</td><td>Pair</td></tr>` +
                `<tr><td>Impair</td><td>Pair</td><td>Impair</td><td>Impair</td><td>Pair</td></tr>` +
                `<tr><td>Impair</td><td>Impair</td><td>Pair</td><td>Pair</td><td>Impair</td></tr></tbody></table>`,
              `${green("Démonstration (cas pair + pair) :")} Si $a$ est pair et $b$ est pair, il existe $k, k' \\in \\mathbb{N}$ tels que $a = 2k$ et $b = 2k'$. Alors $a + b = 2k + 2k' = 2(k + k') = 2k''$ avec $k'' = k+k' \\in \\mathbb{N}$, donc $a+b$ est pair. *(Même démarche pour les autres cas.)*`,
              `${green("Théorème (Entiers consécutifs) :")} Le produit de deux entiers naturels **consécutifs** est toujours un nombre **pair**.\n` +
                `${green("Démonstration :")} Soit $n \\in \\mathbb{N}$. Montrons que $n(n+1)$ est pair.\n` +
                "• **1er cas ($n$ pair) :** $n = 2k$ ($k\\in\\mathbb{N}$), donc $n(n+1) = 2k(2k+1) = 2[k(2k+1)] = 2k'$ avec $k' \\in \\mathbb{N}$, donc pair.\n" +
                "• **2ème cas ($n$ impair) :** $n = 2k+1$ ($k\\in\\mathbb{N}$), donc $n(n+1) = (2k+1)(2k+2) = 2(2k+1)(k+1) = 2k''$ avec $k''\\in\\mathbb{N}$, donc pair.\n" +
                "• **Conclusion :** Pour tout $n \\in \\mathbb{N}$, $n(n+1)$ est pair. *(Conséquence : $n^2$ a toujours la même parité que $n$.)*",
            ].join("<br><br>"),
            notes: "",
          },
          {
            tissageEvaluation: [
              `${red("Application 4 :")} 1) Déterminer tous les diviseurs de $36$ et de $82$.\n` +
                "2) Déterminer les multiples de $3$ inférieurs ou égaux à $50$.\n" +
                "3) Déterminer tous les entiers naturels $n$ tels que $(n + 2)$ divise $12$, puis tels que $\\frac{n + 7}{n + 1} \\in \\mathbb{N}$.",
              `${red("Application 5 :")} 1) Étudier la divisibilité de $3\\,611\\,790$ par $2, 3, 4, 5$ et $9$.\n` +
                "2) Trouver les valeurs possibles du chiffre $a$ pour que le nombre $\\overline{53a2}$ soit divisible à la fois par $3$ et par $4$.",
            ].join("<br><br>"),
            cours: [
              `${green("2) Multiple et diviseur d'un entier naturel — Définition :")}\n` +
                "Soient $a, b \\in \\mathbb{N}$. S'il existe $k \\in \\mathbb{N}$ tel que **$a = k \\cdot b$**, on dit que $a$ est un **multiple** de $b$, $b$ est un **diviseur** de $a$ (on note $b \\mid a$ si $b\\neq 0$), et $k$ est le rapport de $a$ par $b$.\n" +
                `${green("Exemple :")} $30 = 2 \\times 15$ : $30$ est multiple de $15$ et $15$ est diviseur de $30$.\n` +
                `${green("Remarques :")} • $0$ est un multiple de tous les entiers naturels ($0 = 0 \\times b$). • $1$ est un diviseur de tous les entiers naturels ($a = a \\times 1$).\n` +
                "• **Propriété :** Si $d \\mid a$ et $d \\mid b$, alors $d \\mid (a + b)$ et $d \\mid (a - b)$ (pour $a \\ge b$).",
              `${green("3) Critères de divisibilité par $2, 3, 4, 5$ et $9$ — Propriété :")}\n` +
                "Un entier naturel $n$ est divisible par :\n" +
                "• **$2$** si son chiffre des unités est $0, 2, 4, 6$ ou $8$ ; • **$5$** si son chiffre des unités est $0$ ou $5$ ;\n" +
                "• **$3$** (resp. **$9$**) si la somme de ses chiffres est un multiple de $3$ (resp. de $9$) ;\n" +
                "• **$4$** si le nombre formé par ses deux derniers chiffres (dizaines et unités) est multiple de $4$.\n" +
                `${green("Exemples :")} $4725$ est divisible par $5$ (finit par $5$), par $3$ et par $9$ ($4+7+2+5=18$) ; $1628$ est divisible par $2$ et par $4$ ($28 = 4\\times 7$).`,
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
          warmup: "- Citer la liste des diviseurs de $2, 3, 5, 11, 12$ et $17$",
          tissageEnseignant:
            "- Faire découvrir la notion de nombre premier par l'activité sur les diviseurs\n- Énoncer le test de primalité (arrêt à $p^2 \\le n$, soit $p \\le \\sqrt{n}$)\n- Établir le théorème fondamental de décomposition en produit de facteurs premiers et son application aux diviseurs/carrés parfaits",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Nombres premiers :")}\n${green("- Définition, remarques et critère de primalité :")}\n${red("IV. Décomposition en produit de facteurs premiers :")}\n${green("- Théorème fondamental et méthode pratique :")}`,
          evalEnseignant:
            "- Proposer les Applications 6 et 7 (primalité de $101, 137, 1563$ et décompositions de $48, 612, 1530, 3240$)",
        }),
        tissageEvaluation: [
          `${red("Activité 3 :")} 1) Déterminer les diviseurs de $2\\;;\\; 3\\;;\\; 5$ et $17$. Que remarquez-vous ?\n` +
            "2) En utilisant le **crible d'Ératosthène**, dresser la liste de tous les nombres premiers inférieurs ou égaux à $50$.",
          `${red("Application 6 :")} Étudier la primalité des nombres suivants en justifiant chaque étape :\n` +
            "$101 \\quad;\\quad 137 \\quad;\\quad 221 \\quad;\\quad 1563 \\quad;\\quad 257$.\n" +
            "*(Indiquer pour chacun la liste des nombres premiers $p$ vérifiant $p \\le \\sqrt{n}$ à tester.)*",
          `${red("Application 7 :")} 1) Décomposer en produit de facteurs premiers : $48\\;;\\; 612\\;;\\; 1530$ et $3240$.\n` +
            "2) Déterminer le plus petit entier naturel $k \\in \\mathbb{N}^*$ tel que $360 \\times k$ soit le carré d'un entier naturel.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Nombres premiers :")}`,
          `${green("Définition :")} Un entier naturel $n \\ge 2$ est dit **premier** s'il possède exactement **deux diviseurs** positifs : $1$ et lui-même ($n$).\n` +
            `${green("Remarques :")} • $1$ **n'est pas** un nombre premier (il ne possède qu'un seul diviseur : $1$).\n` +
            "• $2$ est le **seul** nombre premier pair (tout autre pair $>2$ est divisible par $2$).\n" +
            "• **Critère de primalité :** Pour étudier la primalité de $n \\ge 2$, on cherche tous les nombres premiers $p$ tels que **$p \\le \\sqrt{n}$** (c.-à-d. $p^2 \\le n$). Si $n$ est divisible par l'un d'eux, $n$ n'est pas premier ; sinon $n$ est premier.\n" +
            `${green("Exemple :")} $37$ est-il premier ? $\\sqrt{37} \\approx 6{,}08$ ; les premiers $\\le \\sqrt{37}$ sont $2, 3, 5$. Aucun ne divise $37$, donc **$37$ est premier**.\n` +
            "En revanche $1563$ a pour somme de chiffres $1+5+6+3=15$ (multiple de $3$), donc $1563$ n'est pas premier." +
            ggbBlock({
              type: "numberline",
              title: "Les 8 premiers nombres premiers (≤ 20)",
              min: 0,
              max: 21,
              step: 1,
              points: [
                { value: 2, label: "2", color: "#dc2626" },
                { value: 3, label: "3", color: "#2563eb" },
                { value: 5, label: "5", color: "#2563eb" },
                { value: 7, label: "7", color: "#2563eb" },
                { value: 11, label: "11", color: "#2563eb" },
                { value: 13, label: "13", color: "#2563eb" },
                { value: 17, label: "17", color: "#2563eb" },
                { value: 19, label: "19", color: "#2563eb" },
              ],
            }),
          `${red("IV. Décomposition en produit de facteurs premiers :")}`,
          `${green("Théorème fondamental :")} Tout entier naturel $n \\ge 2$ admet une **décomposition unique** (à l'ordre des facteurs près) en produit de facteurs premiers : $n = p_1^{\\alpha_1} \\times p_2^{\\alpha_2} \\times \\dots \\times p_r^{\\alpha_r}$.\n` +
            `${green("Exemples :")} $30 = 2 \\times 3 \\times 5$ ; $360 = 2^3 \\times 3^2 \\times 5$ ; $540 = 2^2 \\times 3^3 \\times 5$.\n` +
            "• *Application aux carrés parfaits :* Un entier $\\ge 2$ est un carré parfait ssi tous les exposants de sa décomposition en facteurs premiers sont pairs (pour $360\\times k$, le plus petit $k$ est $2\\times 5 = 10$).",
        ].join("<br><br>"),
        notes:
          "Pièges fréquents : $1$ n'est pas un nombre premier ; $2$ est le seul nombre premier pair. Pour tester la primalité de $n$, s'arrêter dès que $p^2 > n$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Trouver tous les diviseurs communs de $36$ et $84$ puis les premiers multiples communs de $12$ et $15$",
          tissageEnseignant:
            "- Définir le $\\text{PGCD}(a,b) = a\\wedge b$ et la notion de nombres premiers entre eux ($a\\wedge b = 1$)\n- Définir le $\\text{PPCM}(a,b) = a\\vee b$ et énoncer les deux théorèmes par décomposition en facteurs premiers\n- Relier $\\text{PGCD}(a,b)\\times\\text{PPCM}(a,b) = a\\times b$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("V. PGCD – PPCM :")}\n${green("- 1) PGCD et entiers premiers entre eux :")}\n${green("- 2) PPCM et relation PGCD × PPCM = ab :")}`,
          evalEnseignant:
            "- Proposer les Applications 8 à 12 (calculs de PGCD/PPCM par diviseurs puis par décomposition et vérification d'entiers premiers entre eux)",
        }),
        tissageEvaluation: [
          `${red("Application 8 :")} Déterminer les diviseurs de $36$ et $84$, puis en déduire $\\text{PGCD}(36; 84)$.`,
          `${red("Application 9 :")} Décomposer en produit de facteurs premiers puis déterminer :\n` +
            "$\\text{PGCD}(180; 174) \\quad;\\quad \\text{PGCD}(156; 495) \\quad;\\quad \\text{PGCD}(840; 588)$.\n" +
            "En déduire l'écriture irréductible de la fraction $\\frac{588}{840}$.",
          `${red("Application 10 :")} 1) Montrer que $37$ et $8$ sont premiers entre eux.\n` +
            "2) Soit $n \\in \\mathbb{N}^*$. En supposant qu'un diviseur commun $d$ divise $n$ et $n+1$, montrer que $d \\mid 1$ et en déduire que $n$ et $n+1$ sont premiers entre eux.",
        ].join("<br><br>"),
        cours: [
          `${red("V. PGCD – PPCM :")}`,
          `${green("1) PGCD — a) Définition :")} Soient $a, b \\in \\mathbb{N}^*$. Le plus grand commun diviseur de $a$ et $b$ s'appelle le **PGCD** de $a$ et $b$ et se note **$\\text{PGCD}(a, b)$** ou **$a \\wedge b$**.\n` +
            `${green("Remarque :")} Comme $1$ est diviseur de tous les entiers, $\\text{PGCD}(a, b) \\ge 1$ et $\\text{PGCD}(a, b) \\le \\min(a, b)$.`,
          `${green("Théorème (Par décomposition) :")} Le $\\text{PGCD}(a, b)$ est le produit des facteurs premiers **communs** apparaissant à la fois dans la décomposition de $a$ et de $b$, affectés chacun de la **plus petite puissance**.\n` +
            `${green("Exemple :")} $a = 132 = 2^2 \\times 3 \\times 11$ et $b = 120 = 2^3 \\times 3 \\times 5$ $\\implies \\text{PGCD}(132, 120) = 2^2 \\times 3 = 12$.`,
          `${green("b) Nombres premiers entre eux — Théorème :")} Deux entiers $a, b \\in \\mathbb{N}^*$ sont **premiers entre eux** si et seulement si **$\\text{PGCD}(a, b) = 1$**.\n` +
            `${green("Exemple :")} $\\text{div}(37)=\\{1;37\\}$ et $\\text{div}(8)=\\{1;2;4;8\\}$, donc $\\text{PGCD}(37,8)=1$ : $37$ et $8$ sont premiers entre eux.`,
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 11 :")} En écrivant les premiers multiples non nuls de $12$ et de $15$, déterminer $\\text{PPCM}(12; 15)$.`,
              `${red("Application 12 :")} 1) Décomposer $45$ et $120$ en produit de facteurs premiers, puis en déduire $\\text{PGCD}(45; 120)$ et $\\text{PPCM}(45; 120)$.\n` +
                "2) Vérifier que $\\text{PGCD}(45; 120) \\times \\text{PPCM}(45; 120) = 45 \\times 120$.\n" +
                "3) Deux bus partent ensemble à $8\\text{ h }00$ ; l'un revient toutes les $45\\text{ min}$, l'autre toutes les $120\\text{ min}$. À quelle heure se retrouveront-ils de nouveau ensemble au départ ?",
            ].join("<br><br>"),
            cours: [
              `${green("2) PPCM — Définition :")} Soient $a, b \\in \\mathbb{N}^*$. Le plus petit commun multiple **non nul** de $a$ et $b$ s'appelle le **PPCM** de $a$ et $b$ et se note **$\\text{PPCM}(a, b)$** ou **$a \\vee b$**.`,
              `${green("Théorème (Par décomposition) :")} Le $\\text{PPCM}(a, b)$ est le produit des facteurs premiers **communs et non communs** apparaissant dans la décomposition de $a$ ou de $b$, affectés chacun de la **plus grande puissance**.\n` +
                `${green("Exemple :")} Avec $132 = 2^2 \\times 3 \\times 11$ et $120 = 2^3 \\times 3 \\times 5$ :\n` +
                "$\\text{PPCM}(132, 120) = 2^3 \\times 3 \\times 5 \\times 11 = 1320$.",
              `${green("Propriétés fondamentales :")}\n` +
                "• Pour tous $a, b \\in \\mathbb{N}^*$ : **$\\text{PGCD}(a, b) \\times \\text{PPCM}(a, b) = a \\times b$**.\n" +
                "• Si $a$ et $b$ sont premiers entre eux ($a \\wedge b = 1$), alors **$\\text{PPCM}(a, b) = a \\times b$**.\n" +
                "• Si $a$ divise $b$, alors $\\text{PGCD}(a, b) = a$ et $\\text{PPCM}(a, b) = b$.",
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Arithmétique dans N »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Arithmétique dans N »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Arithmétique dans N »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 (Parité) :** Soit $n \\in \\mathbb{N}$. Étudier la parité de $A = 2n^2 + 6n + 9$, $B = n^2 - 5n + 4$ et $C = (-1)^n + (-1)^{n+1}$.\n" +
            "• **Exercice 2 (Primalité & décomposition) :** Tester si $197$ et $299$ sont premiers. Décomposer $1260$ et $1980$ puis trouver $\\text{PGCD}(1260; 1980)$ et $\\text{PPCM}(1260; 1980)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Montrer que pour tout $n \\in \\mathbb{N}$, $n(n+1)(n+2)$ est un multiple de $6$ (parité + disjonction modulo $3$ : $n=3k$, $3k+1$, $3k+2$).\n" +
            "• **Exercice 4 :** Déterminer tous les couples $(x; y) \\in \\mathbb{N}^2$ vérifiant $x^2 - y^2 = 21$ *(utiliser $(x-y)(x+y)=21$ et les diviseurs de $21$)*.\n" +
            "• **Exercice 5 :** Trouver tous les entiers naturels $n$ tels que $n + 3$ divise $2n + 11$ *(écrire $2n+11 = 2(n+3)+5$)*.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 6 :** Un artisan souhaite carreler une terrasse rectangulaire de $4{,}20\\text{ m}$ sur $3{,}30\\text{ m}$ avec des carreaux carrés de côté entier $c$ (en cm) sans aucune découpe. Quelle est la dimension maximale $c$ d'un carreau et combien en faudra-t-il au total ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S1-02 : Calcul vectoriel dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul vectoriel dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire et utiliser l'égalité, la somme et la multiplication d'un vecteur par un réel.\n- Exprimer et exploiter la colinéarité de deux vecteurs pour démontrer l'alignement de trois points et le parallélisme de deux droites.\n- Utiliser la caractérisation vectorielle du milieu d'un segment.",
    programContents:
      "- Égalité de deux vecteurs, vecteur nul, vecteur opposé.\n- Somme de deux vecteurs (règle du parallélogramme, relation de Chasles).\n- Multiplication d'un vecteur par un nombre réel, propriétés et vecteurs colinéaires.\n- Applications géométriques : milieu d'un segment, parallélogramme, alignement de trois points et parallélisme.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, renforcer l'usage systématique de la relation de Chasles dans les démonstrations vectorielles géométriques sans repère avant d'aborder la projection et l'étude analytique de la droite. Ne pas anticiper sur le barycentre (1ère Bac).",
    prerequisites: "- Translation et vecteurs (Collège 2AC et 3AC).",
    extensions: "- Projection dans le plan, droite dans le plan (TC), barycentre (1ère Bac).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quand deux vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont-ils égaux ?",
          tissageEnseignant:
            "- Consolider les caractéristiques d'un vecteur, l'égalité (parallélogramme) et le milieu\n- Réinvestir l'addition vectorielle (Chasles + parallélogramme) et la multiplication par un réel $k\\vec{u}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vecteurs et opérations dans le plan :")}\n${green("- 1) Définition, égalité et milieu :")}\n${green("- 2) Somme et relation de Chasles :")}\n${green("- 3) Produit d'un vecteur par un réel :")}`,
          evalEnseignant: "- Proposer des constructions géométriques et des réductions vectorielles par Chasles (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un parallélogramme de centre $O$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Parallélogramme ABCD, somme vectorielle AB + AD = AC et point P = 2AB - AD",
              xRange: [-1, 7],
              yRange: [-1.2, 3.6],
              ggbCommands: [
                "A=(0,0)",
                "B=(3,0)",
                "D=(1,2.2)",
                "C=(4,2.2)",
                "O=(2,1.1)",
                "Polygon(A,B,C,D)",
                "Segment(A,C)",
                "Segment(B,D)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(D,true)",
                "ShowLabel(O,true)",
              ],
            }) +
            "1) Construire les points $E$ et $F$ tels que $\\overrightarrow{AE} = \\overrightarrow{AB} + 2\\overrightarrow{AD}$ et $\\overrightarrow{BF} = -\\frac{1}{2}\\overrightarrow{BC}$.\n" +
            "2) Simplifier $\\vec{w} = 2\\overrightarrow{AB} - \\overrightarrow{CB} + \\overrightarrow{CA} - \\overrightarrow{DA}$.",
          `${red("Application 1 :")} Soit $ABC$ un triangle. Construire les points $M, N, P$ tels que : $\\overrightarrow{AM} = \\frac{3}{2}\\overrightarrow{AB}$, $\\overrightarrow{AN} = -2\\overrightarrow{AC}$ et $\\overrightarrow{AP} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels et opérations sur les vecteurs :")}`,
          `${green("1) Caractérisation et égalité :")}\n` +
            "Un vecteur non nul $\\overrightarrow{AB}$ est défini par sa **direction** (droite $(AB)$), son **sens** (de $A$ vers $B$) et sa **norme** (longueur $AB$).\n" +
            "• $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD$ est un parallélogramme (éventuellement aplati) $\\iff [AC]$ et $[BD]$ ont le même milieu.\n" +
            "• **Milieu :** $I$ est le milieu de $[AB] \\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\iff \\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB}$, c'est-à-dire pour tout point $M$ : $\\overrightarrow{MA}+\\overrightarrow{MB} = 2\\overrightarrow{MI}$.",
          `${green("2) Somme vectorielle et relation de Chasles :")}\n` +
            "• **Relation de Chasles :** Quels que soient $A, B, C$ : **$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$**.\n" +
            "• **Règle du parallélogramme :** $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC} \\iff ABCD$ parallélogramme.\n" +
            `${green("3) Multiplication par un réel $k\\in\\mathbb{R}$ :")} Le vecteur $k\\vec{u}$ ($k\\neq 0, \\vec{u}\\neq\\vec{0}$) a même direction que $\\vec{u}$, norme $|k|\\|\\vec{u}\\|$, même sens si $k>0$ et sens opposé si $k<0$.\n` +
            "• **Propriétés :** $(k+k')\\vec{u} = k\\vec{u}+k'\\vec{u}$ ; $k(\\vec{u}+\\vec{v}) = k\\vec{u}+k\\vec{v}$ ; $k(k'\\vec{u}) = (kk')\\vec{u}$ ; $k\\vec{u}=\\vec{0} \\iff k=0 \\text{ ou } \\vec{u}=\\vec{0}$.",
        ].join("<br><br>"),
        notes:
          "Piège classique : $ABCD$ parallélogramme équivaut à $\\overrightarrow{AB} = \\overrightarrow{DC}$ (et non $\\overrightarrow{CD}$). Penser à nommer les points dans l'ordre du pourtour.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment exprimer vectoriellement que $(AB) \\parallel (CD)$ ?",
          tissageEnseignant:
            "- Définir deux vecteurs colinéaires ($\\vec{v} = k\\vec{u}$) et démontrer la caractérisation du milieu et de la droite des milieux\n- Exploiter la colinéarité pour prouver l'alignement de 3 points et le parallélisme de deux droites",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Colinéarité de deux vecteurs :")}\n${green("- Définition et critères d'alignement et de parallélisme :")}\n${green("- Démonstrations types par relation de Chasles :")}`,
          evalEnseignant: "- Faire démontrer un alignement et un parallélisme à l'aide de combinaisons linéaires (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Application 2 (Démontrer un parallélisme) :")} Soit $ABC$ un triangle, $M$ et $N$ les points définis par $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = \\frac{1}{3}\\overrightarrow{AC}$.\n` +
            "Exprimer $\\overrightarrow{MN}$ en fonction de $\\overrightarrow{BC}$ via Chasles et en déduire que $(MN) \\parallel (BC)$ et $MN = \\frac{1}{3}BC$.",
          `${red("Application 3 (Démontrer un alignement) :")} Soit $ABC$ un triangle. On note $D$ et $E$ les points définis par $\\overrightarrow{AD} = 2\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AE} = \\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Alignement de A, E, D : AD = 3 AE dans un triangle ABC",
              xRange: [-0.8, 6.8],
              yRange: [-0.8, 3.4],
              ggbCommands: [
                "A=(0,0)",
                "B=(2.4,0)",
                "C=(1.2,2.4)",
                "E=(2,0.8)",
                "D=(6,2.4)",
                "Polygon(A,B,C)",
                "Line(A,D)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(E,true)",
                "ShowLabel(D,true)",
              ],
            }) +
            "1) Vérifier que $\\overrightarrow{AD} = 3\\overrightarrow{AE}$ en comparant les coefficients de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$.\n" +
            "2) En déduire que les points $A$, $E$ et $D$ sont alignés et que $E$ est situé au tiers du segment $[AD]$ à partir de $A$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Colinéarité de deux vecteurs et applications :")}`,
          `${green("Définition :")} Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s'il existe un réel $k \\in \\mathbb{R}$ tel que **$\\vec{v} = k\\vec{u}$** ou $\\vec{u} = k\\vec{v}$. *(Remarque : le vecteur nul $\\vec{0}$ est colinéaire à tout vecteur.)*`,
          `${green("Théorèmes géométriques fondamentaux :")}\n` +
            "• **Alignement :** Trois points $A, B, C$ sont **alignés** ssi les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont **colinéaires** (il existe un réel $k$ tel que $\\overrightarrow{AC} = k\\overrightarrow{AB}$).\n" +
            "• **Parallélisme :** Deux droites $(AB)$ et $(CD)$ ($A\\neq B, C\\neq D$) sont **parallèles** ssi $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont **colinéaires**.\n" +
            "• **Centre de gravité d'un triangle $ABC$ :** Si $A', B', C'$ sont les milieux respectifs de $[BC], [AC], [AB]$ et $G$ le centre de gravité, alors **$\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$** et **$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA'}$**.\n" +
            `${green("Démonstration (Droite des milieux) :")} Si $I$ milieu de $[AB]$ et $J$ milieu de $[AC]$, alors $\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ} = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{2}\\overrightarrow{AC} = \\frac{1}{2}\\overrightarrow{BC}$, donc $(IJ) \\parallel (BC)$ et $IJ = \\frac{1}{2}BC$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 2 : « Calcul vectoriel dans le plan »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Calcul vectoriel dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Calcul vectoriel dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier à l'aide de la relation de Chasles : $\\vec{u} = \\overrightarrow{AB} - \\overrightarrow{AC} + \\overrightarrow{DC} - \\overrightarrow{DB}$ et $\\vec{v} = 3\\overrightarrow{MA} - 2\\overrightarrow{MB} - \\overrightarrow{MC}$.\n" +
            "• **Exercice 2 :** Soit $ABCD$ un quadrilatère, $I$ et $J$ les milieux respectifs de $[AC]$ et $[BD]$. Démontrer que $\\overrightarrow{AB} + \\overrightarrow{CD} = 2\\overrightarrow{IJ}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Dans un triangle $ABC$, on définit $E$ et $F$ par $\\overrightarrow{AE} = \\frac{3}{2}\\overrightarrow{AB}$ et $\\overrightarrow{CF} = -\\frac{1}{2}\\overrightarrow{CB}$. Exprimer $\\overrightarrow{EC}$ et $\\overrightarrow{EF}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, puis montrer que $E, C, F$ sont alignés.\n" +
            "• **Exercice 4 :** $ABCD$ est un parallélogramme ; $M$ et $N$ vérifient $\\overrightarrow{AM} = 3\\overrightarrow{AD}$ et $\\overrightarrow{BN} = \\frac{3}{2}\\overrightarrow{AB}$. Montrer que $(CM) \\parallel (DN)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $ABC$ un triangle et $G$ son centre de gravité ($\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$). On définit $P$ et $Q$ par $\\overrightarrow{AP} = 2\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AQ} = \\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$. Montrer que $A, G, Q, P$ sont alignés et préciser la position de $G$ sur $[AP]$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S1-03 : La projection dans le plan (4h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "La projection dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire le projeté d'un point sur une droite $(D)$ parallèlement à une droite $(\\Delta)$ (et le projeté orthogonal).\n- Appliquer la conservation du coefficient de colinéarité, du milieu et du théorème de Thalès par projection.",
    programContents:
      "- Définition de la projection sur $(D)$ parallèlement à $(\\Delta)$ (points invariants).\n- Conservation du milieu et conservation du coefficient de colinéarité ($\\overrightarrow{CD} = k\\overrightarrow{AB} \\implies \\overrightarrow{C'D'} = k\\overrightarrow{A'B'}$).\n- Théorème de Thalès et sa réciproque formulés par projection.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, l'objectif principal de la projection (4h) est de relier le théorème de Thalès du collège aux propriétés vectorielles : conservation du milieu et conservation de la colinéarité ($\\overrightarrow{A'B'} = k\\overrightarrow{A'C'}$).",
    prerequisites: "- Calcul vectoriel dans le plan (TCS), théorème de Thalès (3AC).",
    extensions: "- Repère dans le plan (coordonnées comme projections sur les axes) et produit scalaire.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Que vaut l'image d'un point $M \\in (D)$ par une projection sur $(D)$ ?",
          tissageEnseignant:
            "- Définir la projection $p$ sur $(D)$ parallèlement à $(\\Delta)$ (et le cas particulier orthogonal $\\Delta \\perp D$)\n- Démontrer la conservation du milieu et du coefficient de colinéarité ($\\overrightarrow{CD}=k\\overrightarrow{AB} \\implies \\overrightarrow{C'D'}=k\\overrightarrow{A'B'}$)\n- Formuler le théorème de Thalès direct et réciproque avec la projection",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Projection sur une droite parallèlement à une direction :")}\n${red("II. Propriétés de conservation et théorème de Thalès :")}`,
          evalEnseignant: "- Proposer des constructions et des démonstrations vectorielles via projection (Applications 1, 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $I$ le milieu de $[BC]$ et $M$ le point tel que $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Projection sur (BC) parallèlement à (AC) et conservation de colinéarité",
              xRange: [-0.8, 5.5],
              yRange: [-0.8, 3.8],
              ggbCommands: [
                "A=(0,0)",
                "B=(4.5,0)",
                "C=(1.8,3.2)",
                "M=(1.5,0)",
                "Mp=(2.4,2.133)",
                "Polygon(A,B,C)",
                "Segment(M,Mp)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(M,true)",
                "ShowLabel(Mp,true)",
              ],
              animation: {
                slider: "k",
                min: 0.15,
                max: 0.85,
                step: 0.05,
                speed: 0.8,
                defaultValue: 0.33,
                autoPlay: true,
                description: "Faites varier k = AM/AB : le rapport BM'/BC = 1 - k est toujours conservé",
              },
            }) +
            "La parallèle à $(AC)$ passant par $M$ coupe $(BC)$ en $M'$.\n" +
            "1) Quel est le projeté de $A$, $B$, $M$ sur $(BC)$ parallèlement à $(AC)$ ?\n" +
            "2) En utilisant le théorème de Thalès, montrer que $\\overrightarrow{BM'} = \\frac{2}{3}\\overrightarrow{BC}$ et comparer avec $\\overrightarrow{BM} = \\frac{2}{3}\\overrightarrow{BA}$.",
          `${red("Application 1 :")} Soit $ABC$ un triangle et $I$ le milieu de $[BC]$. Soit $p$ la projection sur $(AC)$ parallèlement à $(BC)$.\n` +
            "Déterminer $p(A)$, $p(B)$, $p(C)$, $p(I)$ et en déduire la position de $p(I)$ sur $[AC]$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Projection sur une droite parallèlement à une direction :")}`,
          `${green("Définition :")} Soient $(D)$ et $(\\Delta)$ deux droites **sécantes**. Pour tout point $M$ du plan, la parallèle à $(\\Delta)$ passant par $M$ coupe $(D)$ en un unique point $M'$, appelé **projeté de $M$ sur $(D)$ parallèlement à $(\\Delta)$** (on note $p(M) = M'$).\n` +
            `${green("Cas particulier :")} Si $(\\Delta) \\perp (D)$, $p$ est la **projection orthogonale** sur $(D)$.\n` +
            `${green("Points invariants :")} $p(M) = M \\iff M \\in (D)$ (tous les points de $(D)$ sont fixes).`,
          `${red("II. Propriétés de conservation et théorème de Thalès :")}`,
          `${green("1) Conservation du milieu :")} Si $I$ est le milieu de $[AB]$, alors $I' = p(I)$ est le **milieu de $[A'B']$**.\n` +
            `${green("2) Conservation du coefficient de colinéarité :")} Si $\\overrightarrow{CD} = k\\overrightarrow{AB}$, alors **$\\overrightarrow{C'D'} = k\\overrightarrow{A'B'}$**.\n` +
            `${green("Remarque :")} Attention, la projection ne conserve pas les longueurs en général.\n` +
            `${green("3) Théorème de Thalès (par projection) :")} Sur deux sécantes $(D_1)$ et $(D_2)$ coupées par trois parallèles passant par $A, B, C$ sur $(D_1)$ et $A', B', C'$ sur $(D_2)$, si $\\overrightarrow{AC} = k\\overrightarrow{AB}$, alors $\\overrightarrow{A'C'} = k\\overrightarrow{A'B'}$ (conservation du rapport $\\frac{A'C'}{A'B'} = \\frac{AC}{AB}$).`,
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 1)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 1 — suite)",
        }),
        tissageEvaluation: [
              `${red("Application 2 :")} Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$.\n` +
                "Soit $M \\in [BC]$ et $N$ le point d'intersection de $(AM)$ et $(IJ)$.\n" +
                "À l'aide d'une projection bien choisie, montrer que $N$ est le milieu de $[AM]$.",
              `${red("Application 3 :")} Soit $ABCD$ un trapèze de bases $[AB]$ et $[CD]$ ($DC = 2AB$). Soient $E$ le point défini par $\\overrightarrow{AE} = \\frac{1}{3}\\overrightarrow{AD}$ et $F$ l'intersection de $(BC)$ avec la parallèle à $(AB)$ passant par $E$.\n` +
                "1) Exprimer $\\overrightarrow{BF}$ en fonction de $\\overrightarrow{BC}$ par projection.\n" +
                "2) En déduire l'expression de $\\overrightarrow{EF}$ en fonction de $\\overrightarrow{AB}$.",
            ].join("<br><br>"),
        cours: [
              `${green("Démonstration (Conservation de la colinéarité) :")} Soient $A, B, C, D$ projetés en $A', B', C', D'$ sur $(D)$ parallèlement à $(\\Delta)$ avec $\\overrightarrow{CD} = k\\overrightarrow{AB}$.\n` +
                "• Si $(AB) \\parallel (\\Delta)$, alors $A'=B'$ et comme $\\overrightarrow{CD}=k\\overrightarrow{AB}$, $(CD)\\parallel(\\Delta)$ d'où $C'=D'$ et $\\overrightarrow{C'D'} = \\vec{0} = k\\overrightarrow{A'B'}$.\n" +
                "• Sinon, $(AB)$ n'est pas parallèle à $(\\Delta)$ : par le théorème de Thalès sur les vecteurs directeurs, les projetés gardent le même rapport et le même sens : $\\overrightarrow{C'D'} = k\\overrightarrow{A'B'}$.",
              `${green("Méthode d'utilisation dans les démonstrations :")}\n` +
                "Pour démontrer un rapport vectoriel $\\overrightarrow{A'B'} = k\\overrightarrow{C'D'}$ ou qu'un point est milieu d'un segment :\n" +
                "1. Repérer la droite support $(D)$ contenant les points cherchés et les droites parallèles définissant la direction $(\\Delta)$.\n" +
                "2. Identifier le projeté de chaque point concerné.\n" +
                "3. Appliquer la conservation du milieu ou du coefficient de colinéarité $k$.",
            ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 3 : « La projection dans le plan »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 3 : « La projection dans le plan » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle et $G$ son centre de gravité. La parallèle à $(BC)$ passant par $G$ coupe $(AB)$ en $E$ et $(AC)$ en $F$. Montrer par projection que $\\overrightarrow{AE} = \\frac{2}{3}\\overrightarrow{AB}$ et $\\overrightarrow{AF} = \\frac{2}{3}\\overrightarrow{AC}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un parallélogramme de centre $O$ et $M$ le milieu de $[AB]$. La parallèle à $(BD)$ passant par $M$ coupe $(AC)$ en $P$. Montrer que $\\overrightarrow{AP} = \\frac{1}{4}\\overrightarrow{AC}$.\n" +
            "• **Exercice 3 :** Dans un triangle $ABC$, $E$ vérifie $\\overrightarrow{BE} = \\frac{1}{4}\\overrightarrow{BC}$. Les parallèles à $(AB)$ et $(AC)$ passant par $E$ coupent $(AC)$ en $P$ et $(AB)$ en $Q$. Exprimer $\\overrightarrow{AQ}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AP}$ en fonction de $\\overrightarrow{AC}$, puis montrer que $\\overrightarrow{PQ} = \\frac{3}{4}\\overrightarrow{AB} - \\frac{1}{4}\\overrightarrow{AC}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soient $ABCD$ un parallélogramme, $I$ le milieu de $[CD]$ et $E$ tel que $\\overrightarrow{AE} = \\frac{2}{3}\\overrightarrow{AI}$. En projetant sur $(AD)$ parallèlement à $(AB)$, montrer que $E \\in (BD)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S1-04 : Les ensembles de nombres (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les ensembles de nombres",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Distinguer les ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et leurs inclusions ($\\subset, \\not\\subset$).\n- Maîtriser le calcul algébrique dans $\\mathbb{R}$ : fractions, puissances à exposants négatifs, écriture scientifique, racines carrées et identités remarquables (y compris degré 3 : $(a\\pm b)^3$, $a^3\\pm b^3$).",
    programContents:
      "- Ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ : définitions et chaîne d'inclusion $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.\n- Opérations dans $\\mathbb{R}$, fractions et règles sur les puissances de $10$ / puissances entières.\n- Écriture scientifique d'un nombre décimal ; racines carrées ($\\sqrt{a^2}=|a|$) et quantités conjuguées.\n- Identités remarquables d'ordre $2$ et d'ordre $3$ : $(a\\pm b)^3$, $a^3 \\pm b^3$.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, faire manipuler la chaîne d'inclusion et justifier la nature d'un nombre (décimal $\\frac{a}{10^n}$ ou $\\frac{a}{2^p 5^q}$, rationnel $\\frac{a}{b}$, irrationnel comme $\\sqrt{2}$). Introduire les identités du 3ème degré sans excès technique.",
    prerequisites: "- Calcul littéral, racines carrées et puissances (3AC).",
    extensions: "- L'ordre dans $\\mathbb{R}$, polynômes, équations et fonctions.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre $\\frac{3}{4} = 0{,}75$ et $\\frac{1}{3} = 0{,}333\\dots$ ?",
          tissageEnseignant:
            "- Définir $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$, leurs sous-ensembles ($^*$, $_+$, $_-$) et la chaîne d'inclusion\n- Caractériser un nombre décimal ($\\frac{a}{10^n}$) et passer d'un développement décimal périodique à une fraction",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ensembles de nombres $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :")}\n${green("- Définitions, notations et inclusions :")}\n${green("- Écriture fractionnaire d'un rationnel périodique :")}`,
          evalEnseignant: "- Proposer des classements dans $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{D}\\subset\\mathbb{Q}\\subset\\mathbb{R}$ et des recherches du plus petit ensemble",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Effectuer $\\frac{7}{20}$ et $\\frac{5}{6}$ à la main. Lequel est un nombre décimal ?\n` +
            "2) On pose $x = 0{,}272727\\dots$ Calculer $100x - x$ et en déduire l'écriture de $x$ sous forme de fraction irréductible.",
          `${red("Application 1 :")} Pour chacun des nombres suivants, préciser le plus petit ensemble parmi $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ auquel il appartient :\n` +
            "$-\\frac{18}{3} \\quad;\\quad \\frac{7}{25} \\quad;\\quad \\frac{5}{12} \\quad;\\quad \\sqrt{16} - 9 \\quad;\\quad \\pi - 3{,}14 \\quad;\\quad \\frac{\\sqrt{12}}{\\sqrt{3}}$.",
          `${red("Application 2 :")} Compléter par $\\in, \\notin, \\subset$ ou $\\not\\subset$ :\n` +
            "$\\mathbb{Z} \\dots \\mathbb{Q} \\quad;\\quad -3 \\dots \\mathbb{D} \\quad;\\quad \\mathbb{D} \\dots \\mathbb{Z} \\quad;\\quad \\frac{1}{3} \\dots \\mathbb{D} \\quad;\\quad \\{0; -2; \\frac{4}{2}\\} \\dots \\mathbb{Z}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Les cinq ensembles fondamentaux de nombres :")}`,
          `${green("Définitions :")}\n` +
            "• **$\\mathbb{N} = \\{0; 1; 2; \\dots\\}$ :** entiers naturels.\n" +
            "• **$\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$ :** entiers relatifs.\n" +
            "• **$\\mathbb{D} = \\left\\{\\frac{a}{10^n} \\mid a \\in \\mathbb{Z},\\; n \\in \\mathbb{N}\\right\\}$ :** nombres décimaux *(fraction irréductible à dénominateur $2^p 5^q$)*.\n" +
            "• **$\\mathbb{Q} = \\left\\{\\frac{a}{b} \\mid a \\in \\mathbb{Z},\\; b \\in \\mathbb{Z}^*\\right\\}$ :** nombres rationnels *(développement décimal fini ou infini périodique)*.\n" +
            "• **$\\mathbb{R}$ :** nombres réels *(rationnels + irrationnels tels que $\\sqrt{2}, \\sqrt{3}, \\pi$)*.",
          `${green("Chaîne d'inclusion et remarques :")}\n` +
            "$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$\n" +
            "• L'astérisque $*$ prive de $0$ (ex. $\\mathbb{R}^* = \\mathbb{R}\\setminus\\{0\\}$), $+$ désigne les positifs ($\\mathbb{R}_+$) et $-$ les négatifs ($\\mathbb{R}_-$)." +
            ggbBlock({
              type: "numberline",
              title: "Exemples de nombres sur la droite réelle R",
              min: -3.5,
              max: 4,
              step: 1,
              points: [
                { value: -3, label: "-3 (Z)", color: "#dc2626" },
                { value: 0, label: "0 (N)", color: "#0f172a" },
                { value: 0.333, label: "1/3 (Q)", color: "#9333ea" },
                { value: 1.414, label: "√2 (R\\Q)", color: "#ea580c" },
                { value: 2.5, label: "2,5 (D)", color: "#15803d" },
                { value: 3.142, label: "π (R\\Q)", color: "#ea580c" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Pièges fréquents : $\\sqrt{x^2} = |x|$ (et non $x$) ; $\\frac{1}{3} \\notin \\mathbb{D}$ car le développement $0{,}333\\dots$ est infini ; $\\in$ s'utilise entre un élément et un ensemble, $\\subset$ entre deux ensembles.",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Que vaut $\\sqrt{(-5)^2}$ et combien vaut $(a+b)^2$ ?",
          tissageEnseignant:
            "- Réviser les opérations sur les fractions, puissances entières et écriture scientifique ($a\\times 10^n$)\n- Rappeler $\\sqrt{x^2} = |x|$ et la suppression de radicaux au dénominateur\n- Établir les identités remarquables du 3e degré : $(a\\pm b)^3$ et $a^3 \\pm b^3$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opérations dans $\\mathbb{R}$, puissances et racines :")}\n${red("III. Identités remarquables (degré 2 et degré 3) :")}`,
          evalEnseignant: "- Proposer des simplifications de puissances/radicaux et des factorisations du 3e degré (Applications 3 et 4)",
        }),
        tissageEvaluation: [`${red("Application 3 :")} 1) Simplifier $A = \\frac{10^{-4} \\times (2^3)^2 \\times 5^4}{4^2 \\times 10^2}$ et donner son écriture scientifique.\n` +
            "2) Calculer $B = \\sqrt{(\\sqrt{3} - 2)^2} + \\sqrt{(1 - \\sqrt{3})^2}$ et rendre rationnel le dénominateur de $C = \\frac{2}{\\sqrt{5}-\\sqrt{3}} - \\frac{1}{\\sqrt{3}+\\sqrt{2}}$."].join("<br><br>"),
        cours: [`${red("II. Puissances, écriture scientifique et racines carrées :")}`,
          `${green("1) Puissances ($a, b \\in \\mathbb{R}^*;\\; n, m \\in \\mathbb{Z}$) :")}\n` +
            "• $a^n \\cdot a^m = a^{n+m}$ ; $\\frac{a^n}{a^m} = a^{n-m}$ ; $(a^n)^m = a^{nm}$ ; $(ab)^n = a^n b^n$ ; $a^{-n} = \\frac{1}{a^n}$ ; $a^0 = 1$.\n" +
            "• **Écriture scientifique :** tout décimal non nul s'écrit $\\pm a \\times 10^p$ avec $1 \\le a < 10$ et $p \\in \\mathbb{Z}$.\n" +
            `${green("2) Racines carrées ($a, b \\ge 0$) :")} $\\sqrt{a\\cdot b} = \\sqrt{a}\\sqrt{b}$ ; $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($b>0$) ; et pour tout $x \\in \\mathbb{R}$, **$\\sqrt{x^2} = |x|$** *(jamais $x$ tout court !)*.\n` +
            "• Quantité conjuguée : $(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b}) = a - b$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 4 :")} 1) Développer $(2x - 1)^3$ et $(x + 3)^3$.\n` +
            "2) Factoriser $x^3 - 8$, $8x^3 + 27$ et $a^3 - b^3 - (a - b)$."].join("<br><br>"),
        cours: [`${red("III. Identités remarquables (ordres 2 et 3) :")}`,
          `${green("Formules à connaître par cœur ($a, b \\in \\mathbb{R}$) :")}\n` +
            "• $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ ; $\\qquad a^2 - b^2 = (a - b)(a + b)$.\n" +
            "• **$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$** ; $\\qquad$ **$(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$**.\n" +
            "• **$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$** ; $\\qquad$ **$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$**."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 4 : « Les ensembles de nombres »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Les ensembles de nombres »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Les ensembles de nombres »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Trouver le développement fractionnaire irréductible de $x = 1{,}353535\\dots$ et $y = 2{,}1444\\dots$, et dire si $z = \\frac{21}{28}$ appartient à $\\mathbb{D}$.\n" +
            "• **Exercice 2 :** Simplifier $E = \\frac{(-a^2 b)^3 \\times (a^{-1}b^2)^2}{a^3 b^{-2}}$ ($a, b \\in \\mathbb{R}^*$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Montrer que $A = \\sqrt{7 + 4\\sqrt{3}} + \\sqrt{7 - 4\\sqrt{3}}$ est un entier naturel *(écrire $7\\pm 4\\sqrt{3} = (2\\pm\\sqrt{3})^2$)*.\n" +
            "• **Exercice 4 :** Calculer $S = \\frac{1}{1+\\sqrt{2}} + \\frac{1}{\\sqrt{2}+\\sqrt{3}} + \\dots + \\frac{1}{\\sqrt{99}+\\sqrt{100}}$ par télescopage.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soient $a, b \\in \\mathbb{R}$ tels que $a + b = 3$ et $ab = 1$. Calculer $a^2 + b^2$, puis $a^3 + b^3$ et $\\frac{1}{a^3} + \\frac{1}{b^3}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
