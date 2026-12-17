import type {
  SuperieurLessonResource,
} from "./mpsi-foundations";

export interface SuperieurModuleResource {
  module: {
    name: string;
    slug: string;
    description: string;
  };
  lessons: SuperieurLessonResource[];
}

export const MPSI_EXTENDED_MODULES: SuperieurModuleResource[] = [
  {
    module: {
      name: "Analyse 2 : Limites, continuité et étude des fonctions",
      slug: "mpsi-analyse-limites-continuite",
      description:
        "Limites, continuité, dérivation, convexité, comparaisons et développements limités.",
    },
    lessons: [
      {
        slug: "mpsi-limites-continuite-derivee-convexite",
        title: "Limites, continuité, dérivation et convexité",
        category: "Analyse",
        order: 1,
        content: String.raw`# Limites, continuité, dérivation et convexité

## 1. Limites de fonctions

La limite de $f(x)$ lorsque $x$ tend vers $a$ décrit le comportement de $f$ pour des $x$ proches de $a$, sans imposer que $f(a)$ soit défini. Par exemple, $\lim_{x\to0}\frac{\sin x}{x}=1$, bien que le quotient ne soit pas défini en $0$.

Les limites se calculent par opérations algébriques lorsque les formes obtenues sont déterminées. Face à une forme indéterminée ($0/0$, $\infty/\infty$, $\infty-\infty$), il faut transformer l'expression, factoriser le terme dominant, utiliser un équivalent ou appliquer un théorème adapté.

### Comparaison et gendarmes

Si $f(x)\leq g(x)\leq h(x)$ au voisinage de $a$ et si $f$ et $h$ tendent vers la même limite $\ell$, alors $g$ tend vers $\ell$. Si $f(x)\leq g(x)$ et $f(x)\to+\infty$, alors $g(x)\to+\infty$.

Un équivalent $f(x)\sim g(x)$ signifie $f(x)/g(x)\to1$. Il est particulièrement utile dans les produits et quotients ; dans une différence, remplacer séparément des termes par des équivalents peut faire perdre les termes dominants et doit être justifié.

## 2. Continuité et théorèmes globaux

$f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$. Les sommes, produits et compositions de fonctions continues sont continues sur leurs domaines.

### Théorème des valeurs intermédiaires

Si $f$ est continue sur $[a,b]$, toute valeur comprise entre $f(a)$ et $f(b)$ est atteinte. En particulier, si $f(a)f(b)<0$, l'équation $f(x)=0$ possède une solution dans $]a,b[$.

Si, de plus, $f$ est strictement monotone sur $[a,b]$, cette solution est unique. Une preuve d'existence par changement de signe ne donne pas l'unicité sans hypothèse supplémentaire.

### Théorème des bornes atteintes

Toute fonction continue sur un segment $[a,b]$ est bornée et atteint ses bornes. Le domaine compact est essentiel : une fonction continue sur un intervalle ouvert n'atteint pas nécessairement son supremum.

## 3. Dérivation et accroissements finis

$f$ est dérivable en $a$ si le taux d'accroissement

$$
\frac{f(a+h)-f(a)}h
$$

admet une limite finie lorsque $h\to0$. Cette limite $f'(a)$ est le coefficient directeur de la tangente au graphe.

Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, le théorème des accroissements finis donne un $c\in]a,b[$ tel que

$$
f(b)-f(a)=f'(c)(b-a).
$$

En particulier, si $|f'|\leq M$ sur l'intervalle, alors $|f(b)-f(a)|\leq M|b-a|$.

### Rolle

Si $f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a)=f(b)$, il existe $c\in]a,b[$ tel que $f'(c)=0$. Le théorème de Rolle est un cas particulier du théorème des accroissements finis.

## 4. Convexité

Une fonction $f$ est convexe sur un intervalle si, pour tous $x,y$ de cet intervalle et tout $t\in[0,1]$,

$$
f((1-t)x+ty)\leq(1-t)f(x)+tf(y).
$$

Géométriquement, la corde joignant deux points du graphe est au-dessus du graphe.

Si $f$ est deux fois dérivable, $f$ est convexe si et seulement si $f''\geq0$. Si $f'$ existe, la convexité équivaut aussi à la croissance de $f'$.

Pour une fonction convexe dérivable, le graphe se situe au-dessus de chacune de ses tangentes :

$$
f(x)\geq f(a)+f'(a)(x-a).
$$


## 5. Exemples rédigés

### Existence et unicité d'une racine

La fonction $f(x)=x^3+x-1$ est continue sur $[0,1]$, et $f(0)=-1$, $f(1)=1$. Le TVI assure l'existence d'une racine dans $]0,1[$. Comme $f'(x)=3x^2+1>0$, $f$ est strictement croissante ; cette racine est unique.

### Inégalité par convexité

Pour tout $x\in\mathbb R$, la fonction exponentielle vérifie $f''(x)=e^x>0$, donc elle est convexe. Sa tangente en $0$ est $y=1+x$. Ainsi $e^x\geq1+x$ pour tout réel $x$.

## À retenir

- Séparer les hypothèses d'existence (continuité, TVI) de celles d'unicité (monotonie).
- Vérifier les hypothèses de bord du théorème des accroissements finis.
- Pour la convexité d'une fonction $C^2$, étudier le signe de $f''$.
- Un équivalent s'emploie sans précaution dans les produits et quotients, mais pas automatiquement dans les différences.`,
        exercises: [
          {
            slug: "mpsi-limites-exercice-racine-unicite",
            title: "Existence et unicité par le TVI",
            problem: String.raw`Soit $f:[0,1]\to\mathbb R$ définie par $f(x)=x^3+x-1$.

1. Montrer que l'équation $f(x)=0$ a au moins une solution dans $]0,1[$.
2. Montrer qu'elle n'a qu'une seule solution.
3. Donner un encadrement de largeur $1/10$ de cette solution.`,
            solution: String.raw`1. $f$ est un polynôme, donc continue. On a $f(0)=-1<0$ et $f(1)=1>0$. Le théorème des valeurs intermédiaires assure l'existence d'un $c\in]0,1[$ tel que $f(c)=0$.

2. $f'(x)=3x^2+1>0$ sur $[0,1]$. Ainsi $f$ est strictement croissante, donc ne peut s'annuler qu'une seule fois.

3. $f(0.6)=0.216+0.6-1=-0.184<0$ et $f(0.7)=0.343+0.7-1=0.043>0$. Par croissance et le TVI, l'unique racine appartient à $]0.6,0.7[$.`,
          },
          {
            slug: "mpsi-derivee-exercice-inegalite-exponentielle",
            title: "Tangente et inégalité exponentielle",
            problem: String.raw`On pose $g(x)=e^x-1-x$.

1. Étudier les variations de $g$.
2. En déduire que $e^x\geq1+x$ pour tout $x\in\mathbb R$.
3. Déterminer le cas d'égalité.`,
            solution: String.raw`1. $g'(x)=e^x-1$. Cette dérivée est négative si $x<0$, nulle en $0$, positive si $x>0$. Ainsi $g$ décroît jusqu'à $0$, puis croît à partir de $0$.

2. Le minimum global est $g(0)=0$. Donc $g(x)\geq0$, ce qui équivaut à $e^x\geq1+x$.

3. Le minimum est atteint uniquement en $x=0$. L'égalité a donc lieu exactement pour $x=0$.`,
          },
          {
            slug: "mpsi-convexite-exercice-inégalité-logarithme",
            title: "Convexité du logarithme et inégalité",
            problem: String.raw`1. Étudier la convexité de $f(x)=-\ln x$ sur $]0,+\infty[$.
2. Utiliser une tangente bien choisie pour démontrer $\ln x\leq x-1$ pour tout $x>0$.
3. Préciser le cas d'égalité.`,
            solution: String.raw`1. $f'(x)=-1/x$ et $f''(x)=1/x^2>0$. La fonction $f$ est strictement convexe.

2. La tangente à $f$ en $1$ a pour équation $y=f(1)+f'(1)(x-1)=1-x$. La convexité donne $-\ln x\geq1-x$. En multipliant par $-1$, on obtient $\ln x\leq x-1$.

3. La stricte convexité implique que la tangente touche le graphe uniquement en son point de tangence. L'égalité a donc lieu si et seulement si $x=1$.`,
          },
        ],
      },
      {
        slug: "mpsi-comparaison-developpements-limites",
        title: "Comparaison asymptotique et développements limités",
        category: "Analyse",
        order: 2,
        content: String.raw`# Comparaison asymptotique et développements limités

## 1. Notations de comparaison

Dans un voisinage de $a$ (ou lorsque $n\to+\infty$), avec $g$ non nulle à partir d'un certain rang :

- $f=o(g)$ signifie $f/g\to0$ ;
- $f=O(g)$ signifie que $|f/g|$ reste borné ;
- $f\sim g$ signifie $f/g\to1$.

On peut aussi écrire $f=o(1)$ pour exprimer que $f\to0$. Une relation de comparaison doit toujours préciser le point ou le régime considéré.

Les équivalents sont compatibles avec les produits et quotients. Si $f\sim g$, alors $f-g=o(g)$. En revanche, additionner deux équivalents n'est pas sûr lorsque leurs termes principaux s'annulent.

## 2. Échelles usuelles

Quand $x\to0$, pour $\alpha>0$, $x^\alpha\to0$ et $x^\alpha|\ln x|\to0$. Quand $x\to+\infty$, $\ln x=o(x^\alpha)$ pour $\alpha>0$, et $x^\alpha=o(e^x)$.

Pour les suites, à base $q>1$ et exposant $\alpha>0$, $n^\alpha=o(q^n)$ ; et $q^n=o(n!)$.

Ces comparaisons permettent de repérer le terme dominant dans une somme ou un quotient.

## 3. Développement limité

Un développement limité à l'ordre $n$ en $0$ s'écrit

$$
f(x)=a_0+a_1x+\cdots+a_nx^n+o(x^n).
$$

Le polynôme est unique. À l'ordre $n$, on peut additionner et multiplier des DL en tronquant tous les termes de degré supérieur à $n$. On peut composer des DL si la limite intérieure est bien le centre du développement et si le reste garde l'ordre attendu.

DL usuels au voisinage de $0$ :

$$
e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3),
$$


$$
\sin x=x-\frac{x^3}{6}+o(x^3),\qquad \cos x=1-\frac{x^2}{2}+o(x^2),
$$


$$
\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}+o(x^3),
$$


$$
\frac1{1-x}=1+x+x^2+\cdots+x^n+o(x^n).
$$


Pour une fonction suffisamment dérivable, la formule de Taylor-Young donne

$$
f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n).
$$


## 4. Applications des DL

Un DL peut servir à :

- calculer une limite après factorisation du premier terme non nul ;
- déterminer une tangente et la position locale de la courbe ;
- repérer un extremum : si $f(a+h)-f(a)$ a un premier terme non nul de degré pair, son signe donne la nature locale de l'extremum ;
- obtenir un équivalent, en conservant le premier terme non nul.

**Exemple.** Comme $\cos x=1-x^2/2+o(x^2)$,

$$
\frac{1-\cos x}{x^2}\longrightarrow\frac12.
$$


## 5. Exemple rédigé

Calculons $\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$. Le DL donne $\ln(1+x)-x=-x^2/2+o(x^2)$. En divisant par $x^2$, on obtient une limite égale à $-1/2$.

## À retenir

- Garder assez de termes pour ne pas diviser un reste trop grossier.
- Après annulation des premiers termes, recalculer l'ordre du reste.
- Pour un équivalent dans une différence, examiner la différence elle-même plutôt que soustraire des équivalents sans justification.
- Les DL sont locaux ; un DL en $0$ ne décrit pas le comportement à l'infini.`,
        exercises: [
          {
            slug: "mpsi-dl-exercice-limite-logarithme",
            title: "Limite par développement limité",
            problem: String.raw`Calculer les limites suivantes :

1. $\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$ ;
2. $\lim_{x\to0}\frac{e^x-1-x}{x^2}$ ;
3. $\lim_{x\to0}\frac{\sin x-x}{x^3}$.`,
            solution: String.raw`1. $\ln(1+x)=x-\frac{x^2}{2}+o(x^2)$, donc le quotient tend vers $-\frac12$.

2. $e^x=1+x+\frac{x^2}{2}+o(x^2)$, donc le quotient tend vers $\frac12$.

3. $\sin x=x-\frac{x^3}{6}+o(x^3)$, donc le quotient tend vers $-\frac16$.`,
          },
          {
            slug: "mpsi-comparaison-exercice-terme-dominant",
            title: "Terme dominant à l'infini",
            problem: String.raw`Soit $f(x)=3x^2-5x+7$.

1. Déterminer un équivalent simple de $f(x)$ lorsque $x\to+\infty$.
2. Calculer $\lim_{x\to+\infty}f(x)/x^2$.
3. Calculer $\lim_{x\to+\infty}\frac{f(x)}{e^x}$.`,
            solution: String.raw`1. En factorisant par $x^2$, $f(x)=x^2(3-5/x+7/x^2)$. Le facteur entre parenthèses tend vers $3$, donc $f(x)\sim3x^2$.

2. $\frac{f(x)}{x^2}=3-\frac5x+\frac7{x^2}\to3$.

3. Un polynôme est négligeable devant l'exponentielle : $x^2/e^x\to0$, et les termes de degré inférieur le sont également. Donc $f(x)/e^x\to0$.`,
          },
          {
            slug: "mpsi-dl-exercice-position-courbe-tangente",
            title: "Position locale par rapport à la tangente",
            problem: String.raw`Soit $f(x)=\cos x$. Au voisinage de $0$ :

1. Donner le DL de $f$ à l'ordre $4$.
2. Déterminer l'équation de la tangente en $0$.
3. Comparer localement le graphe et sa tangente pour $x\neq0$ proche de $0$.`,
            solution: String.raw`1. Le développement est $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$.

2. $f(0)=1$ et $f'(0)=0$, donc la tangente est la droite $y=1$.

3. $\cos x-1=-x^2/2+o(x^2)$. Pour $x\neq0$ assez proche de $0$, le terme dominant est négatif, donc $\cos x<1$ : la courbe est sous sa tangente.`,
          },
        ],
      },
      {
        slug: "mpsi-fonctions-usuelles-trigonometrie",
        title: "Fonctions usuelles, trigonométrie et fonctions hyperboliques",
        category: "Analyse",
        order: 3,
        content: String.raw`# Fonctions usuelles, trigonométrie et fonctions hyperboliques

## 1. Exponentielle et logarithme

L'exponentielle est l'unique fonction dérivable vérifiant $f'=f$ et $f(0)=1$. Elle est strictement croissante, positive, et vérifie $e^{x+y}=e^xe^y$. Elle est bijective de $\mathbb R$ sur $]0,+\infty[$.

Le logarithme népérien est sa réciproque, définie sur $]0,+\infty[$. Il vérifie $\ln(ab)=\ln a+\ln b$, $\ln(a/b)=\ln a-\ln b$, $(\ln x)'=1/x$, et $\ln(e^x)=x$.

## 2. Fonctions trigonométriques et réciproques

Les fonctions $\sin$ et $\cos$ sont $2\pi$-périodiques et vérifient $\sin^2x+\cos^2x=1$. La tangente $\tan x=\sin x/\cos x$ est définie lorsque $\cos x\neq0$, de période $\pi$.

Les fonctions réciproques $\arcsin$, $\arccos$ et $\arctan$ sont définies en restreignant d'abord les fonctions trigonométriques à des intervalles où elles sont bijectives :

- $\arcsin:[-1,1]\to[-\pi/2,\pi/2]$ ;
- $\arccos:[-1,1]\to[0,\pi]$ ;
- $\arctan:\mathbb R\to]-\pi/2,\pi/2[$.

Les formules $\sin(\arcsin x)=x$ et $\arctan(\tan x)=x$ ne sont valides que lorsque les domaines et intervalles de branche sont respectés.

## 3. Fonctions hyperboliques

On définit

$$
\cosh x=\frac{e^x+e^{-x}}2,\qquad \sinh x=\frac{e^x-e^{-x}}2,\qquad \tanh x=\frac{\sinh x}{\cosh x}.
$$

Alors $\cosh^2x-\sinh^2x=1$, $(\cosh)'=\sinh$ et $(\sinh)'=\cosh$. La fonction $\cosh$ est paire et $\sinh$ est impaire.

## 4. Méthode d'étude d'une fonction usuelle composée

Pour $f(x)=\ln(1+\sin x)$, commencer par imposer $1+\sin x>0$, puis étudier les points où l'argument s'annule, la périodicité, et enfin la dérivée $f'(x)=\cos x/(1+\sin x)$ sur le domaine. Une formule de dérivée ne remplace jamais l'étude préalable du domaine.

## Exemple rédigé

Résolvons $\cos x=1/2$ sur $[0,2\pi[$. Le cosinus vaut $1/2$ aux angles de référence $\pi/3$ et $2\pi-\pi/3=5\pi/3$. Les solutions sont donc $\pi/3$ et $5\pi/3$.

## À retenir

- Toujours donner le domaine d'une composée avant ses variations.
- Les fonctions trigonométriques inverses sont définies sur des branches précises.
- Les fonctions hyperboliques s'expriment à l'aide de l'exponentielle et ne sont pas circulaires.`,
        exercises: [
          {
            slug: "mpsi-fonctions-exercice-logarithme-domaine",
            title: "Domaine et dérivée d'une composée",
            problem: String.raw`Soit $f(x)=\ln(1+\sin x)$.

1. Déterminer le domaine de définition.
2. Calculer $f'(x)$ sur ce domaine.
3. Étudier le comportement de $f$ lorsque $x\to-\pi/2$ à l'intérieur du domaine.`,
            solution: String.raw`1. Il faut $1+\sin x>0$, soit $\sin x>-1$. Les seuls points exclus sont $x=-\pi/2+2k\pi$, $k\in\mathbb Z$. Le domaine est $\mathbb R\setminus\{-\pi/2+2k\pi:k\in\mathbb Z\}$.

2. Sur le domaine, $f'(x)=\cos x/(1+\sin x)$.

3. Posons $x=-\pi/2+h$ avec $h\to0$. Alors $1+\sin x=1-\cos h\sim h^2/2$, donc $\ln(1+\sin x)\sim \ln(h^2/2)\to-\infty$.`,
          },
          {
            slug: "mpsi-trig-exercice-equation-cosinus",
            title: "Équation trigonométrique",
            problem: String.raw`Résoudre dans $[0,2\pi[$ l'équation $\cos(2x)=0$.`,
            solution: String.raw`$\cos(2x)=0$ équivaut à $2x=\pi/2+k\pi$, donc $x=\pi/4+k\pi/2$. En imposant $0\leq x<2\pi$, on obtient

$$
x\in\left\{\frac\pi4,\frac{3\pi}4,\frac{5\pi}4,\frac{7\pi}4\right\}.
$$

`,
          },
          {
            slug: "mpsi-hyperboliques-exercice-identite",
            title: "Identité hyperbolique",
            problem: String.raw`À partir des définitions par exponentielles :

1. Vérifier que $\cosh^2x-\sinh^2x=1$.
2. Calculer $\cosh(2x)$ et $\sinh(2x)$.
3. Déterminer le signe de $\cosh x-1$.`,
            solution: String.raw`1. En posant $a=e^x$ et $a^{-1}=e^{-x}$,

$$
\cosh^2x-\sinh^2x=\frac{(a+a^{-1})^2-(a-a^{-1})^2}{4}=1.
$$


2. Les formules d'addition ou le développement donnent $\cosh(2x)=\cosh^2x+\sinh^2x$ et $\sinh(2x)=2\sinh x\cosh x$.

3. $\cosh x-1=(e^{x/2}-e^{-x/2})^2/2\geq0$. L'égalité a lieu si et seulement si $x=0$.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Algèbre générale : Arithmétique, complexes et polynômes",
      slug: "mpsi-algebre-arithmetique-complexes",
      description:
        "Divisibilité, congruences, nombres complexes, structures algébriques et polynômes.",
    },
    lessons: [
      {
        slug: "mpsi-arithmetique-bezout-congruences",
        title: "Arithmétique dans les entiers : Bézout et congruences",
        category: "Algèbre",
        order: 1,
        content: String.raw`# Arithmétique dans les entiers : Bézout et congruences

## 1. Divisibilité et PGCD

Pour $a,b\in\mathbb Z$, $a$ divise $b$ s'il existe $k\in\mathbb Z$ tel que $b=ak$. Si $a$ et $b$ ne sont pas tous deux nuls, leur PGCD $d$ est le plus grand entier positif qui les divise.

L'algorithme d'Euclide repose sur

$$
\gcd(a,b)=\gcd(b,a-qb),
$$

pour tout entier $q$. En répétant les divisions euclidiennes, on atteint un reste nul ; le dernier reste non nul est le PGCD.

## 2. Identité de Bézout

Pour $a,b\in\mathbb Z$ non tous deux nuls, il existe $u,v\in\mathbb Z$ tels que

$$
au+bv=\gcd(a,b).
$$

Les entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe $u,v$ tels que $au+bv=1$.

L'identité de Bézout permet de résoudre une équation diophantienne $ax+by=c$. Elle admet des solutions entières si et seulement si $\gcd(a,b)$ divise $c$.

## 3. Congruences

Pour $m\geq1$, $a\equiv b\pmod m$ signifie que $m$ divise $a-b$. Les congruences sont compatibles avec l'addition et la multiplication. On peut simplifier par $c$ dans $ac\equiv bc\pmod m$ si et seulement si $c$ est inversible modulo $m$, c'est-à-dire $\gcd(c,m)=1$.

Si $\gcd(a,m)=1$, Bézout donne un inverse $a^{-1}$ modulo $m$. L'équation $ax\equiv b\pmod m$ possède alors une unique solution modulo $m$.

## 4. Exemple rédigé

Résolvons $14x+21y=7$. Le PGCD de $14$ et $21$ vaut $7$, qui divise le second membre : il existe des solutions. En divisant par $7$, on obtient $2x+3y=1$. Une solution particulière est $(x,y)=(-1,1)$. Les solutions sont alors

$$
x=-1+3k,\qquad y=1-2k,\qquad k\in\mathbb Z.
$$


## À retenir

- Vérifier la condition de divisibilité par le PGCD avant de résoudre une équation diophantienne.
- Une congruence se simplifie par un facteur uniquement s'il est premier avec le module.
- L'algorithme d'Euclide étendu fournit explicitement les coefficients de Bézout.`,
        exercises: [
          {
            slug: "mpsi-arithmetique-exercice-bezout",
            title: "Calcul du PGCD et coefficients de Bézout",
            problem: String.raw`1. Calculer $\gcd(84,30)$ par l'algorithme d'Euclide.
2. Écrire $6$ comme combinaison linéaire de $84$ et $30$.
3. Résoudre $84x+30y=6$ dans $\mathbb Z^2$.`,
            solution: String.raw`1. $84=2\cdot30+24$, $30=1\cdot24+6$, $24=4\cdot6$. Donc $\gcd(84,30)=6$.

2. En remontant, $6=30-24=30-(84-2\cdot30)=3\cdot30-84$.

3. Une solution particulière est $(x_0,y_0)=(-1,3)$. En divisant l'équation par $6$, on a $14x+5y=1$. Les solutions sont $x=-1+5k$, $y=3-14k$, pour $k\in\mathbb Z$.`,
          },
          {
            slug: "mpsi-arithmetique-exercice-congruence",
            title: "Équation de congruence",
            problem: String.raw`Résoudre $7x\equiv 5\pmod{12}$.

1. Vérifier que $7$ est inversible modulo $12$.
2. Déterminer une solution modulo $12$.
3. Donner toutes les solutions entières.`,
            solution: String.raw`1. $\gcd(7,12)=1$, donc $7$ est inversible modulo $12$.

2. Comme $7\cdot7=49\equiv1\pmod{12}$, l'inverse de $7$ modulo $12$ est $7$. En multipliant l'équation par $7$, $x\equiv35\equiv11\pmod{12}$.

3. Toutes les solutions sont $x=11+12k$, où $k\in\mathbb Z$.`,
          },
          {
            slug: "mpsi-arithmetique-exercice-equation-diophantienne",
            title: "Équation diophantienne linéaire",
            problem: String.raw`Déterminer les couples $(x,y)\in\mathbb Z^2$ tels que $18x+12y=6$.`,
            solution: String.raw`On a $\gcd(18,12)=6$, qui divise le second membre : des solutions existent. En divisant par $6$, l'équation devient $3x+2y=1$. Le couple $(1,-1)$ est une solution particulière. Les solutions de $3x+2y=1$ sont donc

$$
x=1+2k,\qquad y=-1-3k,\qquad k\in\mathbb Z.
$$

La substitution confirme $18(1+2k)+12(-1-3k)=6$.`,
          },
        ],
      },
      {
        slug: "mpsi-nombres-complexes-trigonometrie",
        title: "Nombres complexes, trigonométrie et géométrie",
        category: "Algèbre",
        order: 2,
        content: String.raw`# Nombres complexes, trigonométrie et géométrie

## 1. Formes algébrique et conjuguée

Un nombre complexe s'écrit $z=x+iy$, avec $x,y\in\mathbb R$ et $i^2=-1$. Sa partie réelle est $x$, sa partie imaginaire est $y$, son conjugué est $\overline z=x-iy$ et son module est $|z|=\sqrt{x^2+y^2}$.

On a $z\overline z=|z|^2$, $|zw|=|z||w|$ et, pour $w\neq0$,

$$
\frac zw=\frac{z\overline w}{|w|^2}.
$$


## 2. Forme trigonométrique et exponentielle

Tout complexe non nul admet une écriture

$$
z=r(\cos\theta+i\sin\theta)=re^{i\theta},\qquad r=|z|>0,
$$

où $\theta$ est un argument défini modulo $2\pi$. La formule de Moivre donne

$$
\bigl(re^{i\theta}\bigr)^n=r^ne^{in\theta},\qquad n\in\mathbb Z.
$$


Les racines $n$-ièmes de $re^{i\theta}$, pour $r>0$, sont

$$
r^{1/n}e^{i(\theta+2k\pi)/n},\qquad k=0,\ldots,n-1.
$$


## 3. Trigonométrie complexe

Les formules d'Euler sont

$$
\cos x=\frac{e^{ix}+e^{-ix}}2,\qquad \sin x=\frac{e^{ix}-e^{-ix}}{2i}.
$$

Elles donnent les formules d'addition, les expressions de $\cos(nx)$ et $\sin(nx)$, et facilitent le calcul de sommes trigonométriques.

## 4. Interprétation géométrique

Le plan complexe associe à $z=x+iy$ le point de coordonnées $(x,y)$. L'affixe du vecteur reliant les points d'affixes $a$ et $b$ est $b-a$. La multiplication par $e^{i\theta}$ réalise une rotation d'angle $\theta$ autour de l'origine ; la multiplication par un réel positif $r$ ajoute une homothétie de rapport $r$.

Trois points d'affixes $a,b,c$ (avec $a\neq b$) sont alignés si $(c-a)/(b-a)$ est réel. Ils forment un triangle rectangle en $A$ si $(b-a)/(c-a)$ est un imaginaire pur non nul.

## 5. Exemple rédigé — Racines cubiques de l'unité

Les solutions de $z^3=1$ sont $e^{2ik\pi/3}$ pour $k=0,1,2$ :

$$
1,\qquad -\frac12+i\frac{\sqrt3}{2},\qquad -\frac12-i\frac{\sqrt3}{2}.
$$

Elles sont les sommets d'un triangle équilatéral inscrit dans le cercle unité.

## À retenir

- Un argument est défini modulo $2\pi$ ; prendre un argument principal ne supprime pas cette périodicité.
- Le module d'un produit est le produit des modules, et les arguments s'ajoutent modulo $2\pi$.
- Les racines $n$-ièmes sont $n$ points régulièrement répartis sur un cercle.`,
        exercises: [
          {
            slug: "mpsi-complexes-exercice-forme-trigonometrique",
            title: "Forme trigonométrique et puissance",
            problem: String.raw`Soit $z=1+i\sqrt3$.

1. Déterminer sa forme trigonométrique.
2. Calculer $z^6$.
3. Résoudre $w^3=z$ sous forme trigonométrique.`,
            solution: String.raw`1. $|z|=\sqrt{1+3}=2$ et un argument est $\pi/3$. Donc $z=2e^{i\pi/3}$.

2. $z^6=2^6e^{i2\pi}=64$.

3. Les racines cubiques sont $w_k=2^{1/3}e^{i(\pi/9+2k\pi/3)}$ pour $k=0,1,2$. Elles sont distinctes et ce sont toutes les solutions.`,
          },
          {
            slug: "mpsi-complexes-exercice-alignement",
            title: "Alignement de points du plan complexe",
            problem: String.raw`Les points $A,B,C$ ont pour affixes $a=1+i$, $b=3+2i$, $c=5+3i$.

1. Calculer $(c-a)/(b-a)$.
2. En déduire que $A,B,C$ sont alignés.
3. Déterminer si $B$ est le milieu de $[AC]$.`,
            solution: String.raw`1. $b-a=2+i$ et $c-a=4+2i=2(2+i)$, donc $(c-a)/(b-a)=2$.

2. Ce quotient est réel, donc les vecteurs d'affixes $b-a$ et $c-a$ sont colinéaires ; les points sont alignés.

3. L'affixe du milieu de $[AC]$ est $(a+c)/2=(6+4i)/2=3+2i=b$. Donc $B$ est le milieu.`,
          },
          {
            slug: "mpsi-complexes-exercice-racines-unite",
            title: "Racines quatrièmes de l'unité",
            problem: String.raw`1. Résoudre $z^4=1$ dans $\mathbb C$.
2. Écrire les quatre racines sous forme algébrique.
3. Décrire leur disposition dans le plan complexe.`,
            solution: String.raw`1. $1=e^{i2k\pi}$, donc $z_k=e^{ik\pi/2}$ pour $k=0,1,2,3$.

2. Les racines sont $1$, $i$, $-1$ et $-i$.

3. Elles sont les sommets d'un carré centré à l'origine et inscrit dans le cercle unité.`,
          },
        ],
      },
      {
        slug: "mpsi-polynomes-fractions-rationnelles",
        title: "Polynômes et fractions rationnelles",
        category: "Algèbre",
        order: 3,
        content: String.raw`# Polynômes et fractions rationnelles

## 1. Polynômes sur un corps

Un polynôme à coefficients dans un corps $\mathbb K$ s'écrit $P(X)=\sum_{k=0}^{n}a_kX^k$. Si $a_n\neq0$, son degré est $n$. Pour deux polynômes non nuls, $\deg(PQ)=\deg P+\deg Q$.

La division euclidienne assure que pour $A,B\in\mathbb K[X]$, avec $B\neq0$, il existe un unique couple $(Q,R)$ tel que

$$
A=BQ+R,\qquad \deg R<\deg B.
$$


## 2. Racines et factorisation

$a\in\mathbb K$ est une racine de $P$ si $P(a)=0$. Le théorème du facteur donne l'équivalence :

$$
P(a)=0\quad\Longleftrightarrow\quad X-a\text{ divise }P.
$$

Un polynôme non nul de degré $n$ possède au plus $n$ racines distinctes dans $\mathbb K$.

Pour un polynôme de degré $2$, le discriminant donne les racines sur $\mathbb R$ ou $\mathbb C$. Sur un corps quelconque, l'existence d'une racine ne peut pas être supposée : par exemple, $X^2+1$ n'a pas de racine réelle mais se factorise dans $\mathbb C[X]$.

## 3. PGCD et Bézout dans $\mathbb K[X]$

L'algorithme d'Euclide s'applique aux polynômes. Il produit un PGCD unitaire $D$ et une identité $UP+VQ=D$. Les polynômes $P$ et $Q$ sont premiers entre eux si et seulement s'il existe $U,V$ tels que $UP+VQ=1$.

## 4. Fractions rationnelles

Une fraction rationnelle est un quotient $P/Q$ avec $P,Q\in\mathbb K[X]$ et $Q\neq0$. On la réduit en simplifiant le PGCD. Sur $\mathbb R$, son domaine de définition exclut les racines du dénominateur initial.

La décomposition en éléments simples sur $\mathbb R$ fait intervenir des termes associés aux facteurs irréductibles linéaires et quadratiques. Elle permet notamment le calcul de primitives et l'étude de limites.

## 5. Exemple rédigé — Décomposition simple

Pour $x\neq1,-1$,

$$
\frac{1}{x^2-1}=\frac{1}{(x-1)(x+1)}=\frac{A}{x-1}+\frac{B}{x+1}.
$$

L'identité $1=A(x+1)+B(x-1)$ donne, avec $x=1$, $A=1/2$, et avec $x=-1$, $B=-1/2$. Donc

$$
\frac1{x^2-1}=\frac12\left(\frac1{x-1}-\frac1{x+1}\right).
$$


## À retenir

- Toujours préciser le corps des coefficients : la factorisation dépend de $\mathbb K$.
- La division euclidienne et l'identité de Bézout sont les outils fondamentaux.
- Après simplification d'une fraction rationnelle, tenir compte du domaine initial si l'expression représente une fonction.`,
        exercises: [
          {
            slug: "mpsi-polynomes-exercice-factorisation",
            title: "Racines et factorisation",
            problem: String.raw`Soit $P(X)=X^3-3X+2$.

1. Vérifier que $1$ est une racine.
2. Factoriser $P$ dans $\mathbb R[X]$.
3. Déterminer les racines réelles et leur multiplicité.`,
            solution: String.raw`1. $P(1)=1-3+2=0$.

2. La division par $X-1$ donne $X^2+X-2=(X-1)(X+2)$. Donc $P(X)=(X-1)^2(X+2)$.

3. Les racines sont $1$, de multiplicité $2$, et $-2$, de multiplicité $1$.`,
          },
          {
            slug: "mpsi-polynomes-exercice-division-euclidienne",
            title: "Division euclidienne de polynômes",
            problem: String.raw`Effectuer la division euclidienne de $A(X)=X^3+1$ par $B(X)=X+1$, puis en déduire une factorisation de $A$.`,
            solution: String.raw`On utilise l'identité remarquable $X^3+1=(X+1)(X^2-X+1)$. Le quotient est $Q(X)=X^2-X+1$ et le reste est $R(X)=0$. Ainsi $A=(X+1)(X^2-X+1)$.`,
          },
          {
            slug: "mpsi-rationnelles-exercice-elements-simples",
            title: "Décomposition en éléments simples",
            problem: String.raw`Pour $x\neq-1,2$, écrire

$$
\frac{3x+1}{(x+1)(x-2)}=\frac{A}{x+1}+\frac{B}{x-2}
$$

et déterminer $A$ et $B$.`,
            solution: String.raw`On multiplie par $(x+1)(x-2)$ : $3x+1=A(x-2)+B(x+1)$.

En prenant $x=-1$, on obtient $-2=-3A$, donc $A=2/3$. En prenant $x=2$, on obtient $7=3B$, donc $B=7/3$.

Vérification : $\frac23(x-2)+\frac73(x+1)=\frac{2x-4+7x+7}{3}=3x+1$.`,
          },
        ],
      },
      {
        slug: "mpsi-structures-algebriques-groupes-anneaux-corps",
        title: "Structures algébriques : groupes, anneaux et corps",
        category: "Algèbre",
        order: 4,
        content: String.raw`# Structures algébriques : groupes, anneaux et corps

## 1. Groupes

Un groupe $(G,\star)$ est un ensemble muni d'une loi associative, possédant un élément neutre $e$, et dans lequel chaque élément $x$ possède un inverse $x^{-1}$. Le groupe est abélien si la loi est commutative.

Dans un groupe, l'équation $a\star x=b$ admet l'unique solution $x=a^{-1}\star b$. Les simplifications sont licites en multipliant par l'inverse, et non par un élément arbitraire.

Un sous-groupe $H$ de $G$ est une partie non vide stable par la loi et par passage à l'inverse. Un sous-groupe contient nécessairement l'élément neutre.

## 2. Groupes cycliques et permutations

Le groupe engendré par $a$ est l'ensemble des puissances de $a$ (ou des multiples dans la notation additive). Un groupe est cyclique s'il est engendré par un élément.

$S_n$ est le groupe des permutations de $\{1,\ldots,n\}$ muni de la composition. Il possède $n!$ éléments. La composition n'est généralement pas commutative. Le support d'une permutation est l'ensemble des points qu'elle ne fixe pas.

## 3. Anneaux et corps

Un anneau commutatif unitaire est muni de deux lois : une addition qui en fait un groupe abélien, et une multiplication associative et commutative avec unité, distributive sur l'addition.

Un corps est un anneau commutatif unitaire non réduit à $\{0\}$ dans lequel tout élément non nul est inversible pour la multiplication. $\mathbb Q$, $\mathbb R$ et $\mathbb C$ sont des corps ; $\mathbb Z$ n'en est pas un, car $2$ n'y possède pas d'inverse multiplicatif.

Dans $\mathbb Z/n\mathbb Z$, la classe de $a$ est inversible si et seulement si $\gcd(a,n)=1$. Cette caractérisation relie structures algébriques et arithmétique.

## 4. Exemple rédigé — Sous-groupe additif

Dans $(\mathbb Z,+)$, $3\mathbb Z=\{3k:k\in\mathbb Z\}$ est non vide, stable par addition et par opposé ; c'est un sous-groupe. En revanche, $\mathbb N$ n'est pas un sous-groupe de $(\mathbb Z,+)$, car l'opposé de $1$ n'appartient pas à $\mathbb N$.

## À retenir

- Identifier l'ensemble, la loi, l'élément neutre et les inverses avant de parler de groupe.
- La composition des permutations se lit de droite à gauche : $\sigma\circ\tau$ applique d'abord $\tau$.
- Dans un anneau, un élément non nul n'est pas forcément inversible ; c'est précisément une exigence d'un corps.`,
        exercises: [
          {
            slug: "mpsi-groupes-exercice-sous-groupe",
            title: "Critère de sous-groupe",
            problem: String.raw`Dans $(\mathbb Z,+)$, étudier si les parties suivantes sont des sous-groupes :

1. $3\mathbb Z$ ;
2. $\mathbb N$ ;
3. $H=\{n\in\mathbb Z:n\equiv0\pmod4\}$.`,
            solution: String.raw`1. $3\mathbb Z$ contient $0$ et est stable par différence : $3a-3b=3(a-b)\in3\mathbb Z$. C'est un sous-groupe.

2. $\mathbb N$ contient $0$ et est stable par addition, mais pas par opposé : $1\in\mathbb N$ et $-1\notin\mathbb N$. Ce n'est pas un sous-groupe.

3. $H=4\mathbb Z$. Il contient $0$ et est stable par différence, donc c'est un sous-groupe.`,
          },
          {
            slug: "mpsi-permutations-exercice-composition",
            title: "Composition de permutations",
            problem: String.raw`Dans $S_3$, soient $\sigma=(1\,2\,3)$ et $\tau=(1\,2)$.

1. Calculer $\sigma\circ\tau$ et $\tau\circ\sigma$ en évaluant les images de $1,2,3$.
2. Ces deux permutations sont-elles égales ?
3. En déduire une propriété de $S_3$.`,
            solution: String.raw`1. Pour $\sigma\circ\tau$, on applique d'abord $\tau$ : $1\mapsto2\mapsto3$, $2\mapsto1\mapsto2$, $3\mapsto3\mapsto1$. Donc $\sigma\circ\tau=(1\,3)$. Pour $\tau\circ\sigma$, $1\mapsto2\mapsto1$, $2\mapsto3\mapsto3$, $3\mapsto1\mapsto2$, donc $\tau\circ\sigma=(2\,3)$.

2. Non, elles sont distinctes.

3. La composition n'est pas commutative dans $S_3$ ; le groupe symétrique est non abélien dès que $n\geq3$.`,
          },
          {
            slug: "mpsi-anneaux-exercice-inversibles-modulo",
            title: "Éléments inversibles modulo un entier",
            problem: String.raw`Dans $\mathbb Z/10\mathbb Z$ :

1. Déterminer les classes inversibles.
2. Donner l'inverse de chaque classe inversible.
3. Expliquer pourquoi la classe de $4$ n'est pas inversible.`,
            solution: String.raw`1. Une classe $\bar a$ est inversible si et seulement si $\gcd(a,10)=1$. Les classes inversibles sont $\bar1,\bar3,\bar7,\bar9$.

2. $\bar1^{-1}=\bar1$, $\bar3^{-1}=\bar7$ car $3\cdot7=21\equiv1\pmod{10}$, $\bar7^{-1}=\bar3$, et $\bar9^{-1}=\bar9$ car $9^2=81\equiv1\pmod{10}$.

3. $\gcd(4,10)=2\neq1$. Si $4x\equiv1\pmod{10}$, le membre de gauche est pair modulo $2$, tandis que $1$ ne l'est pas ; aucune solution n'existe.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Arithmétique modulaire et systèmes de congruences",
      slug: "mpsi-arithmetique-modulaire",
      description:
        "Résolution de congruences, compatibilité des systèmes et théorème chinois des restes.",
    },
    lessons: [
      {
        slug: "mpsi-theoreme-chinois-des-restes",
        title: "Systèmes de congruences et théorème chinois des restes",
        category: "Algèbre",
        order: 1,
        content: String.raw`# Systèmes de congruences et théorème chinois des restes

## Objectifs

Résoudre des systèmes de congruences, reconnaître les conditions de compatibilité lorsque les modules ne sont pas premiers entre eux et construire une solution lorsque les modules sont deux à deux premiers entre eux.

## 1. Rappel : congruences linéaires

Résoudre $ax\equiv b\pmod m$ revient à chercher un entier $x$ tel que $m$ divise $ax-b$. En posant $d=\gcd(a,m)$, il existe une solution si et seulement si $d$ divise $b$. Lorsqu'une solution existe, il y a exactement $d$ classes de solutions modulo $m$.

En effet, si $d\mid b$, on divise l'équation par $d$ et on obtient

$$
\frac adx\equiv\frac bd\pmod{\frac md},
$$

où $a/d$ est inversible modulo $m/d$. Cela détermine une classe modulo $m/d$, donc $d$ classes modulo $m$.

## 2. Deux congruences

Considérons

$$
x\equiv a\pmod m,\qquad x\equiv b\pmod n.
$$

Une condition nécessaire et suffisante de compatibilité est

$$
a\equiv b\pmod{\gcd(m,n)}.
$$

Lorsqu'une solution existe, toutes les solutions forment une seule classe modulo $\operatorname{ppcm}(m,n)$.

Lorsque $\gcd(m,n)=1$, le théorème chinois des restes affirme qu'il existe une unique solution modulo $mn$. Pour la construire, on écrit $x=a+mk$ et on résout

$$
mk\equiv b-a\pmod n.
$$

Comme $m$ est inversible modulo $n$, cette congruence détermine $k$ modulo $n$.

## 3. Plusieurs modules premiers entre eux

Si les entiers $m_1,\ldots,m_r$ sont deux à deux premiers entre eux, le système

$$
x\equiv a_i\pmod{m_i}\quad(1\leq i\leq r)
$$

admet une unique solution modulo $M=m_1\cdots m_r$.

Pour la construire, on pose $M_i=M/m_i$ et on choisit $u_i$ tel que

$$
u_iM_i\equiv1\pmod{m_i}.
$$

Alors

$$
x\equiv\sum_{i=1}^{r}a_i u_iM_i\pmod M.
$$

Chaque terme associé à un indice $j\neq i$ est divisible par $m_i$, tandis que $u_iM_i$ vaut $1$ modulo $m_i$ ; la formule vérifie donc toutes les congruences.

## Exemple rédigé

Résolvons $x\equiv2\pmod3$ et $x\equiv3\pmod5$. Écrivons $x=2+3k$. La seconde congruence impose $3k\equiv1\pmod5$. L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$. Ainsi

$$
x\equiv2+3\cdot2\equiv8\pmod{15}.
$$

Les solutions entières sont $x=8+15t$, $t\in\mathbb Z$.

## À retenir

- Pour $ax\equiv b\pmod m$, vérifier d'abord que $\gcd(a,m)$ divise $b$.
- Pour un système à deux modules non nécessairement premiers entre eux, comparer les restes modulo leur PGCD.
- Avec des modules premiers entre eux, il existe exactement une classe solution modulo leur produit.
- Toujours préciser le module de la classe finale et vérifier la solution dans chaque congruence.`,
        exercises: [
          {
            slug: "mpsi-chinois-exercice-deux-modules",
            title: "Résoudre un système à deux modules premiers entre eux",
            problem: String.raw`Résoudre dans $\mathbb Z$ le système

$$
x\equiv3\pmod4,\qquad x\equiv2\pmod7.
$$

Donner la solution sous la forme d'une classe modulo $28$.`,
            solution: String.raw`Écrivons $x=3+4k$. La seconde congruence donne $4k\equiv-1\equiv6\pmod7$. L'inverse de $4$ modulo $7$ est $2$, donc $k\equiv12\equiv5\pmod7$. Ainsi

$$
x\equiv3+4\cdot5=23\pmod{28}.
$$

Vérification : $23\equiv3\pmod4$ et $23\equiv2\pmod7$.`,
          },
          {
            slug: "mpsi-chinois-exercice-modules-non-premiers",
            title: "Compatibilité de congruences non premières entre elles",
            problem: String.raw`1. Résoudre le système $x\equiv1\pmod6$, $x\equiv3\pmod8$.
2. Expliquer pourquoi le système $x\equiv1\pmod6$, $x\equiv4\pmod8$ n'a pas de solution.`,
            solution: String.raw`1. Le PGCD de $6$ et $8$ vaut $2$, et $1\equiv3\pmod2$ : le système est compatible. Écrivons $x=1+6k$. La seconde congruence impose $6k\equiv2\pmod8$, soit $3k\equiv1\pmod4$. L'inverse de $3$ modulo $4$ est $3$, donc $k\equiv3\pmod4$. On obtient

$$
x\equiv1+6\cdot3=19\pmod{24}.
$$


2. Les restes $1$ et $4$ ne sont pas congrus modulo $\gcd(6,8)=2$. La condition nécessaire et suffisante de compatibilité échoue, donc le système n'a pas de solution.`,
          },
          {
            slug: "mpsi-chinois-exercice-congruence-non-inversible",
            title: "Résoudre une congruence non inversible",
            problem: String.raw`Résoudre $6x\equiv8\pmod{14}$ et donner toutes les solutions modulo $14$.`,
            solution: String.raw`On a $\gcd(6,14)=2$, qui divise $8$, donc il existe des solutions. En divisant par $2$, on obtient

$$
3x\equiv4\pmod7.
$$

L'inverse de $3$ modulo $7$ est $5$, donc $x\equiv20\equiv6\pmod7$. Cette classe modulo $7$ correspond à deux classes modulo $14$ :

$$
x\equiv6\text{ ou }13\pmod{14}.
$$

Vérification : $6\cdot6=36\equiv8\pmod{14}$ et $6\cdot13=78\equiv8\pmod{14}$.`,
          },
          {
            slug: "mpsi-chinois-exercice-trois-modules",
            title: "Système à trois modules",
            problem: String.raw`Résoudre le système

$$
x\equiv1\pmod2,\qquad x\equiv2\pmod3,\qquad x\equiv3\pmod5.
$$

Donner la solution modulo $30$.`,
            solution: String.raw`Les modules $2,3,5$ sont deux à deux premiers entre eux ; il existe une unique classe solution modulo $30$. Les entiers congrus à $3$ modulo $5$ sont $3,8,13,18,23,28$ modulo $30$. Parmi eux, ceux congrus à $2$ modulo $3$ sont $8$ et $23$. Seul $23$ est impair. Ainsi

$$
x\equiv23\pmod{30}.
$$

La vérification directe donne $23\equiv1\pmod2$, $23\equiv2\pmod3$ et $23\equiv3\pmod5$.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Algèbre linéaire et espaces euclidiens",
      slug: "mpsi-algebre-lineaire-euclidien",
      description:
        "Espaces vectoriels, applications linéaires, matrices, déterminants et géométrie euclidienne.",
    },
    lessons: [
      {
        slug: "mpsi-espaces-vectoriels-applications-lineaires",
        title: "Espaces vectoriels, bases et applications linéaires",
        category: "Algèbre",
        order: 1,
        content: String.raw`# Espaces vectoriels, bases et applications linéaires

## 1. Espaces vectoriels et sous-espaces

Un espace vectoriel $E$ sur un corps $\mathbb K$ est muni d'une addition de vecteurs et d'une multiplication par les scalaires de $\mathbb K$, compatibles avec les axiomes usuels.

Une partie $F\subseteq E$ est un sous-espace vectoriel si elle contient le vecteur nul, est stable par addition et par multiplication scalaire. De manière équivalente, $F$ est non vide et, pour tous $u,v\in F$ et $\lambda,\mu\in\mathbb K$, $\lambda u+\mu v\in F$.

L'intersection de sous-espaces est un sous-espace. La réunion ne l'est généralement pas : dans $\mathbb R^2$, les deux axes sont des sous-espaces, mais leur réunion ne contient pas la somme $(1,0)+(0,1)=(1,1)$.

## 2. Familles libres, génératrices et bases

Une famille $(e_1,\ldots,e_p)$ est libre si $\sum_i\lambda_i e_i=0$ entraîne tous les $\lambda_i=0$. Elle est génératrice de $E$ si tout vecteur de $E$ est une combinaison linéaire des $e_i$. Une base est une famille à la fois libre et génératrice.

Dans un espace de dimension finie, toutes les bases ont le même nombre d'éléments, appelé dimension. Une famille libre peut être complétée en une base ; une famille génératrice peut être réduite en une base.

## 3. Applications linéaires

Une application $f:E\to F$ est linéaire si $f(\lambda u+\mu v)=\lambda f(u)+\mu f(v)$. Son noyau $\ker f=\{x:f(x)=0\}$ est un sous-espace de $E$ ; son image $\operatorname{Im}f$ est un sous-espace de $F$.

Le théorème du rang, pour $E$ de dimension finie, affirme :

$$
\dim E=\dim\ker f+\dim\operatorname{Im}f.
$$

$f$ est injective si et seulement si $\ker f=\{0\}$. Si $\dim E=\dim F<+\infty$, l'injectivité et la surjectivité sont équivalentes.

## 4. Matrices et déterminants

Dans des bases choisies, une application linéaire est représentée par une matrice. La composition correspond au produit matriciel, et l'identité par la matrice identité. Changer de base modifie la matrice par similitude : $A'=P^{-1}AP$.

Une matrice carrée $A$ est inversible si et seulement si son déterminant est non nul. Équivalemment, l'endomorphisme associé est injectif, surjectif, de rang maximal, et son noyau est nul.

Pour un système $Ax=b$, si $\det A\neq0$, il existe une solution unique $x=A^{-1}b$. Si le déterminant s'annule, il faut étudier le rang et la compatibilité ; on ne peut pas conclure automatiquement à l'absence de solution.

## 5. Espaces euclidiens

Un produit scalaire réel $\langle\cdot,\cdot\rangle$ est une forme bilinéaire symétrique définie positive. Il définit la norme $\|x\|=\sqrt{\langle x,x\rangle}$.

L'inégalité de Cauchy-Schwarz donne $|\langle x,y\rangle|\leq\|x\|\|y\|$. Deux vecteurs sont orthogonaux si leur produit scalaire est nul. Dans une base orthonormée, les coordonnées préservent les produits scalaires et les normes.

## 6. Exemple rédigé — Noyau et image

Considérons $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+y,y+z)$. Le noyau vérifie $x+y=0$ et $y+z=0$, donc $(x,y,z)=t(1,-1,1)$. Ainsi $\dim\ker f=1$. Le théorème du rang donne $\dim\operatorname{Im}f=3-1=2$ ; donc $f$ est surjective, mais non injective.

## À retenir

- Pour prouver qu'une application est injective, calculer son noyau lorsqu'elle est linéaire.
- Le théorème du rang relie dimension du domaine, noyau et image.
- Un déterminant nul indique la non-inversibilité, pas nécessairement l'absence de solutions pour un système donné.
- Les matrices représentent les applications relativement à des bases précises.`,
        exercises: [
          {
            slug: "mpsi-lineaire-exercice-sous-espace",
            title: "Vérifier un sous-espace vectoriel",
            problem: String.raw`Dans $\mathbb R^3$, soit $F=\{(x,y,z)\in\mathbb R^3\mid x+2y-z=0\}$.

1. Montrer que $F$ est un sous-espace vectoriel.
2. Donner une base et sa dimension.
3. Déterminer si $(1,0,1)$ appartient à $F$.`,
            solution: String.raw`1. $F$ est le noyau de l'application linéaire $\varphi(x,y,z)=x+2y-z$, donc c'est un sous-espace vectoriel.

2. L'équation donne $x=-2y+z$, donc $(x,y,z)=y(-2,1,0)+z(1,0,1)$. Les deux vecteurs sont libres car leurs deuxième et troisième coordonnées permettent d'annuler séparément les coefficients. Ils forment une base de $F$, donc $\dim F=2$.

3. $1+2\cdot0-1=0$, donc $(1,0,1)\in F$.`,
          },
          {
            slug: "mpsi-lineaire-exercice-rang-noyau",
            title: "Noyau, rang et injectivité",
            problem: String.raw`Soit $f:\mathbb R^3\to\mathbb R^2$ définie par $f(x,y,z)=(x+y,y+z)$.

1. Déterminer $\ker f$.
2. En déduire le rang de $f$.
3. L'application est-elle injective ? surjective ?`,
            solution: String.raw`1. $f(x,y,z)=(0,0)$ équivaut à $x=-y$ et $z=-y$. Donc $\ker f=\{t(1,-1,1):t\in\mathbb R\}$, de dimension $1$.

2. Par le théorème du rang, $\operatorname{rg}f=3-\dim\ker f=2$.

3. $f$ n'est pas injective, car son noyau n'est pas réduit à $\{0\}$. Son image est un sous-espace de dimension $2$ de $\mathbb R^2$, donc $\operatorname{Im}f=\mathbb R^2$ et $f$ est surjective.`,
          },
          {
            slug: "mpsi-lineaire-exercice-matrice-inversible",
            title: "Déterminant et système linéaire",
            problem: String.raw`Pour $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ :

1. Calculer $\det A$.
2. Déterminer $A^{-1}$.
3. Résoudre $A\binom{x}{y}=\binom{5}{3}$.`,
            solution: String.raw`1. $\det A=2\cdot1-1\cdot1=1$, donc $A$ est inversible.

2. Pour une matrice $\begin{pmatrix}a&b\\c&d\end{pmatrix}$, l'inverse vaut $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Ainsi $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.

3. $\binom{x}{y}=A^{-1}\binom53=\binom{5-3}{-5+6}=\binom21$. La solution unique est $(x,y)=(2,1)$, vérifiée par substitution.`,
          },
        ],
      },
      {
        slug: "mpsi-systemes-lineaires-determinants-euclidien",
        title: "Systèmes linéaires, déterminants et géométrie euclidienne",
        category: "Algèbre",
        order: 2,
        content: String.raw`# Systèmes linéaires, déterminants et géométrie euclidienne

## 1. Systèmes linéaires et méthode du pivot

Un système de $m$ équations linéaires à $n$ inconnues s'écrit $Ax=b$. Les opérations élémentaires sur les lignes — échanger deux lignes, multiplier une ligne par un scalaire non nul, ajouter à une ligne un multiple d'une autre — préservent l'ensemble des solutions.

La méthode du pivot de Gauss transforme la matrice augmentée $[A\mid b]$ en forme échelonnée. Une ligne $[0\ \cdots\ 0\mid c]$ avec $c\neq0$ signale l'incompatibilité. Sinon, les variables pivots s'expriment en fonction des variables libres.

Un système carré possède une solution unique si et seulement si sa matrice est inversible, c'est-à-dire si son déterminant est non nul.

## 2. Déterminants

Le déterminant est une forme multilinéaire alternée des colonnes. Il change de signe lorsqu'on échange deux colonnes, est nul si les colonnes sont liées, et vérifie $\det(AB)=\det(A)\det(B)$.

Un endomorphisme est inversible si et seulement si son déterminant est non nul. Pour une matrice triangulaire, le déterminant est le produit des éléments diagonaux.

La règle de Cramer donne, lorsque $\det A\neq0$, la solution $x_i=\det(A_i)/\det(A)$, où $A_i$ remplace la colonne $i$ par $b$. En pratique, l'élimination de Gauss est souvent plus efficace pour les calculs.

## 3. Produit scalaire et projection orthogonale

Dans un espace euclidien, le produit scalaire vérifie la bilinéarité, la symétrie et la positivité définie. La norme associée satisfait l'inégalité de Cauchy-Schwarz :

$$
|\langle x,y\rangle|\leq\|x\|\|y\|.
$$

L'égalité a lieu si et seulement si $x$ et $y$ sont colinéaires.

Si $u\neq0$, la projection orthogonale de $x$ sur la droite engendrée par $u$ est

$$
\operatorname{proj}_{u}(x)=\frac{\langle x,u\rangle}{\langle u,u\rangle}u.
$$

Le vecteur résiduel $x-\operatorname{proj}_{u}(x)$ est orthogonal à $u$.

## 4. Orthonormalisation de Gram-Schmidt

À partir d'une famille libre $(v_1,\ldots,v_p)$ dans un espace euclidien, on construit une famille orthogonale par

$$
u_1=v_1,\qquad
u_k=v_k-\sum_{j=1}^{k-1}\frac{\langle v_k,u_j\rangle}{\langle u_j,u_j\rangle}u_j.
$$

Les vecteurs obtenus sont non nuls et orthogonaux. En les normalisant, on obtient une famille orthonormée qui engendre le même sous-espace.

## Exemple rédigé — Projection dans $\mathbb R^2$

Dans le produit scalaire usuel, projetons $x=(3,1)$ sur la droite engendrée par $u=(1,1)$. On a $\langle x,u\rangle=4$ et $\langle u,u\rangle=2$, donc la projection vaut $2(1,1)=(2,2)$. Le résidu $(1,-1)$ est orthogonal à $(1,1)$.

## À retenir

- Le pivot de Gauss permet de distinguer incompatibilité, solution unique et variables libres.
- Le déterminant détecte l'inversibilité, mais ne remplace pas l'étude complète d'un système singulier.
- Une projection orthogonale se vérifie en contrôlant que le résidu est orthogonal au sous-espace visé.
- Gram-Schmidt conserve l'espace engendré et transforme une base en base orthonormée.`,
        exercises: [
          {
            slug: "mpsi-systemes-exercice-gauss",
            title: "Résolution par élimination",
            problem: String.raw`Résoudre le système

$$
\begin{cases}
x+y+z=6,\\
2x-y+z=3,\\
x+2y-z=2.
\end{cases}
$$
`,
            solution: String.raw`On soustrait deux fois la première ligne à la deuxième : $-3y-z=-9$, soit $3y+z=9$. On soustrait la première ligne de la troisième : $y-2z=-4$.

De la seconde équation réduite, $y=2z-4$. En substituant dans $3y+z=9$, $7z-12=9$, donc $z=3$, $y=2$. La première équation donne $x=1$.

Vérification : $1+2+3=6$, $2-2+3=3$ et $1+4-3=2$.`,
          },
          {
            slug: "mpsi-determinants-exercice-calcul",
            title: "Déterminant et inversibilité",
            problem: String.raw`Soit $A=\begin{pmatrix}1&2&0\\0&3&1\\2&1&1\end{pmatrix}$.

1. Calculer $\det A$.
2. La matrice est-elle inversible ?
3. Les colonnes de $A$ sont-elles libres ?`,
            solution: String.raw`1. En développant selon la première ligne,

$$
\det A=1(3\cdot1-1\cdot1)-2(0\cdot1-1\cdot2)=2+4=6.
$$


2. Comme $\det A=6\neq0$, $A$ est inversible.

3. Les colonnes d'une matrice carrée sont libres si et seulement si son déterminant est non nul ; elles sont donc libres.`,
          },
          {
            slug: "mpsi-euclidien-exercice-projection",
            title: "Projection orthogonale sur une droite",
            problem: String.raw`Dans $\mathbb R^2$ muni du produit scalaire usuel, on considère $x=(4,1)$ et $u=(1,2)$.

1. Calculer la projection de $x$ sur $\mathbb Ru$.
2. Vérifier que le résidu est orthogonal à $u$.
3. Calculer la distance de $x$ à la droite $\mathbb Ru$.`,
            solution: String.raw`1. $\langle x,u\rangle=4+2=6$ et $\langle u,u\rangle=5$. La projection vaut $\frac65(1,2)=(6/5,12/5)$.

2. Le résidu est $x-\operatorname{proj}_u(x)=(14/5,-7/5)$. Son produit scalaire avec $u$ vaut $14/5-14/5=0$.

3. La distance est la norme du résidu :

$$
\sqrt{(14/5)^2+(-7/5)^2}=\sqrt{245/25}=7/\sqrt5.
$$

`,
          },
        ],
      },
      {
        slug: "mpsi-matrices-puissances-recurrences-lineaires",
        title: "Puissances de matrices et récurrences linéaires",
        category: "Algèbre",
        order: 3,
        content: String.raw`# Puissances de matrices et récurrences linéaires

## Objectifs

Calculer des puissances de matrices simples, traduire une récurrence vectorielle en produit matriciel et résoudre une récurrence linéaire d'ordre deux à coefficients constants.

## 1. Puissances et calcul matriciel

Pour une matrice carrée $A$, on définit $A^0=I$ et $A^{n+1}=A^nA$. En général, le produit matriciel n'est pas commutatif : $AB$ peut différer de $BA$. Il faut donc conserver l'ordre des facteurs.

Si $A$ est diagonale, $A=\operatorname{diag}(\lambda_1,\ldots,\lambda_d)$, alors

$$
A^n=\operatorname{diag}(\lambda_1^n,\ldots,\lambda_d^n).
$$

Si $A=PDP^{-1}$ avec $D$ diagonale et $P$ inversible, alors

$$
A^n=PD^nP^{-1}.
$$

La diagonalisation simplifie ainsi le calcul des puissances, mais elle n'est possible que si l'on dispose d'une base de vecteurs propres.

Une méthode utile dans certains cas est de trouver une relation algébrique vérifiée par $A$, par exemple $A^2=A+I$. On peut alors ramener toute puissance élevée à une combinaison de puissances plus petites par récurrence.

## 2. Récurrences vectorielles

Une suite de vecteurs définie par $X_{n+1}=AX_n$ vérifie

$$
X_n=A^nX_0.
$$

Si la matrice est diagonalisable, le calcul de $A^n$ donne une expression explicite de la suite. Cette méthode permet de convertir plusieurs récurrences couplées en un seul système matriciel.

Pour une récurrence affine $X_{n+1}=AX_n+b$, on peut augmenter la dimension :

$$
\begin{pmatrix}X_{n+1}\\1\end{pmatrix}
=\begin{pmatrix}A&b\\0&1\end{pmatrix}
\begin{pmatrix}X_n\\1\end{pmatrix}.
$$

La relation devient alors une récurrence linéaire homogène en dimension supérieure.

## 3. Récurrences scalaires d'ordre deux

Considérons

$$
u_{n+2}=a u_{n+1}+b u_n.
$$

On pose $X_n=\begin{pmatrix}u_{n+1}\\u_n\end{pmatrix}$. Alors

$$
X_{n+1}=AX_n,\qquad A=\begin{pmatrix}a&b\\1&0\end{pmatrix}.
$$

Le polynôme caractéristique associé est $r^2-ar-b$. Si ses racines sont deux réels distincts $r_1,r_2$, toute solution s'écrit

$$
u_n=\alpha r_1^n+\beta r_2^n,
$$

où $\alpha,\beta$ sont déterminés par les conditions initiales. Si la racine $r$ est double, les solutions sont de la forme $(\alpha+\beta n)r^n$.

## Exemple rédigé — Une suite de Fibonacci décalée

Soit $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$. Le polynôme caractéristique est $r^2-r-1$, de racines

$$
\varphi=\frac{1+\sqrt5}{2},\qquad \psi=\frac{1-\sqrt5}{2}.
$$

La forme $u_n=\alpha\varphi^n+\beta\psi^n$, avec $u_0=0$ et $u_1=1$, donne

$$
u_n=\frac{\varphi^n-\psi^n}{\sqrt5}.
$$

Cette formule se vérifie aussi directement par la récurrence et les deux valeurs initiales.

## À retenir

- Une récurrence matricielle donne $X_n=A^nX_0$ ; la difficulté se ramène au calcul de $A^n$.
- Respecter l'ordre des produits : les matrices ne commutent pas en général.
- Pour une récurrence d'ordre deux, résoudre le polynôme caractéristique puis utiliser toutes les conditions initiales.
- Une récurrence affine peut être rendue homogène en ajoutant une coordonnée constante.`,
        exercises: [
          {
            slug: "mpsi-matrices-exercice-puissance-triangulaire",
            title: "Puissance d'une matrice triangulaire",
            problem: String.raw`Soit $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Calculer $A^n$ pour tout entier $n\geq1$.`,
            solution: String.raw`Écrivons $A=2I+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$. Comme $2I$ commute avec $N$, le binôme donne

$$
A^n=(2I+N)^n=2^nI+n2^{n-1}N,
$$

puisque tous les termes contenant $N^k$ pour $k\geq2$ sont nuls. Ainsi

$$
A^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}.
$$
`,
          },
          {
            slug: "mpsi-recurrence-exercice-ordre-deux",
            title: "Résoudre une récurrence d'ordre deux",
            problem: String.raw`Soit $(u_n)$ définie par $u_0=2$, $u_1=5$ et $u_{n+2}=3u_{n+1}-2u_n$.

1. Résoudre l'équation caractéristique.
2. Déterminer $u_n$ en fonction de $n$.`,
            solution: String.raw`L'équation caractéristique est $r^2-3r+2=(r-1)(r-2)=0$. Les racines étant distinctes, $u_n=\alpha+\beta 2^n$.

Les conditions initiales donnent $\alpha+\beta=2$ et $\alpha+2\beta=5$, donc $\beta=3$ et $\alpha=-1$. Ainsi

$$
u_n=3\cdot2^n-1.
$$

Pour $n=0$, on retrouve $2$, et pour $n=1$, on retrouve $5$.`,
          },
          {
            slug: "mpsi-recurrence-exercice-matrice-systeme",
            title: "Écrire un système récurrent sous forme matricielle",
            problem: String.raw`On définit $x_0=1$, $y_0=0$ et

$$
x_{n+1}=2x_n+y_n,\qquad y_{n+1}=x_n+2y_n.
$$


1. Écrire la relation sous la forme $X_{n+1}=AX_n$.
2. Diagonaliser $A$ ou exploiter des combinaisons simples de $x_n,y_n$ pour obtenir $x_n$ et $y_n$.`,
            solution: String.raw`On pose $X_n=\begin{pmatrix}x_n\\y_n\end{pmatrix}$ et $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, donc $X_{n+1}=AX_n$.

Posons $s_n=x_n+y_n$ et $d_n=x_n-y_n$. Les relations donnent $s_{n+1}=3s_n$ et $d_{n+1}=d_n$. Comme $s_0=d_0=1$, on a $s_n=3^n$ et $d_n=1$. En résolvant,

$$
x_n=\frac{3^n+1}{2},\qquad y_n=\frac{3^n-1}{2}.
$$
`,
          },
          {
            slug: "mpsi-matrices-exercice-recurrence-affine",
            title: "Transformer une récurrence affine",
            problem: String.raw`Soit $u_0=0$ et $u_{n+1}=2u_n+3$.

1. Montrer que $v_n=u_n+3$ vérifie une récurrence géométrique.
2. En déduire une expression de $u_n$.`,
            solution: String.raw`On a

$$
v_{n+1}=u_{n+1}+3=2u_n+6=2(u_n+3)=2v_n.
$$

Ainsi $(v_n)$ est géométrique de raison $2$, avec $v_0=3$. Donc $v_n=3\cdot2^n$ et

$$
u_n=3\cdot2^n-3.
$$
`,
          },
        ],
      },
      {
        slug: "mpsi-valeurs-propres-diagonalisation",
        title: "Valeurs propres, vecteurs propres et diagonalisation",
        category: "Algèbre",
        order: 4,
        content: String.raw`# Valeurs propres, vecteurs propres et diagonalisation

## Objectifs

Déterminer les valeurs propres d'une matrice, calculer les sous-espaces propres, décider si une matrice est diagonalisable et utiliser une diagonalisation pour calculer des puissances.

## 1. Valeurs propres et sous-espaces propres

Soit $A$ une matrice carrée de taille $n$. Un scalaire $\lambda$ est une valeur propre de $A$ s'il existe un vecteur non nul $v$ tel que

$$
Av=\lambda v.
$$

Les vecteurs vérifiant cette relation, auxquels on ajoute le vecteur nul, forment le sous-espace propre

$$
E_\lambda=\ker(A-\lambda I).
$$

Ainsi, pour tester une valeur propre candidate, on résout un système homogène ; un vecteur propre doit être non nul.

Les valeurs propres sont les racines du polynôme caractéristique

$$
\chi_A(\lambda)=\det(\lambda I-A).
$$

Une matrice carrée complexe admet au moins une valeur propre ; sur $\mathbb R$, le polynôme caractéristique peut n'avoir aucune racine réelle.

## 2. Diagonalisabilité

Une matrice $A$ est diagonalisable s'il existe une base formée de vecteurs propres. En réunissant des bases de ses sous-espaces propres, on obtient une base propre dès que la somme des dimensions de ces sous-espaces vaut $n$.

Des valeurs propres distinctes ont des vecteurs propres linéairement indépendants. En particulier, une matrice de taille $n$ ayant $n$ valeurs propres distinctes est diagonalisable. Cette condition est suffisante, mais non nécessaire.

Une valeur propre multiple ne garantit pas la diagonalisabilité : il faut comparer la dimension de son sous-espace propre à sa multiplicité dans le polynôme caractéristique. Par exemple,

$$
A=\begin{pmatrix}2&1\\0&2\end{pmatrix}
$$

a pour seule valeur propre $2$, mais $\ker(A-2I)$ est de dimension $1$ ; la matrice n'est donc pas diagonalisable.

## 3. Calcul matriciel dans une base propre

Si les colonnes de $P$ forment une base de vecteurs propres et si $D$ contient les valeurs propres correspondantes, alors

$$
A=PDP^{-1}.
$$

Par conséquent, pour tout entier $k\geq0$,

$$
A^k=PD^kP^{-1}.
$$

Cette méthode évite de multiplier $A$ par elle-même de nombreuses fois. Il faut garder le même ordre de vecteurs propres dans les colonnes de $P$ et de valeurs propres dans la diagonale de $D$.

## 4. Matrices symétriques réelles

Toute matrice réelle symétrique est diagonalisable dans une base orthonormée. Autrement dit, il existe une matrice orthogonale $Q$ telle que

$$
A=QDQ^{\mathsf T},\qquad Q^{-1}=Q^{\mathsf T}.
$$

Les valeurs propres d'une matrice symétrique réelle sont réelles, et des vecteurs propres associés à des valeurs propres distinctes sont orthogonaux.

## Exemple rédigé

Considérons $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Son polynôme caractéristique est $(\lambda-3)(\lambda-1)$. Un vecteur propre pour $3$ est $(1,1)$, et un vecteur propre pour $1$ est $(1,-1)$. Ainsi

$$
P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
D=\begin{pmatrix}3&0\\0&1\end{pmatrix},\qquad A=PDP^{-1}.
$$

Les deux vecteurs propres sont orthogonaux ; après normalisation, ils forment une base orthonormée.

## À retenir

- Les valeurs propres sont les racines du déterminant caractéristique ; les vecteurs propres se trouvent dans les noyaux associés.
- Une racine multiple du polynôme caractéristique ne suffit pas à conclure à la diagonalisabilité.
- Pour diagonaliser, vérifier que les vecteurs propres trouvés forment bien une base.
- Dans une diagonalisation $A=PDP^{-1}$, les puissances sont $A^k=PD^kP^{-1}$.`,
        exercises: [
          {
            slug: "mpsi-diagonalisation-exercice-matrice-2x2",
            title: "Diagonaliser une matrice à deux valeurs propres",
            problem: String.raw`Soit $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.

1. Déterminer le polynôme caractéristique et les valeurs propres.
2. Donner un vecteur propre pour chaque valeur propre.
3. Écrire $A=PDP^{-1}$.`,
            solution: String.raw`1. On calcule

$$
\det(\lambda I-A)=(\lambda-4)(\lambda-3)-2
=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2).
$$

Les valeurs propres sont $5$ et $2$.

2. Pour $\lambda=5$, le système $(A-5I)v=0$ donne $y=x$ ; on peut choisir $v_1=(1,1)$. Pour $\lambda=2$, il donne $y=-2x$ ; on peut choisir $v_2=(1,-2)$.

3. En plaçant ces vecteurs en colonnes,

$$
P=\begin{pmatrix}1&1\\1&-2\end{pmatrix},\qquad
D=\begin{pmatrix}5&0\\0&2\end{pmatrix}.
$$

Le déterminant de $P$ vaut $-3$, donc $P$ est inversible et $A=PDP^{-1}$.`,
          },
          {
            slug: "mpsi-diagonalisation-exercice-puissance",
            title: "Calculer une puissance par diagonalisation",
            problem: String.raw`Soit $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

1. Vérifier que $(1,1)$ et $(1,-1)$ sont des vecteurs propres et déterminer leurs valeurs propres.
2. En déduire une expression de $A^n$ pour tout entier $n\geq0$.`,
            solution: String.raw`On vérifie $A(1,1)=(3,3)$ et $A(1,-1)=(1,-1)$ ; les valeurs propres associées sont $3$ et $1$. Les vecteurs propres sont indépendants, donc forment une base.

Avec $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ et $D=\operatorname{diag}(3,1)$, on a $A^n=PD^nP^{-1}$. Comme $P^{-1}=\frac12P$,

$$
A^n=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}.
$$
`,
          },
          {
            slug: "mpsi-diagonalisation-exercice-non-diagonalisable",
            title: "Reconnaître une matrice non diagonalisable",
            problem: String.raw`Soit $B=\begin{pmatrix}3&1\\0&3\end{pmatrix}$.

1. Déterminer son unique valeur propre.
2. Calculer le sous-espace propre associé.
3. Conclure sur la diagonalisabilité de $B$.`,
            solution: String.raw`Le polynôme caractéristique est $(\lambda-3)^2$, donc l'unique valeur propre est $3$. On a

$$
B-3I=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
$$

Le noyau est formé des vecteurs $(x,0)$ ; le sous-espace propre est donc de dimension $1$. Une matrice de taille $2$ est diagonalisable seulement si elle possède une base de deux vecteurs propres. Ici, il n'y en a qu'un de libre, donc $B$ n'est pas diagonalisable.`,
          },
          {
            slug: "mpsi-diagonalisation-exercice-symetrique",
            title: "Diagonaliser une matrice symétrique",
            problem: String.raw`Soit $C=\begin{pmatrix}1&2\\2&1\end{pmatrix}$.

1. Déterminer ses valeurs propres et des vecteurs propres associés.
2. Construire une base orthonormée de vecteurs propres.
3. Écrire une diagonalisation orthogonale de $C$.`,
            solution: String.raw`Le polynôme caractéristique est

$$
\det(\lambda I-C)=(\lambda-1)^2-4=(\lambda-3)(\lambda+1).
$$

Pour $\lambda=3$, un vecteur propre est $(1,1)$ ; pour $\lambda=-1$, un vecteur propre est $(1,-1)$. Ils sont orthogonaux et chacun a pour norme $\sqrt2$. Une base orthonormée propre est donc

$$
q_1=\frac1{\sqrt2}(1,1),\qquad q_2=\frac1{\sqrt2}(1,-1).
$$

En posant $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ et $D=\operatorname{diag}(3,-1)$, on obtient $C=QDQ^{\mathsf T}$.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Intégration, équations différentielles et séries",
      slug: "mpsi-integration-ode-series",
      description:
        "Primitives, intégrales sur un segment, équations différentielles et convergence des séries numériques.",
    },
    lessons: [
      {
        slug: "mpsi-integrales-primitives-sommes-riemann",
        title: "Primitives, intégrales et sommes de Riemann",
        category: "Analyse",
        order: 1,
        content: String.raw`# Primitives, intégrales et sommes de Riemann

## 1. Primitives

Une primitive de $f$ sur un intervalle $I$ est une fonction $F$ dérivable telle que $F'=f$. Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.

Les règles de dérivation se renversent pour intégrer : changement de variable, intégration par parties et décomposition en éléments simples. Toute primitive doit être vérifiée par dérivation.

## 2. Intégrale sur un segment

Si $f$ est continue sur $[a,b]$, son intégrale existe. Elle représente l'aire algébrique entre la courbe et l'axe des abscisses. On a :

$$
\int_a^b f(x)\,dx=F(b)-F(a)
$$

pour toute primitive $F$ de $f$.

La linéarité, l'additivité des intervalles et la relation de Chasles sont fondamentales. Si $f\geq0$, alors $\int_a^b f\geq0$. Si $f\leq g$, alors $\int_a^b f\leq\int_a^b g$.

## 3. Intégration par parties et changement de variable

Pour $u,v$ de classe $C^1$ :

$$
\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u'(x)v(x)\,dx.
$$


Si $\varphi$ est $C^1$ et monotone, le changement $t=\varphi(x)$ donne

$$
\int_{\varphi(a)}^{\varphi(b)}f(t)\,dt=\int_a^b f(\varphi(x))\varphi'(x)\,dx.
$$

Il faut transformer simultanément l'intégrande, le différentiel et les bornes.

## 4. Sommes de Riemann

Pour $f$ continue sur $[a,b]$, les sommes

$$
\frac{b-a}{n}\sum_{k=0}^{n-1}f\left(a+k\frac{b-a}{n}\right)
$$

convergent vers $\int_a^b f(x)\,dx$. Ce résultat transforme une limite de sommes en intégrale.

## 5. Exemple rédigé

Calculons $\int_0^1 xe^x\,dx$. Par parties, avec $u=x$ et $v'=e^x$, on obtient

$$
\int_0^1 xe^x\,dx=[xe^x]_0^1-\int_0^1e^x\,dx=e-(e-1)=1.
$$


## À retenir

- Choisir une primitive et vérifier la dérivée ; ne pas oublier la constante pour une primitive générale.
- Pour un changement de variable, convertir les bornes en même temps que $dx$.
- La somme de Riemann est une méthode de limite, pas une formule algébrique exacte pour un $n$ fini.`,
        exercises: [
          {
            slug: "mpsi-integrales-exercice-parties",
            title: "Intégration par parties",
            problem: String.raw`Calculer $I=\int_0^1 xe^x\,dx$ par intégration par parties, puis vérifier le résultat en dérivant une primitive.`,
            solution: String.raw`Prenons $u(x)=x$ et $v'(x)=e^x$, donc $u'=1$ et $v=e^x$. Alors

$$
I=[xe^x]_0^1-\int_0^1e^x\,dx=e-(e-1)=1.
$$

Une primitive de $xe^x$ est $(x-1)e^x$, car sa dérivée vaut $e^x+(x-1)e^x=xe^x$. Ainsi $I=[(x-1)e^x]_0^1=0-(-1)=1$.`,
          },
          {
            slug: "mpsi-integrales-exercice-changement-variable",
            title: "Changement de variable",
            problem: String.raw`Calculer $J=\int_0^1\frac{2x}{1+x^2}\,dx$ en utilisant le changement de variable $t=1+x^2$.`,
            solution: String.raw`Posons $t=1+x^2$, donc $dt=2x\,dx$. Les bornes deviennent $t=1$ lorsque $x=0$ et $t=2$ lorsque $x=1$. Ainsi

$$
J=\int_1^2\frac{dt}{t}=[\ln t]_1^2=\ln2.
$$

`,
          },
          {
            slug: "mpsi-riemann-exercice-limite-somme",
            title: "Limite d'une somme par Riemann",
            problem: String.raw`Calculer $\lim_{n\to\infty}\frac1n\sum_{k=1}^n\left(\frac{k}{n}\right)^2$ en reconnaissant une somme de Riemann.`,
            solution: String.raw`La somme est une somme de Riemann associée à $f(x)=x^2$ sur $[0,1]$ :

$$
\frac1n\sum_{k=1}^n f(k/n)\longrightarrow\int_0^1x^2\,dx.
$$

Une primitive est $x^3/3$, donc la limite vaut $1/3$.`,
          },
        ],
      },
      {
        slug: "mpsi-equations-differentielles-lineaires",
        title: "Équations différentielles linéaires du premier et du second ordre",
        category: "Analyse",
        order: 2,
        content: String.raw`# Équations différentielles linéaires

## 1. Équation linéaire du premier ordre

Une équation différentielle linéaire du premier ordre s'écrit

$$
y'(x)+a(x)y(x)=b(x).
$$

Sur un intervalle où $a,b$ sont continues, la solution générale s'obtient avec le facteur intégrant $\mu(x)=e^{\int a(x)\,dx}$ :

$$
(\mu y)'=\mu b.
$$

On intègre puis on détermine la constante avec la condition initiale.

Pour l'équation homogène $y'+ay=0$, les solutions sont $y=Ce^{-\int a}$. L'ensemble des solutions de l'équation complète est une solution particulière plus l'ensemble des solutions homogènes.

## 2. Équations à coefficients constants

Pour $y''+py'+qy=0$, l'équation caractéristique est $r^2+pr+q=0$.

- Deux racines réelles distinctes $r_1,r_2$ donnent $y=C_1e^{r_1x}+C_2e^{r_2x}$.
- Une racine réelle double $r$ donne $y=(C_1+C_2x)e^{rx}$.
- Des racines complexes $\alpha\pm i\beta$ donnent $y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$.

Pour un second membre, on recherche d'abord une solution particulière, puis on ajoute la solution générale de l'homogène.

## 3. Problème de Cauchy

Les conditions initiales fixent les constantes. Pour une équation linéaire à coefficients continus sur un intervalle, une donnée initiale appropriée détermine une unique solution sur cet intervalle.

## 4. Exemple rédigé

Résolvons $y'+2y=e^{-x}$. Le facteur intégrant est $e^{2x}$. Alors $(e^{2x}y)'=e^x$, d'où $e^{2x}y=e^x+C$, donc $y=e^{-x}+Ce^{-2x}$. Si $y(0)=0$, alors $C=-1$.

## À retenir

- Pour l'ordre un, multiplier par le facteur intégrant avant d'intégrer.
- Pour l'ordre deux à coefficients constants, résoudre l'équation caractéristique.
- Une solution générale doit satisfaire l'équation et les données initiales.`,
        exercises: [
          {
            slug: "mpsi-ode-exercice-premier-ordre",
            title: "Équation linéaire avec condition initiale",
            problem: String.raw`Résoudre $y'+y=e^{-x}$ sur $\mathbb R$, avec $y(0)=1$.`,
            solution: String.raw`Le facteur intégrant est $e^x$. On a $(e^xy)'=1$, donc $e^xy=x+C$ et $y=e^{-x}(x+C)$. La condition $y(0)=1$ donne $C=1$. Ainsi $y(x)=(x+1)e^{-x}$.`,
          },
          {
            slug: "mpsi-ode-exercice-second-ordre",
            title: "Équation homogène du second ordre",
            problem: String.raw`Résoudre $y''-3y'+2y=0$ avec $y(0)=0$ et $y'(0)=1$.`,
            solution: String.raw`L'équation caractéristique est $r^2-3r+2=(r-1)(r-2)=0$. La solution générale est $y=C_1e^x+C_2e^{2x}$. La condition $y(0)=0$ donne $C_1+C_2=0$. Puis $y'=C_1e^x+2C_2e^{2x}$, et $y'(0)=1$ donne $C_1+2C_2=1$. On obtient $C_2=1$, $C_1=-1$, donc $y=e^{2x}-e^x$.`,
          },
          {
            slug: "mpsi-ode-exercice-second-membre",
            title: "Équation avec second membre",
            problem: String.raw`Résoudre $y'-2y=3$ sur $\mathbb R$.`,
            solution: String.raw`L'équation homogène $y'-2y=0$ a pour solutions $Ce^{2x}$. Une solution particulière constante $y_p=A$ vérifie $-2A=3$, donc $A=-3/2$. La solution générale est

$$
y(x)=Ce^{2x}-\frac32,\qquad C\in\mathbb R.
$$

`,
          },
        ],
      },
      {
        slug: "mpsi-series-numeriques-convergence",
        title: "Séries numériques : convergence et critères",
        category: "Analyse",
        order: 3,
        content: String.raw`# Séries numériques : convergence et critères

## 1. Sommes partielles

À une suite $(u_n)$ est associée la série $\sum_{n\geq0}u_n$ et ses sommes partielles

$$
S_N=\sum_{n=0}^N u_n.
$$

La série converge si la suite $(S_N)$ converge. Son terme général doit tendre vers zéro ; cette condition est nécessaire mais non suffisante.

Le reste après le rang $N$ est $R_N=\sum_{n>N}u_n$ lorsque la série converge. Contrôler le reste permet d'estimer l'erreur d'une approximation.

## 2. Séries géométriques et télescopiques

Pour $q\neq1$, $\sum_{k=0}^{N}q^k=(1-q^{N+1})/(1-q)$. La série géométrique converge si et seulement si $|q|<1$, et sa somme vaut $1/(1-q)$.

Une série télescopique exploite une écriture $u_n=v_n-v_{n+1}$ afin que la somme partielle se réduise à quelques termes.

## 3. Critères pour les séries positives

Pour des termes positifs :

- critère de comparaison : si $0\leq u_n\leq v_n$ et $\sum v_n$ converge, alors $\sum u_n$ converge ;
- comparaison par équivalent : si $u_n\sim v_n$ et $u_n,v_n\geq0$, les deux séries ont même nature ;
- critère de d'Alembert : si $u_n>0$ et $u_{n+1}/u_n\to\ell<1$, la série converge ; si $\ell>1$, elle diverge ;
- série de Riemann : $\sum 1/n^\alpha$ converge exactement lorsque $\alpha>1$.

Le critère de d'Alembert ne conclut pas lorsque $\ell=1$.

## 4. Convergence absolue

La série $\sum u_n$ converge absolument si $\sum|u_n|$ converge. Toute série absolument convergente converge. La réciproque est fausse : la série harmonique alternée $\sum(-1)^{n+1}/n$ converge, mais pas absolument.

## 5. Familles sommables

Pour une famille $(u_i)_{i\in I}$ à termes positifs, la somme sur un ensemble d'indices quelconque est définie comme le supremum des sommes sur les parties finies. Pour des termes réels ou complexes, on demande la sommabilité absolue $\sum_{i\in I}|u_i|<+\infty$ ; alors les sommes ne dépendent pas de l'ordre d'énumération.

## À retenir

- Toujours vérifier que le terme général tend vers zéro avant d'appliquer un critère.
- Identifier le critère et ses hypothèses ; un rapport limite égal à $1$ n'apporte aucune conclusion.
- Distinguer convergence simple et convergence absolue.`,
        exercises: [
          {
            slug: "mpsi-series-exercice-geometrique",
            title: "Série géométrique et reste",
            problem: String.raw`Soit $q\in\mathbb R$ avec $|q|<1$.

1. Calculer $\sum_{n=0}^{N}q^n$.
2. En déduire la somme de $\sum_{n\geq0}q^n$.
3. Donner le reste après le rang $N$.`,
            solution: String.raw`1. La somme télescope après multiplication par $1-q$ : $(1-q)\sum_{n=0}^{N}q^n=1-q^{N+1}$. Donc $S_N=(1-q^{N+1})/(1-q)$.

2. Comme $q^{N+1}\to0$, $S_N\to1/(1-q)$.

3. $R_N=\sum_{n=N+1}^{\infty}q^n=q^{N+1}/(1-q)$. Sa valeur absolue est $|q|^{N+1}/|1-q|$.`,
          },
          {
            slug: "mpsi-series-exercice-comparaison-riemann",
            title: "Comparaison à une série de Riemann",
            problem: String.raw`Étudier la convergence de $\sum_{n\geq1}\frac{1}{n^2+n}$.`,
            solution: String.raw`On décompose

$$
\frac1{n(n+1)}=\frac1n-\frac1{n+1}.
$$

La somme partielle vaut $1-\frac1{N+1}$ et tend vers $1$. La série converge et sa somme vaut $1$.`,
          },
          {
            slug: "mpsi-series-exercice-alternée",
            title: "Série harmonique alternée",
            problem: String.raw`Étudier la convergence simple et absolue de $\sum_{n=1}^{\infty}(-1)^{n+1}/n$.`,
            solution: String.raw`La suite $1/n$ est positive, décroissante et tend vers $0$. Le critère des séries alternées montre que la série converge.

La série des valeurs absolues est $\sum 1/n$, la série harmonique, qui diverge. La convergence n'est donc pas absolue.`,
          },
        ],
      },
      {
        slug: "mpsi-series-methodes-restes",
        title: "Séries : choix des critères et estimation des restes",
        category: "Analyse",
        order: 4,
        content: String.raw`# Séries : choix des critères et estimation des restes

## Objectifs

Choisir un critère adapté à une série, ne pas tirer de conclusion d'un test non concluant et majorer l'erreur commise lorsqu'on remplace une somme infinie par une somme partielle.

## 1. Une démarche de convergence

Pour étudier $\sum u_n$, on commence par vérifier que $u_n\to0$. Si ce n'est pas le cas, la série diverge. Si $u_n\geq0$ à partir d'un certain rang, on peut chercher une comparaison, un équivalent positif, un critère de quotient ou une comparaison intégrale.

Le critère de d'Alembert est efficace lorsque le quotient $u_{n+1}/u_n$ a une limite différente de $1$. Si cette limite vaut $1$, le critère ne conclut pas : par exemple, pour $u_n=1/n$ comme pour $u_n=1/n^2$, le quotient tend vers $1$, alors que la première série diverge et la seconde converge.

Pour des termes de signe variable, on peut d'abord étudier $\sum |u_n|$. Si cette série converge, la convergence absolue garantit celle de $\sum u_n$. Si elle diverge, cela ne permet pas de conclure sur la série initiale ; on doit alors utiliser une structure supplémentaire, comme l'alternance.

## 2. Critère intégral et contrôle du reste

Soit $f:[1,+\infty[\to\mathbb R_+$ continue et décroissante, et supposons $u_n=f(n)$. La série $\sum_{n\geq1}u_n$ et l'intégrale impropre $\int_1^{+\infty}f(x)\,dx$ sont de même nature.

Lorsque l'intégrale converge, le reste après le rang $N$,

$$
R_N=\sum_{n=N+1}^{+\infty}f(n),
$$

vérifie

$$
\int_{N+1}^{+\infty}f(x)\,dx\leq R_N\leq\int_N^{+\infty}f(x)\,dx.
$$

Ces bornes encadrent la somme omise et donnent une estimation quantitative de l'erreur.

Pour $p>1$ et $N\geq1$, on obtient ainsi

$$
\frac{(N+1)^{1-p}}{p-1}
\leq\sum_{n=N+1}^{+\infty}\frac1{n^p}
\leq\frac{N^{1-p}}{p-1}.
$$


## 3. Séries alternées et erreur

Si $a_n\geq0$, si $(a_n)$ décroît à partir d'un certain rang et si $a_n\to0$, la série alternée $\sum(-1)^n a_n$ converge. Le reste après une somme partielle vérifie

$$
|R_N|\leq a_{N+1}.
$$

Le signe de $R_N$ est celui du premier terme omis. On obtient donc à la fois un majorant d'erreur et un encadrement de la somme par deux sommes partielles consécutives.

## Exemple rédigé — Précision d'une approximation alternée

Posons $S=\sum_{n=0}^{+\infty}(-1)^n/(n+1)^2$ et $S_N=\sum_{n=0}^{N}(-1)^n/(n+1)^2$. Les termes $a_n=1/(n+1)^2$ décroissent vers zéro ; le critère alterné donne

$$
|S-S_N|\leq a_{N+1}=\frac1{(N+2)^2}.
$$

Pour garantir une erreur au plus $10^{-4}$, il suffit donc de choisir $N$ tel que $(N+2)^2\geq10^4$, par exemple $N=98$.

## À retenir

- Un critère qui ne conclut pas ne prouve ni convergence ni divergence.
- Le critère intégral demande une fonction positive, continue et décroissante.
- Pour une série alternée, le premier terme omis majore l'erreur sous les hypothèses du critère.
- Toujours préciser si l'erreur est bornée pour une somme partielle donnée ou si l'on affirme seulement la convergence.`,
        exercises: [
          {
            slug: "mpsi-series-exercice-quotient-non-concluant",
            title: "Un quotient limite égal à un",
            problem: String.raw`Pour chacune des séries $\sum_{n\geq1}1/n$ et $\sum_{n\geq1}1/n^2$ :

1. Calculer la limite du quotient de deux termes consécutifs.
2. Dire ce que conclut le critère de d'Alembert.
3. Déterminer la nature de la série par un autre argument.`,
            solution: String.raw`Pour $u_n=1/n$, le quotient $u_{n+1}/u_n=n/(n+1)$ tend vers $1$. Le critère de d'Alembert ne conclut pas. La série harmonique diverge, par exemple par comparaison intégrale avec $\int_1^{+\infty}dx/x$.

Pour $v_n=1/n^2$, le quotient $v_{n+1}/v_n=(n/(n+1))^2$ tend également vers $1$, et le même critère ne conclut pas. La série converge par comparaison intégrale avec $\int_1^{+\infty}dx/x^2$, qui est finie.`,
          },
          {
            slug: "mpsi-series-exercice-reste-integral",
            title: "Encadrer le reste d'une série de Riemann",
            problem: String.raw`On considère $\sum_{n\geq1}1/n^2$. À l'aide du critère intégral, encadrer le reste $R_N=\sum_{n=N+1}^{+\infty}1/n^2$, puis donner un encadrement numérique pour $R_4$.`,
            solution: String.raw`La fonction $f(x)=1/x^2$ est positive, continue et décroissante sur $[1,+\infty[$. Le contrôle intégral donne

$$
\int_{N+1}^{+\infty}\frac{dx}{x^2}\leq R_N\leq\int_N^{+\infty}\frac{dx}{x^2},
$$

soit

$$
\frac1{N+1}\leq R_N\leq\frac1N.
$$

Pour $N=4$, on obtient $1/5\leq R_4\leq1/4$.`,
          },
          {
            slug: "mpsi-series-exercice-erreur-alternee",
            title: "Garantir une précision pour une série alternée",
            problem: String.raw`On approche $S=\sum_{n=0}^{+\infty}(-1)^n/(n+1)^3$ par $S_N=\sum_{n=0}^{N}(-1)^n/(n+1)^3$.

1. Donner une majoration de $|S-S_N|$.
2. Déterminer une valeur de $N$ assurant une erreur strictement inférieure à $10^{-5}$.`,
            solution: String.raw`La suite $a_n=1/(n+1)^3$ est positive, décroissante et tend vers zéro. Le critère des séries alternées donne

$$
|S-S_N|\leq a_{N+1}=\frac1{(N+2)^3}.
$$

Il suffit donc que $(N+2)^3>10^5$. Comme $46^3=97336$ et $47^3=103823$, le choix $N=45$ donne $|S-S_{45}|\leq1/47^3<10^{-5}$.`,
          },
          {
            slug: "mpsi-series-exercice-choix-critere",
            title: "Choisir un critère de convergence",
            problem: String.raw`Étudier la convergence de

$$
\sum_{n\geq1}\frac{n+1}{n^3+1}
$$

en choisissant un critère adapté. Justifier que le terme général est positif et préciser son équivalent.`,
            solution: String.raw`Les termes sont positifs pour $n\geq1$. On a

$$
\frac{(n+1)/(n^3+1)}{1/n^2}
=\frac{n^2(n+1)}{n^3+1}\longrightarrow1,
$$

donc $(n+1)/(n^3+1)\sim1/n^2$. La série de Riemann $\sum1/n^2$ converge ; par comparaison par équivalent positif, la série proposée converge.`,
          },
        ],
      },
      {
        slug: "mpsi-familles-sommables-regroupements",
        title: "Familles sommables, regroupements et sommes doubles",
        category: "Analyse",
        order: 5,
        content: String.raw`# Familles sommables, regroupements et sommes doubles

## Objectifs

Savoir définir la somme d'une famille indexée par un ensemble dénombrable, reconnaître la sommabilité absolue, regrouper les termes sans changer la somme et calculer des sommes doubles lorsque les hypothèses le permettent.

## 1. Familles positives

Soit $(a_i)_{i\in I}$ une famille de réels positifs, où $I$ est un ensemble quelconque. On définit sa somme étendue par

$$
\sum_{i\in I}a_i=\sup\left\{\sum_{i\in F}a_i:\ F\subset I\text{ fini}\right\}.
$$

La famille est sommable si ce supremum est fini. Si $I$ est dénombrable, cela équivaut à la convergence d'une série obtenue en énumérant ses indices ; la valeur ne dépend pas de l'énumération.

Pour une famille positive, une somme finie ou dénombrable de sous-familles disjointes peut être calculée en regroupant les indices. Cette propriété permet notamment d'évaluer une somme double par lignes ou par colonnes.

## 2. Familles réelles ou complexes

Pour une famille réelle ou complexe $(u_i)_{i\in I}$, la sommabilité signifie que la famille $(|u_i|)_{i\in I}$ est sommable :

$$
\sum_{i\in I}|u_i|<+\infty.
$$

La somme de $(u_i)$ est alors bien définie et indépendante de l'ordre d'énumération. Toute partition dénombrable de $I$ en sous-ensembles $(I_k)$ vérifie

$$
\sum_{i\in I}u_i=\sum_k\left(\sum_{i\in I_k}u_i\right).
$$

Cette invariance par regroupement repose sur la convergence absolue ; elle n'est pas garantie pour une série seulement convergente.

## 3. Comparaison et opérations

Si $|u_i|\leq v_i$ pour tout $i$, avec $(v_i)$ sommable et positive, alors $(u_i)$ est sommable.

Les familles sommables sont stables par addition et multiplication par un scalaire. De plus,

$$
\left|\sum_{i\in I}u_i\right|\leq\sum_{i\in I}|u_i|.
$$

Pour un ensemble dénombrable $I$ et deux familles sommables $(u_i)$ et $(v_j)$,

$$
\sum_{(i,j)\in I\times J}|u_i v_j|
=\left(\sum_{i\in I}|u_i|\right)\left(\sum_{j\in J}|v_j|\right)<+\infty,
$$

et par conséquent

$$
\sum_{(i,j)\in I\times J}u_i v_j
=\left(\sum_{i\in I}u_i\right)\left(\sum_{j\in J}v_j\right).
$$


## 4. Méthode pour une somme double

Pour calculer $\sum_{(p,q)\in\mathbb N^2}u_{p,q}$ :

1. établir d'abord la sommabilité, souvent en majorant $\sum|u_{p,q}|$ ;
2. choisir un ordre de calcul, par lignes ou par colonnes ;
3. calculer la somme intérieure ;
4. justifier le passage à la somme extérieure et, si nécessaire, l'échange de l'ordre.

Si $u_{p,q}\geq0$, la somme totale peut être obtenue par lignes ou colonnes, même si elle vaut $+\infty$. Pour des termes de signes quelconques, on justifie l'échange par la sommabilité absolue.

## Exemple rédigé — Produit de deux séries géométriques

Pour $|x|<1$ et $|y|<1$, la famille $(x^p y^q)_{(p,q)\in\mathbb N^2}$ est sommable car

$$
\sum_{p,q\geq0}|x^p y^q|
=\left(\sum_{p\geq0}|x|^p\right)\left(\sum_{q\geq0}|y|^q\right)
=\frac1{(1-|x|)(1-|y|)}.
$$

On peut donc factoriser la somme :

$$
\sum_{p,q\geq0}x^p y^q
=\left(\sum_{p\geq0}x^p\right)\left(\sum_{q\geq0}y^q\right)
=\frac1{(1-x)(1-y)}.
$$


## À retenir

- Pour une famille de signes quelconques, établir la sommabilité absolue avant de réordonner ou regrouper.
- Une famille positive se somme par supremum des sous-sommes finies ; l'ordre ne joue aucun rôle.
- Pour factoriser une somme double, vérifier la sommabilité des facteurs et travailler avec des indices distincts.
- Une série convergente mais non absolument convergente ne peut pas être réordonnée sans précaution.`,
        exercises: [
          {
            slug: "mpsi-familles-exercice-somme-sur-z",
            title: "Sommer une famille indexée par les entiers",
            problem: String.raw`Pour $n\in\mathbb Z$, on pose $a_n=2^{-|n|}$.

1. Montrer que la famille $(a_n)_{n\in\mathbb Z}$ est sommable.
2. Calculer sa somme en séparant l'indice $0$ des indices positifs et négatifs.`,
            solution: String.raw`Les termes sont positifs et

$$
\sum_{n\in\mathbb Z}2^{-|n|}
=1+\sum_{n\geq1}2^{-n}+\sum_{n\geq1}2^{-n}.
$$

Les deux séries géométriques convergent et valent chacune $1$. La famille est donc sommable et sa somme vaut $1+1+1=3$.`,
          },
          {
            slug: "mpsi-familles-exercice-somme-double-geometrique",
            title: "Somme double géométrique",
            problem: String.raw`Soient $x,y\in\mathbb R$ tels que $|x|<1$ et $|y|<1$. Étudier la sommabilité de la famille $(x^p y^q)_{(p,q)\in\mathbb N^2}$, puis calculer sa somme.`,
            solution: String.raw`La somme des valeurs absolues se factorise, car les termes sont positifs :

$$
\sum_{p,q\geq0}|x|^p|y|^q
=\left(\sum_{p\geq0}|x|^p\right)\left(\sum_{q\geq0}|y|^q\right)
=\frac1{(1-|x|)(1-|y|)}<+\infty.
$$

La famille est donc sommable. On peut factoriser sa somme :

$$
\sum_{p,q\geq0}x^p y^q
=\left(\sum_{p\geq0}x^p\right)\left(\sum_{q\geq0}y^q\right)
=\frac1{(1-x)(1-y)}.
$$
`,
          },
          {
            slug: "mpsi-familles-exercice-regroupement-absolu",
            title: "Justifier un regroupement",
            problem: String.raw`On considère la famille $u_{p,q}=(-1)^{p+q}/(2^{p+q+2})$ pour $(p,q)\in\mathbb N^2$.

1. Montrer qu'elle est sommable.
2. Calculer sa somme en regroupant les termes de même indice $p+q$.`,
            solution: String.raw`1. La somme des valeurs absolues vaut

$$
\sum_{p,q\geq0}|u_{p,q}|
=\left(\sum_{p\geq0}2^{-p-1}\right)^2=1.
$$

La famille est donc sommable, ce qui autorise le regroupement.

2. Pour $p+q=k$, il existe $k+1$ couples d'entiers positifs ou nuls. La somme du bloc correspondant est $(k+1)(-1)^k/2^{k+2}$. Ainsi,

$$
\sum_{p,q\geq0}u_{p,q}
=\frac14\sum_{k\geq0}(k+1)\left(-\frac12\right)^k
=\frac14\frac1{(1+1/2)^2}=\frac19,
$$

où l'on utilise $\sum_{k\geq0}(k+1)r^k=1/(1-r)^2$ pour $|r|<1$.`,
          },
          {
            slug: "mpsi-familles-exercice-comparaison-double",
            title: "Tester la sommabilité d'une famille double",
            problem: String.raw`Pour $(p,q)\in\mathbb N^2$, on pose $u_{p,q}=1/(2^{p+q+2})$.

1. Justifier que la famille est sommable.
2. Calculer sa somme en sommant d'abord par rapport à $q$.`,
            solution: String.raw`Les termes sont positifs et

$$
\sum_{p,q\geq0}u_{p,q}
=\sum_{p\geq0}\frac1{2^{p+2}}\left(\sum_{q\geq0}\frac1{2^q}\right)
=\sum_{p\geq0}\frac1{2^{p+1}}=1.
$$

Le calcul donne une somme finie ; la famille positive est donc sommable, et sa somme vaut $1$.`,
          },
        ],
      },
      {
        slug: "mpsi-integrales-symetries-moyennes-inegalites",
        title: "Intégrales : symétries, valeurs moyennes et encadrements",
        category: "Analyse",
        order: 5,
        content: String.raw`# Intégrales : symétries, valeurs moyennes et encadrements

## Objectifs

Utiliser la parité et les changements de variable pour simplifier une intégrale, établir des encadrements par comparaison et interpréter la valeur moyenne d'une fonction continue.

## 1. Parité et symétrie

Si $f$ est paire et continue sur $[-a,a]$, alors

$$
\int_{-a}^{a}f(x)\,dx=2\int_0^a f(x)\,dx.
$$

Si $f$ est impaire, alors

$$
\int_{-a}^{a}f(x)\,dx=0.
$$

Ces formules résultent du changement de variable $x=-t$ sur $[-a,0]$. Avant de les appliquer, vérifier la symétrie de l'intervalle et la parité de l'intégrande.

Plus généralement, un changement de variable peut révéler une symétrie sans que l'intégrande soit explicitement paire. Par exemple, pour une fonction continue sur $[0,1]$,

$$
\int_0^1 f(x)\,dx=\int_0^1 f(1-x)\,dx.
$$

En additionnant ces égalités, on obtient

$$
2\int_0^1f(x)\,dx=\int_0^1\bigl(f(x)+f(1-x)\bigr)\,dx.
$$


## 2. Comparaison et encadrement

Si $m\leq f(x)\leq M$ sur $[a,b]$ avec $a\leq b$, alors

$$
m(b-a)\leq\int_a^b f(x)\,dx\leq M(b-a).
$$

Si $f\leq g$, alors $\int_a^b f\leq\int_a^b g$. Pour majorer une intégrale, on peut donc chercher une fonction simple qui domine l'intégrande ; pour la minorer, on cherche une minoration valable sur tout l'intervalle.

## 3. Valeur moyenne et théorème de la moyenne

La valeur moyenne de $f$ sur $[a,b]$, avec $a<b$, est

$$
\frac1{b-a}\int_a^b f(x)\,dx.
$$

Si $f$ est continue, le théorème de la moyenne pour les intégrales assure qu'il existe $c\in[a,b]$ tel que

$$
\int_a^b f(x)\,dx=f(c)(b-a).
$$

La valeur moyenne est donc une valeur effectivement prise par $f$. Ce résultat n'identifie généralement pas $c$ de façon unique.

## 4. Exemple rédigé — Intégrale d'une fonction impaire

Calculons $\int_{-2}^{2}(x^3+1)\,dx$. La fonction $x^3$ est impaire, donc son intégrale sur l'intervalle symétrique est nulle. La fonction constante $1$ a pour intégrale la longueur de l'intervalle. Ainsi

$$
\int_{-2}^{2}(x^3+1)\,dx=0+4=4.
$$


## À retenir

- La parité simplifie une intégrale seulement sur un intervalle symétrique.
- Une inégalité ponctuelle s'intègre en conservant le sens sur un intervalle orienté de gauche à droite.
- La valeur moyenne est l'intégrale divisée par la longueur de l'intervalle.
- Un changement de variable doit transformer à la fois l'intégrande, le différentiel et les bornes.`,
        exercises: [
          {
            slug: "mpsi-integrales-exercice-parite",
            title: "Exploiter la parité",
            problem: String.raw`Calculer sans primitive compliquée

$$
I=\int_{-2}^{2}(x^5+3x^2-1)\,dx.
$$
`,
            solution: String.raw`La fonction $x^5$ est impaire, donc son intégrale sur $[-2,2]$ est nulle. Les deux autres termes sont pairs :

$$
I=2\int_0^2(3x^2-1)\,dx
=2\left([x^3]_0^2-[x]_0^2\right)=2(8-2)=12.
$$
`,
          },
          {
            slug: "mpsi-integrales-exercice-encadrement",
            title: "Encadrer une intégrale par comparaison",
            problem: String.raw`Sans calculer de primitive, montrer que

$$
\frac12\leq\int_0^1\frac{dx}{1+x}\leq1.
$$

Préciser si les inégalités sont strictes.`,
            solution: String.raw`Pour $x\in[0,1]$, on a $1\leq1+x\leq2$, donc

$$
\frac12\leq\frac1{1+x}\leq1.
$$

En intégrant sur un intervalle de longueur $1$, on obtient l'encadrement demandé. Comme les inégalités sur l'intégrande sont strictes sauf en une extrémité et que la fonction est continue, les deux inégalités intégrales sont strictes :

$$
\frac12<\int_0^1\frac{dx}{1+x}<1.
$$
`,
          },
          {
            slug: "mpsi-integrales-exercice-valeur-moyenne",
            title: "Valeur moyenne d'une fonction",
            problem: String.raw`Calculer la valeur moyenne de $f(x)=x^2$ sur $[0,2]$. En déduire, à l'aide du théorème de la moyenne pour les intégrales, qu'il existe $c\in[0,2]$ tel que $c^2$ soit égal à cette valeur, puis déterminer $c$.`,
            solution: String.raw`La valeur moyenne vaut

$$
\frac12\int_0^2x^2\,dx=\frac12\left[\frac{x^3}{3}\right]_0^2=\frac43.
$$

Le théorème de la moyenne garantit un $c\in[0,2]$ tel que $c^2=4/3$. Comme $c\geq0$, on obtient $c=2/\sqrt3$.`,
          },
          {
            slug: "mpsi-integrales-exercice-symetrie-unite",
            title: "Symétrie par changement de variable",
            problem: String.raw`Soit $f$ continue sur $[0,1]$. En utilisant le changement de variable $t=1-x$, montrer que

$$
\int_0^1 f(x)\,dx=\int_0^1 f(1-x)\,dx.
$$

Utiliser ensuite le changement de variable $u=1+x^2$ pour calculer $\int_0^1\frac{x}{1+x^2}\,dx$.`,
            solution: String.raw`Avec $t=1-x$, on a $dx=-dt$ ; les bornes $x=0,1$ deviennent $t=1,0$. En inversant les bornes, on obtient

$$
\int_0^1f(x)\,dx=\int_0^1f(1-t)\,dt.
$$


Pour la seconde intégrale, posons $u=1+x^2$, donc $du=2x\,dx$. Les bornes deviennent $1$ et $2$ :

$$
\int_0^1\frac{x}{1+x^2}\,dx
=\frac12\int_1^2\frac{du}{u}
=\frac12[\ln u]_1^2=\frac12\ln2.
$$
`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Méthodes d'approximation et points fixes",
      slug: "mpsi-methodes-approximation",
      description:
        "Approximation de racines, méthode de Newton et itérations contractantes avec contrôle des erreurs.",
    },
    lessons: [
      {
        slug: "mpsi-approximation-racines-dichotomie-newton",
        title: "Approximation de racines : dichotomie et méthode de Newton",
        category: "Analyse",
        order: 1,
        content: String.raw`# Approximation de racines : dichotomie et méthode de Newton

## Objectifs

Construire des approximations certifiées de solutions d'équations, contrôler l'erreur par dichotomie et comprendre les conditions et limites de la méthode de Newton.

## 1. Dichotomie : existence et encadrement

Soit $f$ continue sur $[a_0,b_0]$ et telle que $f(a_0)f(b_0)<0$. Le théorème des valeurs intermédiaires garantit au moins une racine dans l'intervalle. On calcule le milieu $m_0=(a_0+b_0)/2$ et on conserve la moitié dont les valeurs aux extrémités ont des signes opposés. On répète cette opération.

Après $n$ subdivisions, l'intervalle conservé a une longueur $(b_0-a_0)/2^n$. Si la racine est unique, son milieu fournit une approximation d'erreur au plus

$$
\frac{b_0-a_0}{2^{n+1}}.
$$

La dichotomie est robuste : elle conserve un encadrement d'une racine, mais le nombre d'étapes nécessaire pour gagner des décimales croît linéairement avec le nombre de décimales visées.

## 2. Méthode de Newton

Pour résoudre $f(x)=0$, la méthode de Newton construit

$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},
$$

lorsque $f'(x_n)\neq0$. Géométriquement, $x_{n+1}$ est l'abscisse du point où la tangente au graphe en $(x_n,f(x_n))$ coupe l'axe des abscisses.

Si $f$ est deux fois continûment dérivable près d'une racine simple $\alpha$ et si l'initialisation est suffisamment proche, les itérés convergent en général rapidement ; l'erreur devient souvent approximativement quadratique. Cette méthode n'est pas automatiquement convergente : un choix initial éloigné, une dérivée petite ou nulle, ou un comportement global défavorable peuvent provoquer une divergence ou des itérations indéfinies.

Pour $f(x)=x^2-a$ avec $a>0$ et $x_n>0$, Newton donne

$$
x_{n+1}=\frac12\left(x_n+\frac a{x_n}\right).
$$

L'identité

$$
x_{n+1}-\sqrt a=\frac{(x_n-\sqrt a)^2}{2x_n}
$$

montre l'amélioration de l'approximation lorsque $x_n>0$.

## 3. Combiner robustesse et rapidité

Une stratégie fiable consiste à commencer par un intervalle où un changement de signe garantit une racine. On peut ensuite employer Newton si les itérés restent dans une région contrôlée ; conserver l'encadrement permet de détecter un pas dangereux et de revenir à une subdivision.

Les calculs décimaux ne constituent pas à eux seuls une preuve d'erreur. Un encadrement issu de la dichotomie ou une estimation théorique du reste est nécessaire pour certifier la précision.

## Exemple rédigé — Encadrer $\sqrt2$

La fonction $f(x)=x^2-2$ est continue et change de signe entre $1$ et $2$. Quatre étapes de dichotomie donnent successivement les intervalles

$$
[1,2],\quad [1,1.5],\quad[1.25,1.5],\quad[1.375,1.5],\quad[1.375,1.4375].
$$

La racine $\sqrt2$ est donc dans un intervalle de longueur $1/16$. Le milieu $1.40625$ l'approche à moins de $1/32$.

## À retenir

- La dichotomie exige continuité et changement de signe ; elle maintient un encadrement certifié.
- Après $n$ étapes, la longueur de l'intervalle est divisée par $2^n$.
- Newton est rapide près d'une racine simple, mais sa convergence n'est pas garantie par la seule formule.
- Distinguer une valeur numérique plausible d'une approximation assortie d'une preuve d'erreur.`,
        exercises: [
          {
            slug: "mpsi-approximation-exercice-dichotomie",
            title: "Quatre étapes de dichotomie",
            problem: String.raw`On veut approcher la racine positive de $f(x)=x^2-3$ à partir de l'intervalle $[1,2]$.

1. Vérifier qu'une racine appartient à cet intervalle.
2. Effectuer trois subdivisions par dichotomie et donner l'intervalle final.
3. Donner une borne d'erreur pour son milieu.`,
            solution: String.raw`On a $f(1)=-2<0$ et $f(2)=1>0$, donc le théorème des valeurs intermédiaires garantit une racine dans $]1,2[$.

Le milieu de $[1,2]$ est $3/2$, où $f(3/2)=-3/4<0$ : on conserve $[3/2,2]$. Le milieu vaut $7/4$, où $f(7/4)=1/16>0$ : on conserve $[3/2,7/4]$. Le milieu vaut $13/8$, où $f(13/8)=-23/64<0$ : on conserve $[13/8,7/4]$.

Après trois étapes, la longueur vaut $1/8$ ; le milieu approche la racine à moins de la moitié de cette longueur, soit $1/16$.`,
          },
          {
            slug: "mpsi-approximation-exercice-erreur-dichotomie",
            title: "Nombre d'étapes pour une précision donnée",
            problem: String.raw`Une racine est isolée dans un intervalle de longueur $3$. Combien d'étapes de dichotomie faut-il au minimum pour que le milieu de l'intervalle final ait une erreur au plus $10^{-3}$ ?`,
            solution: String.raw`Après $n$ étapes, la longueur est $3/2^n$, donc l'erreur du milieu est au plus $3/2^{n+1}$. On cherche

$$
\frac3{2^{n+1}}\leq10^{-3},\quad\text{soit}\quad 2^{n+1}\geq3000.
$$

Or $2^{11}=2048<3000$ et $2^{12}=4096\geq3000$. Le plus petit entier convenable est donc $n=11$.`,
          },
          {
            slug: "mpsi-newton-exercice-racine-carree",
            title: "Itérations de Newton pour une racine carrée",
            problem: String.raw`Pour approcher $\sqrt3$, on applique Newton à $f(x)=x^2-3$ avec $x_0=2$.

1. Écrire la relation de récurrence.
2. Calculer $x_1$ et $x_2$.
3. Vérifier que $x_1$ et $x_2$ sont des majorants de $\sqrt3$.`,
            solution: String.raw`La formule de Newton donne

$$
x_{n+1}=x_n-\frac{x_n^2-3}{2x_n}
=\frac12\left(x_n+\frac3{x_n}\right).
$$

Ainsi $x_1=(2+3/2)/2=7/4$, puis

$$
x_2=\frac12\left(\frac74+\frac{12}7\right)=\frac{97}{56}.
$$


On a $x_1>0$ et $x_1^2=49/16>3$, donc $x_1>\sqrt3$. Pour $x>0$, l'identité

$$
\frac12\left(x+\frac3x\right)-\sqrt3
=\frac{(x-\sqrt3)^2}{2x}\geq0
$$

montre que chaque nouvel itéré est supérieur ou égal à $\sqrt3$ ; en particulier, $x_2\geq\sqrt3$.`,
          },
          {
            slug: "mpsi-newton-exercice-premier-pas",
            title: "Calculer un pas de Newton",
            problem: String.raw`On souhaite résoudre $x^3-2=0$ par la méthode de Newton.

1. Écrire la formule d'itération.
2. Calculer le premier itéré à partir de $x_0=1$.
3. Expliquer pourquoi la méthode n'est pas définie si un itéré vaut $0$.`,
            solution: String.raw`Pour $f(x)=x^3-2$, on a $f'(x)=3x^2$. Lorsque $x_n\neq0$,

$$
x_{n+1}=x_n-\frac{x_n^3-2}{3x_n^2}
=\frac23x_n+\frac{2}{3x_n^2}.
$$

Pour $x_0=1$, on obtient $x_1=2/3+2/3=4/3$.

Si $x_n=0$, alors $f'(x_n)=0$ et le quotient définissant Newton n'existe pas. Il faut donc vérifier que les itérés restent dans le domaine où la dérivée ne s'annule pas.`,
          },
        ],
      },
      {
        slug: "mpsi-points-fixes-contractions",
        title: "Itérations de point fixe et contractions",
        category: "Analyse",
        order: 2,
        content: String.raw`# Itérations de point fixe et contractions

## Objectifs

Établir l'existence et l'unicité d'un point fixe sur un intervalle, prouver la convergence d'une itération et exploiter une constante de contraction pour contrôler l'erreur.

## 1. Point fixe et stabilité d'un intervalle

Un point fixe de $f$ est un réel $\ell$ tel que $f(\ell)=\ell$. Pour étudier l'itération

$$
x_{n+1}=f(x_n),
$$

on vérifie d'abord que $f$ envoie un intervalle $I$ dans lui-même et que $x_0\in I$. Cela garantit que tous les itérés restent dans $I$, mais ne suffit pas à prouver leur convergence.

Si $f$ est continue et si $x_n$ converge vers $\ell$, le passage à la limite dans la relation donne $f(\ell)=\ell$. L'équation de point fixe identifie donc une limite éventuelle ; elle n'établit pas à elle seule que la limite existe.

## 2. Contraction sur un intervalle

Une application $f:I\to I$ est contractante s'il existe $q\in[0,1[$ tel que

$$
|f(x)-f(y)|\leq q|x-y|\quad\text{pour tous }x,y\in I.
$$

Si $I$ est un intervalle fermé et si $f$ est contractante, il existe un unique point fixe $\ell\in I$. Pour tout $x_0\in I$, la suite définie par $x_{n+1}=f(x_n)$ converge vers $\ell$.

On peut vérifier la contraction par le théorème des accroissements finis : si $f$ est dérivable sur un intervalle et $|f'(x)|\leq q<1$ partout, alors $f$ est $q$-lipschitzienne.

## 3. Contrôle de l'erreur

La contraction donne, pour tout $n$,

$$
|x_n-\ell|\leq q^n|x_0-\ell|.
$$

Comme $\ell$ est souvent inconnu, une borne a posteriori utile s'écrit

$$
|x_n-\ell|\leq\frac{|x_{n+1}-x_n|}{1-q}.
$$

Cette estimation découle de la majoration de la queue par une série géométrique :

$$
|x_n-\ell|\leq\sum_{k=n}^{+\infty}|x_{k+1}-x_k|.
$$


## Exemple rédigé — Une contraction affine

Sur $I=[0,2]$, posons $f(x)=(x+2)/3$. Pour $x\in I$, $f(x)\in[2/3,4/3]\subseteq I$. De plus, $|f(x)-f(y)|=|x-y|/3$, donc $f$ est contractante de constante $q=1/3$.

Son point fixe vérifie $\ell=(\ell+2)/3$, donc $\ell=1$. Pour l'itération issue de $x_0=0$, on a $x_n=1-3^{-n}$ et

$$
|x_n-\ell|=3^{-n}.
$$

La borne a posteriori donne aussi $|x_n-\ell|\leq |x_{n+1}-x_n|/(1-1/3)$.

## À retenir

- Vérifier séparément la stabilité de l'intervalle et la propriété de contraction.
- Une contraction fournit existence, unicité et convergence depuis tout point initial de l'intervalle.
- La seule résolution de $f(x)=x$ ne prouve pas la convergence des itérés.
- Utiliser la borne a posteriori lorsque le point fixe est inconnu.`,
        exercises: [
          {
            slug: "mpsi-point-fixe-exercice-affine",
            title: "Étudier une itération affine contractante",
            problem: String.raw`Sur $I=[0,2]$, on pose $f(x)=(x+2)/3$ et $x_0=0$, $x_{n+1}=f(x_n)$.

1. Vérifier que $f(I)\subseteq I$ et établir que $f$ est contractante.
2. Déterminer son point fixe.
3. Donner $x_n$ et une borne d'erreur.`,
            solution: String.raw`Pour $x\in[0,2]$, $f(x)\in[2/3,4/3]\subseteq[0,2]$. De plus,

$$
|f(x)-f(y)|=\frac13|x-y|,
$$

donc $f$ est contractante de constante $q=1/3$.

Le point fixe vérifie $\ell=(\ell+2)/3$, donc $\ell=1$. En posant $e_n=x_n-1$, on obtient $e_{n+1}=e_n/3$ et $e_0=-1$. Ainsi

$$
x_n=1-3^{-n},\qquad |x_n-\ell|=3^{-n}.
$$
`,
          },
          {
            slug: "mpsi-point-fixe-exercice-cosinus",
            title: "Itérer la fonction cosinus",
            problem: String.raw`On considère $f(x)=\cos x$ sur $I=[0,1]$.

1. Montrer que $f(I)\subseteq I$.
2. Montrer que $f$ est contractante sur $I$.
3. Que peut-on conclure pour la suite $x_{n+1}=\cos(x_n)$, quel que soit $x_0\in I$ ?`,
            solution: String.raw`Sur $[0,1]$, $\cos x\in[\cos1,1]\subseteq[0,1]$, donc $f(I)\subseteq I$. On a $|f'(x)|=|\sin x|\leq\sin1<1$ sur $I$. Le théorème des accroissements finis donne

$$
|\cos x-\cos y|\leq(\sin1)|x-y|.
$$

La fonction est contractante. Elle admet un unique point fixe dans $I$, et l'itération converge vers celui-ci pour tout $x_0\in I$.`,
          },
          {
            slug: "mpsi-point-fixe-exercice-contraction-erreur",
            title: "Borne a posteriori d'une itération",
            problem: String.raw`Une application contractante de constante $q=1/4$ produit deux itérés consécutifs $x_6=0.8$ et $x_7=0.82$. Majorer la distance entre $x_6$ et le point fixe $\ell$.`,
            solution: String.raw`La borne a posteriori donne

$$
|x_6-\ell|\leq\frac{|x_7-x_6|}{1-q}
=\frac{0.02}{3/4}=\frac{2}{75}\approx0.0267.
$$
`,
          },
          {
            slug: "mpsi-point-fixe-exercice-intervalle-stable",
            title: "Séparer stabilité et convergence",
            problem: String.raw`Soit $f:[-1,1]\to[-1,1]$ définie par $f(x)=-x$. La suite est définie par $x_{n+1}=f(x_n)$.

1. L'intervalle est-il stable par $f$ ?
2. La fonction est-elle contractante sur $[-1,1]$ ?
3. Décrire la suite selon $x_0$ et expliquer pourquoi la stabilité seule n'assure pas la convergence.`,
            solution: String.raw`1. Oui : si $x\in[-1,1]$, alors $-x\in[-1,1]$.

2. On a $|f(x)-f(y)|=|x-y|$ ; le meilleur coefficient de Lipschitz est $1$, donc $f$ n'est pas contractante au sens où le coefficient doit être strictement inférieur à $1$.

3. On a $x_{2n}=x_0$ et $x_{2n+1}=-x_0$. Si $x_0\neq0$, ces deux sous-suites ont des limites distinctes et la suite ne converge pas. Si $x_0=0$, elle est constante. L'exemple montre que la stabilité empêche les itérés de sortir de l'intervalle, mais ne garantit pas la convergence.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Intégrales généralisées et critères de convergence",
      slug: "mpsi-integrales-generalisees",
      description:
        "Convergence des intégrales impropres aux bornes infinies et aux singularités, comparaison et estimation des queues.",
    },
    lessons: [
      {
        slug: "mpsi-integrales-generalisees-convergence",
        title: "Intégrales généralisées : convergence et comparaison",
        category: "Analyse",
        order: 1,
        content: String.raw`# Intégrales généralisées : convergence et comparaison

## Objectifs

Définir une intégrale impropre par limite, distinguer convergence et divergence aux bornes, appliquer les modèles de Riemann et comparer des intégrandes positives.

## 1. Borne supérieure infinie

Pour $f$ continue sur $[a,+\infty[$, l'intégrale généralisée est définie par

$$
\int_a^{+\infty}f(x)\,dx
=\lim_{A\to+\infty}\int_a^A f(x)\,dx,
$$

si cette limite existe et est finie. Pour une intégrale de signe variable, on examine en général la convergence absolue, c'est-à-dire $\int_a^{+\infty}|f(x)|\,dx$.

Le modèle de Riemann à l'infini vérifie

$$
\int_1^{+\infty}\frac{dx}{x^\alpha}
\begin{cases}
\text{converge},&\alpha>1,\\
\text{diverge},&\alpha\leq1.
\end{cases}
$$

Lorsque $\alpha>1$, le calcul donne

$$
\int_A^{+\infty}\frac{dx}{x^\alpha}
=\frac{A^{1-\alpha}}{\alpha-1}\quad(A\geq1).
$$

Cette quantité mesure la queue omise après le point $A$.

## 2. Singularité à une borne finie

Si $f$ est continue sur $]a,b]$ mais non définie ou non bornée en $a$, on pose

$$
\int_a^b f(x)\,dx
=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^b f(x)\,dx,
$$

lorsque cette limite est finie. Pour le modèle de Riemann,

$$
\int_0^1\frac{dx}{x^\alpha}
\begin{cases}
\text{converge},&\alpha<1,\\
\text{diverge},&\alpha\geq1.
\end{cases}
$$

Le seuil diffère de celui à l'infini ; il faut identifier la borne singulière et refaire l'étude dans le bon sens.

## 3. Comparaison et équivalents

Pour $f,g\geq0$ continues à partir d'un certain point :

- si $f\leq g$ et $\int g$ converge, alors $\int f$ converge ;
- si $f\geq g$ et $\int g$ diverge, alors $\int f$ diverge ;
- si $f(x)\sim g(x)$ à la borne impropre, les deux intégrales sont de même nature.

Ces conclusions s'appliquent localement près de la borne singulière ou pour $x$ assez grand dans une intégrale à l'infini. Un équivalent de signe quelconque s'utilise en général sur les valeurs absolues pour prouver la convergence absolue.

## 4. Séparer les bornes impropres

Une intégrale présentant plusieurs singularités ou deux bornes infinies converge seulement si chacune des parties correspondantes converge. On découpe l'intervalle en un point régulier, puis on traite chaque limite séparément. Il ne faut pas compenser deux divergences de signes opposés par une valeur principale, sauf si cette notion est explicitement demandée.

## Exemple rédigé — Une intégrale à l'infini

Pour $A\geq1$,

$$
\int_1^A\frac{dx}{x^2}
=\left[-\frac1x\right]_1^A=1-\frac1A.
$$

La limite vaut $1$, donc l'intégrale converge. Le reste après $A$ est exactement $1/A$.

## À retenir

- Une intégrale impropre est une limite ; calculer une primitive ne suffit pas sans étudier cette limite.
- À l'infini, $x^{-\alpha}$ est intégrable si et seulement si $\alpha>1$.
- Près de zéro, $x^{-\alpha}$ est intégrable si et seulement si $\alpha<1$.
- En présence de plusieurs bornes impropres, vérifier séparément chaque contribution.`,
        exercises: [
          {
            slug: "mpsi-integrales-impropres-exercice-riemann-infinie",
            title: "Modèle de Riemann à l'infini",
            problem: String.raw`Étudier la convergence et calculer, lorsqu'elle existe,

$$
\int_1^{+\infty}\frac{dx}{x^{3/2}}.
$$

Donner aussi le reste après $A\geq1$.`,
            solution: String.raw`L'exposant $3/2$ est supérieur à $1$, donc l'intégrale converge. Pour $B>A\geq1$,

$$
\int_A^B x^{-3/2}\,dx
=\left[-2x^{-1/2}\right]_A^B
=\frac2{\sqrt A}-\frac2{\sqrt B}.
$$

En faisant tendre $B$ vers $+\infty$, on obtient

$$
\int_A^{+\infty}\frac{dx}{x^{3/2}}=\frac2{\sqrt A}.
$$

En particulier, l'intégrale totale vaut $2$ et son reste après $A$ vaut $2/\sqrt A$.`,
          },
          {
            slug: "mpsi-integrales-impropres-exercice-singularite-zero",
            title: "Modèle de Riemann près de zéro",
            problem: String.raw`Étudier la convergence de

$$
\int_0^1\frac{dx}{\sqrt x}\qquad\text{et}\qquad\int_0^1\frac{dx}{x^{3/2}}.
$$

Calculer la première intégrale.`,
            solution: String.raw`Pour $\int_0^1x^{-\alpha}\,dx$, le critère de Riemann près de zéro donne la convergence si et seulement si $\alpha<1$.

Dans la première intégrale, $\alpha=1/2<1$ et

$$
\int_\varepsilon^1x^{-1/2}\,dx=[2\sqrt x]_\varepsilon^1
=2-2\sqrt\varepsilon\longrightarrow2.
$$

Elle converge et vaut $2$.

Dans la seconde, $\alpha=3/2>1$. On a $\int_\varepsilon^1x^{-3/2}\,dx=2(\varepsilon^{-1/2}-1)\to+\infty$, donc elle diverge.`,
          },
          {
            slug: "mpsi-integrales-impropres-exercice-comparaison",
            title: "Comparer à un modèle intégrable",
            problem: String.raw`Étudier la convergence de

$$
\int_1^{+\infty}\frac{dx}{x^2+\sqrt x}.
$$

Justifier précisément la comparaison utilisée.`,
            solution: String.raw`Pour $x\geq1$, on a $x^2+\sqrt x\geq x^2$, donc

$$
0\leq\frac1{x^2+\sqrt x}\leq\frac1{x^2}.
$$

Or $\int_1^{+\infty}x^{-2}\,dx$ converge. Le critère de comparaison assure donc la convergence de l'intégrale proposée.`,
          },
          {
            slug: "mpsi-integrales-impropres-exercice-logarithme",
            title: "Une singularité logarithmique",
            problem: String.raw`Étudier la convergence de

$$
\int_0^1|\ln x|\,dx.
$$

On pourra utiliser une primitive de $\ln x$ et passer à la limite.`,
            solution: String.raw`Sur $]0,1]$, $|\ln x|=-\ln x$. Une primitive de $-\ln x$ est $-x\ln x+x$. Ainsi, pour $\varepsilon>0$,

$$
\int_\varepsilon^1|\ln x|\,dx
=1+\varepsilon\ln\varepsilon-\varepsilon.
$$

Comme $\varepsilon\ln\varepsilon\to0$ et $\varepsilon\to0$, la limite vaut $1$. L'intégrale converge et vaut $1$.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Dénombrement et probabilités discrètes",
      slug: "mpsi-denombrement-probabilites",
      description:
        "Combinatoire élémentaire, probabilités sur un univers fini et variables aléatoires finies.",
    },
    lessons: [
      {
        slug: "mpsi-denombrement-combinatoire",
        title: "Dénombrement : arrangements, combinaisons et binôme",
        category: "Probabilités",
        order: 1,
        content: String.raw`# Dénombrement : arrangements, combinaisons et binôme

## 1. Principes de dénombrement

Si une expérience se déroule en deux étapes avec $p$ choix à la première et $q$ choix à la seconde, elle admet $pq$ issues. Pour des choix successifs indépendants en nombre, on multiplie les cardinalités.

Si un ensemble est réunion disjointe de parties de cardinalités $p$ et $q$, son cardinal est $p+q$.

## 2. Permutations, arrangements et combinaisons

- Permutations de $n$ objets distincts : $n!$.
- Listes ordonnées de $k$ objets distincts choisis parmi $n$ : $A_n^k=n!/(n-k)!$.
- Sous-ensembles de $k$ éléments parmi $n$ : $\binom nk=n!/(k!(n-k)!)$.

La distinction entre arrangement et combinaison dépend de l'importance de l'ordre. Tirer trois cartes successivement sans remise et tirer une main de trois cartes ne décrivent pas les mêmes issues si l'ordre est conservé.

## 3. Coefficients binomiaux

Le nombre $\binom nk$ compte les sous-ensembles à $k$ éléments d'un ensemble à $n$ éléments. Les identités utiles sont

$$
\binom nk=\binom n{n-k},\qquad \binom nk+\binom n{k+1}=\binom{n+1}{k+1}.
$$

Le binôme de Newton affirme

$$
(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.
$$


## 4. Exemple rédigé

Une équipe de 3 personnes est choisie parmi 8. L'ordre des membres de l'équipe ne compte ; il y a donc $\binom83=56$ équipes possibles. Si un président, un secrétaire et un trésorier doivent être désignés parmi 8 personnes distinctes, les rôles sont ordonnés et il y a $8\cdot7\cdot6=336$ choix.

## À retenir

- Additionner les cas disjoints et multiplier les choix successifs.
- Demander si l'ordre compte et s'il y a remise avant de choisir la formule.
- Vérifier que les objets sont distincts et les rôles éventuels différenciés.`,
        exercises: [
          {
            slug: "mpsi-denombrement-exercice-equipe",
            title: "Choisir une équipe et attribuer des rôles",
            problem: String.raw`Parmi 10 étudiants :

1. Combien d'équipes de 4 peut-on former ?
2. Combien de façons de choisir un président et un vice-président distincts ?
3. Interpréter la différence entre les deux calculs.`,
            solution: String.raw`1. L'ordre ne compte pas : $\binom{10}{4}=10!/(4!6!)=210$.

2. Les postes sont distincts : il y a $10$ choix de président puis $9$ choix de vice-président, soit $90$ possibilités.

3. Une équipe est un sous-ensemble ; l'échange de deux membres ne crée pas une nouvelle équipe. Les fonctions sont des rôles ordonnés, donc permuter les personnes change l'attribution.`,
          },
          {
            slug: "mpsi-denombrement-exercice-binome",
            title: "Coefficient d'un terme dans un binôme",
            problem: String.raw`Développer $(2x-1)^4$ et déterminer le coefficient de $x^2$.`,
            solution: String.raw`Par le binôme de Newton,

$$
(2x-1)^4=\sum_{k=0}^4\binom4k(2x)^k(-1)^{4-k}.
$$

Le terme en $x^2$ correspond à $k=2$ et vaut $\binom42(2x)^2(-1)^2=6\cdot4x^2=24x^2$.
Le développement complet est $16x^4-32x^3+24x^2-8x+1$.`,
          },
          {
            slug: "mpsi-denombrement-exercice-mots",
            title: "Dénombrement de codes",
            problem: String.raw`Un code est une suite de 4 chiffres (de 0 à 9).

1. Combien de codes sont possibles si les répétitions sont autorisées ?
2. Combien si les chiffres doivent être distincts ?
3. Dans les deux cas, le code peut-il commencer par zéro ?`,
            solution: String.raw`1. Chaque position a 10 choix, donc $10^4=10000$ codes.

2. Sans répétition, les choix sont successivement $10,9,8,7$, soit $10\cdot9\cdot8\cdot7=5040$.

3. Un code est une suite de chiffres, et non un entier à quatre chiffres : un zéro initial est autorisé dans les deux cas. Si l'énoncé demandait un entier à quatre chiffres, le premier chiffre ne pourrait pas être nul.`,
          },
        ],
      },
      {
        slug: "mpsi-probabilites-univers-fini",
        title: "Probabilités sur un univers fini et conditionnement",
        category: "Probabilités",
        order: 2,
        content: String.raw`# Probabilités sur un univers fini et conditionnement

## 1. Univers fini et probabilité

Un univers fini $\Omega$ est l'ensemble des issues possibles. Une probabilité $P$ associe à chaque événement $A\subseteq\Omega$ un nombre de $[0,1]$, avec $P(\Omega)=1$ et additivité sur les événements incompatibles.

Si toutes les issues sont équiprobables, $P(A)=|A|/|\Omega|$. Ne pas utiliser cette formule sans avoir justifié l'équiprobabilité.

## 2. Formule de conditionnement

Si $P(B)>0$, la probabilité conditionnelle de $A$ sachant $B$ est

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

La formule des probabilités composées donne $P(A\cap B)=P(B)P(A\mid B)$.

Si $(B_i)$ est une partition de $\Omega$ avec $P(B_i)>0$, la formule des probabilités totales s'écrit

$$
P(A)=\sum_iP(B_i)P(A\mid B_i).
$$

La formule de Bayes permet d'inverser le conditionnement :

$$
P(B_j\mid A)=\frac{P(B_j)P(A\mid B_j)}{\sum_iP(B_i)P(A\mid B_i)}.
$$


## 3. Indépendance

Deux événements $A,B$ sont indépendants si $P(A\cap B)=P(A)P(B)$. Si $P(B)>0$, cela équivaut à $P(A\mid B)=P(A)$. L'indépendance n'est pas synonyme d'incompatibilité.

## 4. Variables aléatoires finies

Une variable aléatoire $X$ associe un réel à chaque issue. Sa loi est donnée par les probabilités $P(X=x)$. L'espérance est

$$
\mathbb E(X)=\sum_x xP(X=x),
$$

et la variance

$$
\operatorname{Var}(X)=\mathbb E[(X-\mathbb E X)^2]=\mathbb E(X^2)-(\mathbb E X)^2.
$$

Pour $a,b\in\mathbb R$, $\mathbb E(aX+b)=a\mathbb E(X)+b$ et $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.

## 5. Loi binomiale

Si $X$ compte le nombre de succès de $n$ épreuves de Bernoulli indépendantes, chacune de probabilité de succès $p$, alors

$$
P(X=k)=\binom nkp^k(1-p)^{n-k},\quad k=0,\ldots,n.
$$

Son espérance est $np$ et sa variance $np(1-p)$.

## Exemple rédigé — Test imparfait

Une maladie touche $1\%$ d'une population. Un test est positif chez $99\%$ des malades et chez $5\%$ des personnes non malades. Si $M$ désigne « être malade » et $T$ « test positif », alors

$$
P(M\mid T)=\frac{P(M)P(T\mid M)}{P(M)P(T\mid M)+P(\overline M)P(T\mid\overline M)}
=\frac{0.01\cdot0.99}{0.01\cdot0.99+0.99\cdot0.05}\approx0.167.
$$

La sensibilité élevée ne signifie donc pas que la probabilité d'être malade après un test positif est élevée ; la prévalence intervient.

## À retenir

- Distinguer probabilité conditionnelle, intersection et indépendance.
- Organiser une partition avant d'appliquer la formule des probabilités totales.
- Pour une loi, vérifier que les probabilités somment à $1$.
- La variance se calcule sans dimension et est toujours positive ou nulle.`,
        exercises: [
          {
            slug: "mpsi-probabilites-exercice-conditionnement",
            title: "Conditionnement et Bayes",
            problem: String.raw`Une urne A est choisie avec probabilité $1/3$ et contient 2 boules rouges sur 5. Une urne B est choisie avec probabilité $2/3$ et contient 4 boules rouges sur 5. On tire une boule après le choix de l'urne.

1. Calculer la probabilité de tirer une boule rouge.
2. Sachant que la boule est rouge, calculer la probabilité que l'urne A ait été choisie.`,
            solution: String.raw`1. Par la formule des probabilités totales,

$$
P(R)=\frac13\cdot\frac25+\frac23\cdot\frac45=\frac2{15}+\frac8{15}=\frac23.
$$


2. Par Bayes,

$$
P(A\mid R)=\frac{P(A)P(R\mid A)}{P(R)}=\frac{(1/3)(2/5)}{2/3}=\frac15.
$$

`,
          },
          {
            slug: "mpsi-probabilites-exercice-variable-finie",
            title: "Espérance et variance d'une loi finie",
            problem: String.raw`Une variable $X$ prend les valeurs $0,1,2$ avec probabilités respectives $1/4,1/2,1/4$.

1. Vérifier qu'il s'agit d'une loi.
2. Calculer $\mathbb E(X)$ et $\mathbb E(X^2)$.
3. Calculer $\operatorname{Var}(X)$.`,
            solution: String.raw`1. $1/4+1/2+1/4=1$ et chaque probabilité est positive : c'est une loi.

2. $\mathbb E(X)=0\cdot1/4+1\cdot1/2+2\cdot1/4=1$. De même, $\mathbb E(X^2)=0+1/2+4/4=3/2$.

3. $\operatorname{Var}(X)=\mathbb E(X^2)-(\mathbb E X)^2=3/2-1=1/2$.`,
          },
          {
            slug: "mpsi-probabilites-exercice-binomial",
            title: "Loi binomiale",
            problem: String.raw`On effectue 5 lancers indépendants d'une pièce équilibrée et $X$ désigne le nombre de faces.

1. Donner la loi de $X$.
2. Calculer $P(X=2)$.
3. Donner l'espérance et la variance de $X$.`,
            solution: String.raw`1. Les cinq lancers sont indépendants et la probabilité d'une face vaut $1/2$, donc $X\sim\mathcal B(5,1/2)$.

2. $P(X=2)=\binom52(1/2)^2(1/2)^3=10/32=5/16$.

3. $\mathbb E(X)=np=5/2$ et $\operatorname{Var}(X)=np(1-p)=5/4$.`,
          },
        ],
      },
      {
        slug: "mpsi-variables-aleatoires-indicatrices-covariance",
        title: "Sommes de variables aléatoires, indicatrices et covariance",
        category: "Probabilités",
        order: 3,
        content: String.raw`# Sommes de variables aléatoires, indicatrices et covariance

## 1. Linéarité de l'espérance

Pour deux variables aléatoires finies $X,Y$ et des réels $a,b$,

$$
\mathbb E(aX+bY)=a\mathbb E(X)+b\mathbb E(Y).
$$

Cette identité ne nécessite pas l'indépendance.

L'indicatrice d'un événement $A$ est la variable $\mathbf 1_A$ qui vaut $1$ sur $A$ et $0$ ailleurs. On a

$$
\mathbb E(\mathbf 1_A)=P(A),\qquad \operatorname{Var}(\mathbf 1_A)=P(A)(1-P(A)).
$$

Si $N$ compte le nombre d'événements $A_1,\ldots,A_n$ réalisés, alors $N=\sum_{i=1}^n\mathbf 1_{A_i}$ et

$$
\mathbb E(N)=\sum_{i=1}^nP(A_i),
$$

sans hypothèse d'indépendance.

## 2. Variance et covariance

La covariance de $X$ et $Y$ est

$$
\operatorname{Cov}(X,Y)=\mathbb E\bigl((X-\mathbb E X)(Y-\mathbb E Y)\bigr)
=\mathbb E(XY)-\mathbb E(X)\mathbb E(Y).
$$

Elle mesure une dépendance linéaire et peut être positive, négative ou nulle. Si $X$ et $Y$ sont indépendantes, alors $\mathbb E(XY)=\mathbb E(X)\mathbb E(Y)$, donc leur covariance est nulle. La réciproque n'est pas vraie en général.

Pour tous $a,b\in\mathbb R$,

$$
\operatorname{Var}(aX+bY)
=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\operatorname{Cov}(X,Y).
$$

En particulier, si $X$ et $Y$ sont indépendantes,

$$
\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y).
$$

L'indépendance est une condition suffisante ; une covariance nulle seule ne permet pas de conclure à l'addition des variances.

## 3. Exemple rédigé — Compter des succès

On effectue $n$ épreuves, pas nécessairement indépendantes, et $A_i$ désigne le succès à l'épreuve $i$. Le nombre total de succès vaut $N=\sum_i\mathbf 1_{A_i}$. Par linéarité,

$$
\mathbb E(N)=\sum_iP(A_i).
$$

Si les probabilités de succès sont toutes égales à $p$, alors $\mathbb E(N)=np$, même si les épreuves sont dépendantes. Pour calculer la variance, il faut en revanche étudier les covariances entre les indicatrices.

## À retenir

- L'espérance est linéaire sans condition d'indépendance.
- L'indicatrice traduit un dénombrement en somme de variables simples.
- La variance d'une somme contient un terme de covariance.
- L'indépendance entraîne une covariance nulle, mais la réciproque est fausse en général.`,
        exercises: [
          {
            slug: "mpsi-probas-exercice-esperance-indicatrices",
            title: "Espérance d'un nombre de succès",
            problem: String.raw`Trois événements $A_1,A_2,A_3$ ont pour probabilités respectives $1/2$, $1/3$ et $1/4$. On note $N$ le nombre de ces événements qui sont réalisés.

1. Écrire $N$ à l'aide d'indicatrices.
2. Calculer $\mathbb E(N)$ sans supposer les événements indépendants.`,
            solution: String.raw`On a $N=\mathbf 1_{A_1}+\mathbf 1_{A_2}+\mathbf 1_{A_3}$. Par linéarité de l'espérance,

$$
\mathbb E(N)=P(A_1)+P(A_2)+P(A_3)=\frac12+\frac13+\frac14=\frac{13}{12}.
$$

Aucune indépendance n'est requise pour ce calcul.`,
          },
          {
            slug: "mpsi-probas-exercice-variance-somme-independante",
            title: "Variance d'une somme indépendante",
            problem: String.raw`Soient $X$ et $Y$ indépendantes, avec $X\sim\mathcal B(2,1/2)$ et $Y\sim\mathcal B(1,1/3)$. Calculer $\mathbb E(X+Y)$ et $\operatorname{Var}(X+Y)$.`,
            solution: String.raw`On a $\mathbb E(X)=2\cdot\frac12=1$ et $\operatorname{Var}(X)=2\cdot\frac12\cdot\frac12=\frac12$. De même, $\mathbb E(Y)=\frac13$ et $\operatorname{Var}(Y)=\frac13\cdot\frac23=\frac29$.

Par linéarité, $\mathbb E(X+Y)=1+\frac13=\frac43$. L'indépendance donne une covariance nulle, donc

$$
\operatorname{Var}(X+Y)=\frac12+\frac29=\frac{13}{18}.
$$
`,
          },
          {
            slug: "mpsi-probas-exercice-covariance-dependance",
            title: "La covariance dans un cas dépendant",
            problem: String.raw`On lance une pièce équilibrée une fois. Soit $X$ l'indicatrice de l'événement « obtenir pile » et posons $Y=X$.

1. Calculer $\mathbb E(X)$, $\operatorname{Var}(X)$ et $\operatorname{Cov}(X,Y)$.
2. Calculer $\operatorname{Var}(X+Y)$ et vérifier la formule avec covariance.
3. Pourquoi ne peut-on pas additionner simplement les variances ici ?`,
            solution: String.raw`Comme $X=Y$ suit une loi de Bernoulli de paramètre $1/2$, $\mathbb E(X)=1/2$ et $\operatorname{Var}(X)=1/4$. De plus,

$$
\operatorname{Cov}(X,Y)=\operatorname{Cov}(X,X)=\operatorname{Var}(X)=\frac14.
$$


Puis $X+Y=2X$, donc $\operatorname{Var}(X+Y)=4\operatorname{Var}(X)=1$. La formule générale donne bien

$$
\operatorname{Var}(X+Y)=\frac14+\frac14+2\cdot\frac14=1.
$$

Les variables sont dépendantes ; le terme de covariance ne s'annule pas.`,
          },
          {
            slug: "mpsi-probas-exercice-loi-somme-bernoulli",
            title: "Loi de la somme de deux Bernoulli indépendantes",
            problem: String.raw`Soient $X\sim\mathcal B(1,1/3)$ et $Y\sim\mathcal B(1,1/2)$ indépendantes. Déterminer la loi de $S=X+Y$, puis vérifier son espérance et sa variance par les formules de somme.`,
            solution: String.raw`Par indépendance,

$$
P(S=0)=P(X=0)P(Y=0)=\frac23\cdot\frac12=\frac13,
$$


$$
P(S=2)=P(X=1)P(Y=1)=\frac13\cdot\frac12=\frac16,
$$

et $P(S=1)=1-\frac13-\frac16=\frac12$.

Ainsi $\mathbb E(S)=0\cdot\frac13+1\cdot\frac12+2\cdot\frac16=\frac56$. Les formules individuelles donnent également $\mathbb E(X)+\mathbb E(Y)=1/3+1/2=5/6$.

La variance de la loi obtenue vaut

$$
\mathbb E(S^2)-\mathbb E(S)^2
=\left(\frac12+4\cdot\frac16\right)-\frac{25}{36}
=\frac76-\frac{25}{36}=\frac{17}{36}.
$$

De leur côté, $\operatorname{Var}(X)=2/9$ et $\operatorname{Var}(Y)=1/4$, donc leur somme vaut $2/9+1/4=17/36$, comme attendu.`,
          },
        ],
      },
    ],
  },
  {
    module: {
      name: "Algèbre linéaire : orthogonalité et projections",
      slug: "mpsi-algebre-lineaire-orthogonalite",
      description:
        "Produits scalaires, orthogonalité, orthonormalisation de Gram-Schmidt et projections dans les espaces euclidiens.",
    },
    lessons: [
      {
        slug: "mpsi-orthogonalite-gram-schmidt-projections",
        title: "Orthogonalité, procédé de Gram-Schmidt et projections",
        category: "Algèbre",
        order: 1,
        content: String.raw`# Orthogonalité, procédé de Gram-Schmidt et projections

## Objectifs

Savoir exploiter un produit scalaire, construire une base orthonormée, déterminer une projection orthogonale et justifier qu'elle fournit le meilleur approximant dans un sous-espace.

## 1. Orthogonalité et inégalité de Cauchy-Schwarz

Dans un espace euclidien $E$, la norme associée au produit scalaire est $\|x\|=\sqrt{\langle x,x\rangle}$. Deux vecteurs $x,y$ sont orthogonaux lorsque $\langle x,y\rangle=0$. L'identité de Pythagore s'écrit alors

$$
\|x+y\|^2=\|x\|^2+\|y\|^2.
$$

Pour tous $x,y\in E$, l'inégalité de Cauchy-Schwarz donne

$$
|\langle x,y\rangle|\leq \|x\|\,\|y\|.
$$

Si $y\neq0$, elle se démontre en utilisant la positivité de $\|x-ty\|^2$ pour tout réel $t$. Le cas d'égalité a lieu exactement lorsque $x$ et $y$ sont colinéaires. En particulier, $|\langle x,y\rangle|/(\|x\|\|y\|)$ appartient à $[0,1]$ lorsque les deux vecteurs sont non nuls.

Pour une partie $F\subseteq E$, son orthogonal est

$$
F^\perp=\{x\in E:\ \forall y\in F,\ \langle x,y\rangle=0\}.
$$

Lorsque $F$ est un sous-espace, $F^\perp$ est un sous-espace et $E=F\oplus F^\perp$. En dimension finie, $\dim F^\perp=\dim E-\dim F$.

## 2. Bases orthonormées et procédé de Gram-Schmidt

Une famille $(e_1,\ldots,e_p)$ est orthonormée si $\langle e_i,e_j\rangle=0$ pour $i\neq j$ et $\|e_i\|=1$ pour tout $i$. Si elle est une base, les coordonnées de $x$ sont simplement $\langle x,e_i\rangle$ :

$$
x=\sum_{i=1}^{p}\langle x,e_i\rangle e_i.
$$

À partir d'une famille libre $(v_1,\ldots,v_p)$, le procédé de Gram-Schmidt construit une famille orthonormée ayant les mêmes sous-espaces engendrés aux étapes successives :

$$
u_1=v_1,\qquad e_1=\frac{u_1}{\|u_1\|},
$$

$$
u_k=v_k-\sum_{j=1}^{k-1}\langle v_k,e_j\rangle e_j,\qquad e_k=\frac{u_k}{\|u_k\|}.
$$

La liberté de la famille initiale garantit que chaque $u_k$ est non nul. À chaque étape, on retire de $v_k$ ses composantes selon les vecteurs orthonormés déjà construits. Vérifier les produits scalaires $\langle u_k,e_j\rangle=0$ permet de contrôler le calcul.

## 3. Projection orthogonale

Soit $F$ un sous-espace de dimension finie, muni d'une base orthonormée $(e_1,\ldots,e_p)$. La projection orthogonale de $x$ sur $F$ est

$$
p_F(x)=\sum_{i=1}^{p}\langle x,e_i\rangle e_i.
$$

Le résidu $x-p_F(x)$ appartient à $F^\perp$. Cette caractérisation détermine la projection de façon unique et permet de vérifier un résultat sans refaire tout le calcul.

La projection est linéaire, vérifie $p_F^2=p_F$, et sa matrice dans une base orthonormée est symétrique. De plus, pour tout $y\in F$,

$$
\|x-y\|^2=\|x-p_F(x)\|^2+\|p_F(x)-y\|^2.
$$

Ainsi $p_F(x)$ est l'unique vecteur de $F$ le plus proche de $x$. La distance de $x$ à $F$ vaut $\|x-p_F(x)\|$.

### Projection sur une droite

Si $F=\operatorname{Vect}(v)$ avec $v\neq0$, alors $(v/\|v\|)$ est une base orthonormée de $F$ et

$$
p_F(x)=\frac{\langle x,v\rangle}{\langle v,v\rangle}v.
$$

## 4. Exemple rédigé — Orthonormaliser deux vecteurs

Dans $\mathbb R^3$ muni du produit scalaire usuel, partons de $v_1=(1,1,0)$ et $v_2=(1,0,1)$. On a $\|v_1\|=\sqrt2$, donc

$$
e_1=\frac1{\sqrt2}(1,1,0).
$$

La composante de $v_2$ selon $e_1$ vaut $\langle v_2,e_1\rangle=1/\sqrt2$. On retire cette composante :

$$
u_2=v_2-\frac1{\sqrt2}e_1=(1/2,-1/2,1).
$$

Sa norme vaut $\sqrt{3/2}$, d'où

$$
e_2=\frac1{\sqrt6}(1,-1,2).
$$

On vérifie que $\langle e_1,e_2\rangle=0$ et que les deux normes valent $1$. Ainsi $(e_1,e_2)$ est une base orthonormée du plan engendré par $v_1,v_2$.

## 5. Méthode de résolution

Pour projeter un vecteur sur un sous-espace :

1. déterminer une base du sous-espace ;
2. si elle n'est pas orthonormée, appliquer Gram-Schmidt ou résoudre les équations d'orthogonalité du résidu ;
3. calculer les coordonnées $\langle x,e_i\rangle$ et former la projection ;
4. contrôler que la projection appartient au sous-espace et que le résidu lui est orthogonal ;
5. calculer la distance avec la norme du résidu.

Ne pas confondre projection orthogonale et projection sur une base quelconque : la formule des coordonnées par produits scalaires n'est directe que pour une base orthonormée.

## À retenir

- Gram-Schmidt conserve les sous-espaces engendrés à chaque étape.
- La projection sur un sous-espace se caractérise par un résidu orthogonal à ce sous-espace.
- La projection orthogonale est l'unique meilleur approximant pour la distance euclidienne.
- Une base orthonormée simplifie à la fois les coordonnées, les normes et les calculs de projection.`,
        exercises: [
          {
            slug: "mpsi-orthogonalite-exercice-cauchy-schwarz",
            title: "Cauchy-Schwarz et cas d'égalité",
            problem: String.raw`Soient $x,y$ deux vecteurs d'un espace euclidien.

1. Lorsque $y\neq0$, considérer $\|x-ty\|^2$ comme un polynôme en $t$ et démontrer l'inégalité de Cauchy-Schwarz.
2. Déterminer la condition d'égalité.
3. Appliquer le résultat à $x=(1,2)$ et $y=(2,-1)$ dans $\mathbb R^2$.`,
            solution: String.raw`1. Pour tout $t\in\mathbb R$,

$$
\|x-ty\|^2=\|x\|^2-2t\langle x,y\rangle+t^2\|y\|^2\geq0.
$$

Comme $\|y\|^2>0$, le minimum de ce trinôme est atteint en $t=\langle x,y\rangle/\|y\|^2$. Sa valeur est $\|x\|^2-\langle x,y\rangle^2/\|y\|^2$, qui doit être positive ou nulle. Donc $|\langle x,y\rangle|\leq\|x\|\|y\|$. Si $y=0$, l'inégalité est immédiate.

2. Pour $y\neq0$, l'égalité équivaut à l'annulation du minimum, donc à $x=(\langle x,y\rangle/\|y\|^2)y$. Elle a lieu exactement lorsque $x$ et $y$ sont colinéaires. Cela couvre aussi le cas où l'un des deux vecteurs est nul.

3. $\langle x,y\rangle=2-2=0$, tandis que $\|x\|=\|y\|=\sqrt5$. On a bien $|\langle x,y\rangle|=0\leq5$, avec inégalité stricte car les vecteurs ne sont pas colinéaires.`,
          },
          {
            slug: "mpsi-orthogonalite-exercice-gram-schmidt",
            title: "Orthonormaliser une famille de deux vecteurs",
            problem: String.raw`Dans $\mathbb R^3$ muni du produit scalaire usuel, on considère $v_1=(1,1,0)$ et $v_2=(1,0,1)$.

1. Vérifier que la famille $(v_1,v_2)$ est libre.
2. Appliquer Gram-Schmidt pour obtenir une base orthonormée du plan qu'ils engendrent.
3. Vérifier l'orthogonalité et les normes obtenues.`,
            solution: String.raw`1. Si $\alpha v_1+\beta v_2=0$, la troisième coordonnée donne $\beta=0$, puis la première donne $\alpha=0$. La famille est libre.

2. On pose

$$
e_1=\frac{v_1}{\|v_1\|}=\frac1{\sqrt2}(1,1,0).
$$

Puis $\langle v_2,e_1\rangle=1/\sqrt2$, donc

$$
u_2=v_2-\langle v_2,e_1\rangle e_1=(1/2,-1/2,1).
$$

Sa norme vaut $\sqrt{3/2}$, ainsi $e_2=u_2/\|u_2\|=(1,-1,2)/\sqrt6$.

3. On a $\|e_1\|=\|e_2\|=1$ et

$$
\langle e_1,e_2\rangle=\frac{1-1+0}{\sqrt{12}}=0.
$$

Les vecteurs obtenus sont orthonormés et engendrent le même plan que $(v_1,v_2)$.`,
          },
          {
            slug: "mpsi-orthogonalite-exercice-projection-plan",
            title: "Projection sur un plan et distance",
            problem: String.raw`Dans $\mathbb R^3$, soit $F=\{(x,y,z):x+y+z=0\}$ et $a=(1,2,0)$.

1. Vérifier que $f_1=(1,-1,0)/\sqrt2$ et $f_2=(1,1,-2)/\sqrt6$ forment une base orthonormée de $F$.
2. Calculer la projection orthogonale de $a$ sur $F$.
3. En déduire la distance de $a$ à $F$ et vérifier l'orthogonalité du résidu.`,
            solution: String.raw`1. Les deux vecteurs appartiennent à $F$. Ils sont unitaires et leur produit scalaire est nul. Comme ils sont deux vecteurs libres du plan $F$, ils en forment une base orthonormée.

2. On calcule $\langle a,f_1\rangle=-1/\sqrt2$ et $\langle a,f_2\rangle=3/\sqrt6$. Alors

$$
p_F(a)=-\frac12(1,-1,0)+\frac12(1,1,-2)=(0,1,-1).
$$

3. Le résidu vaut $a-p_F(a)=(1,1,1)$, qui est orthogonal à tout vecteur de $F$ puisque les coordonnées d'un vecteur de $F$ ont une somme nulle. La distance vaut $\|(1,1,1)\|=\sqrt3$.`,
          },
          {
            slug: "mpsi-orthogonalite-exercice-projection-droite",
            title: "Meilleur approximant sur une droite",
            problem: String.raw`Dans $\mathbb R^2$, on considère $F=\operatorname{Vect}(v)$ avec $v=(1,2)$, et $a=(3,0)$.

1. Calculer la projection orthogonale de $a$ sur $F$.
2. Déterminer la distance de $a$ à $F$.
3. Écrire la matrice de la projection dans la base canonique et vérifier qu'elle est symétrique et idempotente.`,
            solution: String.raw`1. La formule de projection sur une droite donne

$$
p_F(a)=\frac{\langle a,v\rangle}{\langle v,v\rangle}v=\frac35(1,2)=(3/5,6/5).
$$

2. Le résidu est $a-p_F(a)=(12/5,-6/5)$, donc

$$
d(a,F)=\|a-p_F(a)\|=\frac{\sqrt{180}}5=\frac{6\sqrt5}{5}.
$$

3. Pour tout $x\in\mathbb R^2$, $p_F(x)=\langle x,v\rangle v/5$, ainsi

$$
P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}.
$$

Cette matrice est symétrique. Le calcul donne $P^2=P$, ce qui traduit le fait qu'une projection appliquée deux fois ne change plus le résultat.`,
          },
        ],
      },
    ],
  },
];
