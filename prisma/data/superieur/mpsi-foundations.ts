export interface SuperieurExerciseResource {
  slug: string;
  title: string;
  problem: string;
  solution: string;
}

export interface SuperieurLessonResource {
  slug: string;
  title: string;
  category: string;
  order: number;
  content: string;
  exercises: SuperieurExerciseResource[];
}

export const MPSI_FOUNDATIONS_MODULE = {
  stream: {
    name: "CPGE — MPSI / Math Sup (1ère Année)",
    slug: "cpge-mpsi",
    description:
      "Ressources originales de mathématiques pour la première année de CPGE scientifique. Les contenus sont rédigés pour MathSphere et organisés selon les attendus d'une formation MPSI/MPI.",
  },
  module: {
    name: "Analyse 1 : Fondements, Suites & Fonctions",
    slug: "mpsi-analyse-1",
    description:
      "Raisonnement, structure de ℝ, suites numériques et premières méthodes de convergence pour MPSI/MPI.",
  },
  lessons: [
    {
      slug: "mpsi-logique-ensembles-demonstrations",
      title: "Logique, ensembles et méthodes de démonstration",
      category: "Logique",
      order: 1,
      content: String.raw`# Logique, ensembles et méthodes de démonstration

## Objectifs

À la fin de cette leçon, vous devez savoir traduire une phrase mathématique en quantificateurs, nier correctement une proposition, distinguer implication et équivalence, et choisir une méthode de démonstration adaptée.

## 1. Propositions et connecteurs

Une proposition est une phrase mathématique à laquelle on peut attribuer une valeur de vérité. Pour deux propositions $P$ et $Q$ :

- $P\land Q$ signifie « $P$ et $Q$ » ;
- $P\lor Q$ signifie « $P$ ou $Q$ », au sens inclusif ;
- $P\Rightarrow Q$ signifie « si $P$, alors $Q$ » ;
- $P\Leftrightarrow Q$ signifie que $P\Rightarrow Q$ et $Q\Rightarrow P$.

L'implication $P\Rightarrow Q$ n'affirme rien lorsque $P$ est fausse. Sa contraposée est $\neg Q\Rightarrow\neg P$ et lui est logiquement équivalente. En revanche, la réciproque $Q\Rightarrow P$ n'est pas automatiquement vraie.

**Exemple.** Pour un réel $x$, $x=2\Rightarrow x^2=4$ est vraie, mais sa réciproque est fausse sur $\mathbb R$, car $x=-2$ vérifie $x^2=4$ sans vérifier $x=2$. La formulation correcte est $x^2=4\Leftrightarrow (x=2\text{ ou }x=-2)$.

## 2. Quantificateurs et négation

- $\forall x\in E,\ P(x)$ signifie que $P(x)$ est vraie pour chaque élément de $E$.
- $\exists x\in E,\ P(x)$ signifie qu'il existe au moins un élément de $E$ qui vérifie $P$.
- $\exists!x\in E,\ P(x)$ signifie qu'il existe un unique tel élément.

Les négations échangent les quantificateurs :


$$
\neg(\forall x\in E,\ P(x))\Leftrightarrow \exists x\in E,\ \neg P(x),
$$


$$
\neg(\exists x\in E,\ P(x))\Leftrightarrow \forall x\in E,\ \neg P(x).
$$


Pour nier une inégalité stricte, on utilise l'inégalité large correspondante : $\neg(x>0)$ équivaut à $x\leq 0$.

**Exemple.** La négation de « pour tout $x\in\mathbb R$, il existe $y\in\mathbb R$ tel que $y>x$ » est « il existe $x\in\mathbb R$ tel que, pour tout $y\in\mathbb R$, $y\leq x$ ». L'ordre des quantificateurs est essentiel.

## 3. Ensembles, applications et relations

Une application $f:E\to F$ associe à chaque $x\in E$ un unique élément $f(x)\in F$.

- $f$ est **injective** si $f(x)=f(y)$ entraîne $x=y$.
- $f$ est **surjective** si tout élément de $F$ est l'image d'au moins un élément de $E$.
- $f$ est **bijective** si elle est injective et surjective ; elle admet alors une réciproque $f^{-1}:F\to E$.

Une relation $\sim$ sur un ensemble $E$ est une relation d'équivalence si elle est réflexive, symétrique et transitive. Les classes d'équivalence forment une partition de $E$.

**Exemple.** Sur $\mathbb Z$, définissons $a\sim b$ si $a-b$ est divisible par $3$. La réflexivité vient de $a-a=0$, la symétrie de $b-a=-(a-b)$ et la transitivité de la somme de deux multiples de $3$. Il y a trois classes : celles de $0$, $1$ et $2$.

## 4. Méthodes de démonstration

### Démonstration directe

Pour prouver $P\Rightarrow Q$, on suppose $P$ vraie et on déduit $Q$ par des implications justifiées.

### Contraposée

Pour prouver $P\Rightarrow Q$, on peut prouver $\neg Q\Rightarrow\neg P$. Cette méthode est souvent efficace lorsque la négation de la conclusion donne une information exploitable.

### Absurde

Pour établir $P$, on suppose $\neg P$ et on obtient une contradiction.

### Récurrence

Pour prouver une propriété $P(n)$ pour tout entier $n\geq n_0$ :

1. vérifier l'initialisation $P(n_0)$ ;
2. supposer $P(n)$ vraie pour un entier $n\geq n_0$ ;
3. démontrer $P(n+1)$ ;
4. conclure par le principe de récurrence.

### Analyse-synthèse

Pour résoudre une équation ou établir l'existence et l'unicité d'un objet, on sépare :

- l'analyse : toute solution éventuelle doit satisfaire certaines conditions ;
- la synthèse : on construit un candidat et on vérifie qu'il satisfait effectivement le problème.

Une implication dans le sens « solution $\Rightarrow$ condition » ne suffit jamais à établir l'équivalence.

## 5. Exemples rédigés

### Exemple 1 — Une implication par contraposée

Montrons que si $n^2$ est pair, alors $n$ est pair, pour $n\in\mathbb Z$.

On raisonne par contraposée. Supposons $n$ impair. Il existe $k\in\mathbb Z$ tel que $n=2k+1$. Alors

$$
n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1,
$$

donc $n^2$ est impair. La contraposée est prouvée, donc tout entier dont le carré est pair est pair.

### Exemple 2 — Récurrence sur une somme

Pour tout $n\geq 1$, montrons que $\sum_{k=1}^{n}k=\frac{n(n+1)}2$.

Pour $n=1$, les deux membres valent $1$. Supposons la formule vraie au rang $n$. Alors

$$
\sum_{k=1}^{n+1}k=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2.
$$

La formule est donc vraie au rang $n+1$, et la récurrence conclut.

## À retenir

- La négation d'un quantificateur universel est une existence, et réciproquement.
- Une implication et sa contraposée sont équivalentes ; sa réciproque ne l'est pas en général.
- Une récurrence exige une initialisation et une étape d'hérédité.
- Pour une équivalence, démontrer séparément les deux implications.`,
      exercises: [
        {
          slug: "mpsi-logique-exercice-negation-quantificateurs",
          title: "Négation de propositions quantifiées",
          problem: String.raw`Écrire la négation de chacune des propositions suivantes :

1. Pour tout $x\in\mathbb R$, il existe $y\in\mathbb R$ tel que $x+y>0$.
2. Il existe $M>0$ tel que, pour tout $n\in\mathbb N$, $|u_n|\leq M$.
3. Pour tout $x\in\mathbb R$, si $x^2>1$ alors $x>1$.

Pour la troisième proposition, dire si elle est vraie.`,
          solution: String.raw`1. La négation est : il existe $x\in\mathbb R$ tel que, pour tout $y\in\mathbb R$, $x+y\leq0$. Elle est fausse, car pour un $x$ fixé on peut prendre $y=1-x$ et obtenir $x+y=1>0$.

2. La négation est : pour tout $M>0$, il existe $n\in\mathbb N$ tel que $|u_n|>M$. C'est exactement la négation de « la suite $(u_n)$ est bornée ».

3. La négation est : il existe $x\in\mathbb R$ tel que $x^2>1$ et $x\leq1$. La proposition est fausse : $x=-2$ donne $x^2=4>1$ mais $x>1$ est faux.`,
        },
        {
          slug: "mpsi-logique-exercice-parite-carres",
          title: "Parité et divisibilité",
          problem: String.raw`1. Démontrer que si $n$ est impair, alors $n^2$ est impair.
2. En déduire par contraposée que si $n^2$ est pair, alors $n$ est pair.
3. La réciproque de l'implication « $n^2$ pair implique $n$ pair » est-elle vraie ?`,
          solution: String.raw`1. Si $n$ est impair, il existe $k\in\mathbb Z$ tel que $n=2k+1$. Alors $n^2=4k^2+4k+1=2(2k^2+2k)+1$, donc $n^2$ est impair.

2. La contraposée de « $n^2$ pair implique $n$ pair » est « si $n$ est impair alors $n^2$ est impair ». Elle vient d'être démontrée ; l'implication initiale est donc vraie.

3. Oui. Si $n$ est pair, il existe $k\in\mathbb Z$ tel que $n=2k$, et $n^2=4k^2=2(2k^2)$ est pair.`,
        },
        {
          slug: "mpsi-logique-exercice-somme-recurrence",
          title: "Récurrence et somme des entiers",
          problem: String.raw`Démontrer par récurrence que, pour tout entier $n\geq1$,

$$
1+3+5+\cdots+(2n-1)=n^2.
$$
`,
          solution: String.raw`Pour $n=1$, le membre de gauche vaut $1$ et le membre de droite vaut $1^2=1$.

Supposons la formule vraie à un rang $n\geq1$. Au rang suivant, on ajoute le terme $2(n+1)-1=2n+1$ :

$$
\sum_{k=1}^{n+1}(2k-1)=n^2+(2n+1)=(n+1)^2.
$$

La propriété est donc héréditaire. Par récurrence, elle est vraie pour tout $n\geq1$.`,
        },
      ],
    },
    {
      slug: "mpsi-nombres-reels-borne-superieure",
      title: "Nombres réels, ordre et borne supérieure",
      category: "Analyse",
      order: 2,
      content: String.raw`# Nombres réels, ordre et borne supérieure

## Objectifs

Cette leçon introduit la propriété de complétude de $\mathbb R$, qui distingue les réels des rationnels et fonde les théorèmes de convergence. Vous apprendrez à manipuler majorants, supremum, propriété d'Archimède, densité et partie entière.

## 1. Ordre et bornes

Soit $A\subseteq\mathbb R$.

- $M$ est un **majorant** de $A$ si $x\leq M$ pour tout $x\in A$.
- $m$ est un **minorant** de $A$ si $m\leq x$ pour tout $x\in A$.
- $A$ est **majorée** (resp. minorée) si elle admet un majorant (resp. minorant).
- $A$ est **bornée** si elle est majorée et minorée.

Le maximum de $A$ est un élément de $A$ supérieur ou égal à tous les autres. Le supremum $\sup A$ est le plus petit des majorants ; il n'appartient pas nécessairement à $A$.

### Caractérisation du supremum

Un réel $s$ est $\sup A$ si et seulement si :

1. $s$ majore $A$ ;
2. pour tout $\varepsilon>0$, il existe $a\in A$ tel que $s-\varepsilon<a$.

La seconde condition dit qu'aucun réel strictement inférieur à $s$ n'est encore un majorant.

De même, $i=\inf A$ si $i$ minore $A$ et si, pour tout $\varepsilon>0$, il existe $a\in A$ tel que $a<i+\varepsilon$.

## 2. Complétude de $\mathbb R$

Toute partie non vide de $\mathbb R$ qui est majorée possède un supremum dans $\mathbb R$. C'est la propriété de la borne supérieure, ou complétude de $\mathbb R$.

Cette propriété n'est pas vraie dans $\mathbb Q$. Par exemple,

$$
A=\{q\in\mathbb Q\mid q\geq0\text{ et }q^2<2\}
$$

est non vide et majorée dans $\mathbb Q$, mais elle n'a pas de supremum rationnel : son supremum dans $\mathbb R$ est $\sqrt2\notin\mathbb Q$.

### Exemple rédigé

Posons $A=\{x\in\mathbb R\mid x\geq0,\ x^2<2\}$. Comme $0\in A$, $A$ est non vide. Si $x\in A$, alors $x<2$, car $x\geq2$ impliquerait $x^2\geq4$. La partie $A$ est donc majorée, et admet un supremum $s$.

On vérifie que $s^2=2$ :

- si $s^2<2$, la continuité de la fonction carré permet de choisir $h>0$ assez petit pour que $(s+h)^2<2$, ce qui contredit le fait que $s$ majore $A$ ;
- si $s^2>2$, on peut choisir $h>0$ assez petit avec $(s-h)^2>2$. Tout $x\in A$ vérifie alors $x<s-h$, donc $s-h$ est un majorant, en contradiction avec la définition de $s$.

Ainsi $s=\sqrt2$ et $\sup A=\sqrt2$. Cette preuve utilise le supremum lui-même ; elle ne suppose pas à l'avance que la borne recherchée est atteinte dans $A$.

## 3. Propriété d'Archimède

Pour tout réel $x$, il existe un entier $n\in\mathbb N$ tel que $n>x$. En conséquence :

- pour tout $\varepsilon>0$, il existe $n\geq1$ tel que $1/n<\varepsilon$ ;
- si $a<b$, il existe un rationnel $q$ tel que $a<q<b$.

### Partie entière

Pour tout $x\in\mathbb R$, il existe un unique entier $n$ tel que

$$
n\leq x<n+1.
$$

On le note $\lfloor x\rfloor$. La propriété d'Archimède garantit l'existence d'un entier au-dessous de $x$ et d'un entier au-dessus ; le plus grand entier inférieur ou égal à $x$ est alors bien défini.

**Exemple.** $\lfloor -1.2\rfloor=-2$ puisque $-2\leq-1.2<-1$. La partie entière d'un réel négatif n'est pas toujours obtenue en supprimant sa partie décimale.

## 4. Densité de $\mathbb Q$ et des irrationnels

Entre deux réels distincts, il existe un rationnel. En effet, si $a<b$, choisissons un entier $n$ tel que $n(b-a)>1$. Il existe un entier $p$ tel que $na<p\leq na+1$. On obtient $a<p/n<b$ (en ajustant strictement $p$ si nécessaire aux cas d'égalité).

Les irrationnels sont également denses dans $\mathbb R$. En appliquant la densité de $\mathbb Q$ à l'intervalle $]a-\sqrt2,b-\sqrt2[$, on choisit $q\in\mathbb Q$ tel que $a-\sqrt2<q<b-\sqrt2$. Alors $q+\sqrt2\in]a,b[$. Ce nombre est irrationnel, car la somme d'un rationnel et d'un irrationnel est irrationnelle.

## 5. Exemples rédigés

### Exemple 1 — Supremum sans maximum

Pour $A=]0,1[$, tout $x\in A$ vérifie $x<1$, donc $1$ est un majorant. Pour tout $\varepsilon>0$, le nombre $a=1-\min(\varepsilon/2,1/2)$ appartient à $A$ et vérifie $a>1-\varepsilon$. Ainsi $\sup A=1$. Pourtant $1\notin A$, donc $A$ n'a pas de maximum.

### Exemple 2 — Encadrement par la partie entière

Si $n=\lfloor x\rfloor$, alors $n\leq x<n+1$. En soustrayant $x$ et en changeant les signes, on obtient

$$
0\leq x-\lfloor x\rfloor<1.
$$

La quantité $x-\lfloor x\rfloor$ est la partie fractionnaire de $x$.

## À retenir

- Le supremum est le plus petit majorant ; le maximum doit, en plus, appartenir à l'ensemble.
- La complétude garantit l'existence du supremum pour toute partie non vide majorée de $\mathbb R$.
- $\mathbb Q$ est dense dans $\mathbb R$, mais incomplet.
- La propriété d'Archimède permet de choisir des entiers arbitrairement grands et des pas $1/n$ arbitrairement petits.`,
      exercises: [
        {
          slug: "mpsi-reels-exercice-sup-inf",
          title: "Supremum, infimum et extrema",
          problem: String.raw`Pour chacun des ensembles suivants, déterminer $\inf A$, $\sup A$, et préciser si un minimum ou un maximum existe :

1. $A=]2,5]$ ;
2. $B=\{1-\frac1n\mid n\in\mathbb N,\ n\geq1\}$ ;
3. $C=\{x\in\mathbb R\mid x^2<9\}$.`,
          solution: String.raw`1. Pour $A=]2,5]$, $2$ est le plus grand des minorants et $5$ le plus petit des majorants. Donc $\inf A=2$ et $\sup A=5$. Le maximum existe et vaut $5$ ; le minimum n'existe pas car $2\notin A$.

2. Les premiers termes de $B$ sont $0,\frac12,\frac23,\frac34,\ldots$. Tous sont supérieurs ou égaux à $0$, et $0$ appartient à $B$ : $\inf B=\min B=0$. Pour tout $n$, $1-\frac1n<1$, et les termes tendent vers $1$. Donc $\sup B=1$, mais $B$ n'a pas de maximum.

3. $x^2<9$ équivaut à $-3<x<3$. Ainsi $\inf C=-3$ et $\sup C=3$, sans minimum ni maximum puisque les bornes ne sont pas incluses.`,
        },
        {
          slug: "mpsi-reels-exercice-partie-entiere",
          title: "Partie entière et inégalités",
          problem: String.raw`1. Calculer $\lfloor 3.7\rfloor$, $\lfloor-3.7\rfloor$ et $\lfloor\sqrt5\rfloor$.
2. Démontrer que pour tout $x\in\mathbb R$, $0\leq x-\lfloor x\rfloor<1$.
3. Résoudre dans $\mathbb R$ l'inéquation $\lfloor x\rfloor=2$.`,
          solution: String.raw`1. On a $\lfloor3.7\rfloor=3$, $\lfloor-3.7\rfloor=-4$, et $2<\sqrt5<3$, donc $\lfloor\sqrt5\rfloor=2$.

2. Par définition, $\lfloor x\rfloor\leq x<\lfloor x\rfloor+1$. En soustrayant $\lfloor x\rfloor$ dans les trois membres, on obtient $0\leq x-\lfloor x\rfloor<1$.

3. L'égalité $\lfloor x\rfloor=2$ équivaut à $2\leq x<3$. L'ensemble des solutions est donc $[2,3[$.`,
        },
        {
          slug: "mpsi-reels-exercice-densite-rationnels",
          title: "Approcher un réel par un rationnel",
          problem: String.raw`Soient $a,b\in\mathbb R$ tels que $a<b$.

1. En utilisant la propriété d'Archimède, choisir un entier $n\geq1$ tel que $n(b-a)>1$.
2. Montrer qu'il existe un entier $p$ tel que $na<p<nb$.
3. En déduire qu'il existe un rationnel strictement compris entre $a$ et $b$.`,
          solution: String.raw`1. Comme $b-a>0$, la propriété d'Archimède appliquée à $1/(b-a)$ donne un entier $n>1/(b-a)$. Donc $n(b-a)>1$.

2. Posons $p=\lfloor na\rfloor+1$. On a $na<p\leq na+1$. Or $na+1<nb$ puisque $nb-na=n(b-a)>1$. Ainsi $na<p<nb$.

3. En divisant l'encadrement strict par $n>0$, on obtient $a<p/n<b$. Le nombre $p/n$ est rationnel, ce qui prouve la densité de $\mathbb Q$ dans $\mathbb R$.`,
        },
      ],
    },
    {
      slug: "mpsi-suites-numeriques-convergence",
      title: "Suites numériques et convergence",
      category: "Analyse",
      order: 3,
      content: String.raw`# Suites numériques et convergence

## Objectifs

Vous apprendrez à traduire la convergence avec les quantificateurs, à utiliser les théorèmes de comparaison et de convergence monotone, à étudier les suites récurrentes et à distinguer convergence et divergence.

## 1. Définition et premières propriétés

Une suite réelle $(u_n)$ converge vers $\ell\in\mathbb R$ si

$$
\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\geq N,\ |u_n-\ell|<\varepsilon.
$$

On écrit alors $u_n\to\ell$. La négation est :

$$
\exists\varepsilon_0>0,\ \forall N\in\mathbb N,\ \exists n\geq N,\ |u_n-\ell|\geq\varepsilon_0.
$$


La limite, si elle existe, est unique. Toute suite convergente est bornée. Les sommes, produits et quotients de suites convergentes se comportent comme les opérations sur leurs limites, sous réserve que le dénominateur limite soit non nul.

### Théorème des gendarmes

Si $u_n\leq v_n\leq w_n$ à partir d'un certain rang et si $u_n$ et $w_n$ convergent vers la même limite $\ell$, alors $v_n\to\ell$.

En particulier, si $|u_n|\leq v_n$ et $v_n\to0$, alors $u_n\to0$.

## 2. Monotonie et convergence

Une suite croissante et majorée converge. Sa limite est son supremum. De même, une suite décroissante et minorée converge vers son infimum.

**Attention :** la monotonie seule n'assure pas la convergence. La suite $u_n=n$ est croissante mais diverge vers $+\infty$ ; $u_n=(-1)^n$ est bornée mais ne converge pas.

Les suites adjacentes sont deux suites $(a_n)$ et $(b_n)$ telles que :

1. $(a_n)$ est croissante ;
2. $(b_n)$ est décroissante ;
3. $a_n\leq b_n$ ;
4. $b_n-a_n\to0$.

Elles convergent vers la même limite. Ce résultat donne aussi une méthode d'approximation avec contrôle de l'erreur : si $a_n\leq\ell\leq b_n$, alors $|\ell-a_n|\leq b_n-a_n$.

## 3. Suites extraites et théorème de Bolzano-Weierstrass

Une suite extraite est une suite $(u_{\varphi(n)})$ où $\varphi:\mathbb N\to\mathbb N$ est strictement croissante. Toute suite convergente et toute suite extraite de celle-ci ont la même limite.

Une suite bornée de réels possède une suite extraite convergente (théorème de Bolzano-Weierstrass). Une conséquence utile est qu'une suite bornée non convergente possède au moins deux valeurs d'adhérence distinctes.

**Exemple.** La suite $u_n=(-1)^n$ est bornée. Les sous-suites $(u_{2n})$ et $(u_{2n+1})$ convergent respectivement vers $1$ et $-1$ ; la suite initiale ne converge donc pas.

## 4. Suites récurrentes

Considérons $u_{n+1}=f(u_n)$. Une étude rigoureuse comporte souvent les étapes suivantes :

1. déterminer un intervalle stable $I$ contenant $u_0$ ;
2. établir une monotonie (par exemple en étudiant le signe de $u_{n+1}-u_n$) ;
3. obtenir une borne ;
4. conclure à l'existence d'une limite ;
5. passer à la limite dans la relation de récurrence lorsque $f$ est continue.

Si $u_n\to\ell$ et $u_{n+1}=f(u_n)$ avec $f$ continue en $\ell$, alors $\ell=f(\ell)$. Cette équation de point fixe est une condition nécessaire ; elle ne prouve pas à elle seule que la suite converge.

### Exemple rédigé — Itération de la racine carrée

Soit $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$. Montrons que $0\leq u_n\leq2$ par récurrence. C'est vrai pour $u_0$. Si $0\leq u_n\leq2$, alors $0\leq u_{n+1}\leq2$.

De plus, $u_1\geq u_0$. Si $u_n\geq u_{n-1}$, la croissance de $x\mapsto\sqrt{2+x}$ donne $u_{n+1}\geq u_n$. La suite est croissante et majorée, donc converge vers $\ell\in[0,2]$. La continuité de la racine carrée entraîne $\ell=\sqrt{2+\ell}$, soit $\ell^2-\ell-2=0$. Les solutions sont $2$ et $-1$ ; comme $\ell\in[0,2]$, on obtient $\ell=2$.

## 5. Suites de Cauchy et comparaison

Une suite $(u_n)$ est de Cauchy si

$$
\forall\varepsilon>0,\ \exists N,\ \forall p,q\geq N,\ |u_p-u_q|<\varepsilon.
$$

Toute suite convergente est de Cauchy, et toute suite de Cauchy de réels converge. Cette dernière propriété est une autre expression de la complétude de $\mathbb R$.

Pour les suites positives, les comparaisons usuelles incluent :

- si $0\leq u_n\leq v_n$ et $v_n\to0$, alors $u_n\to0$ ;
- si $u_n\leq v_n$ et $u_n\to+\infty$, alors $v_n\to+\infty$ ;
- si $u_n\leq v_n$ et $v_n\to\ell$, cela ne suffit pas à conclure que $u_n$ converge.

## 6. Exemples rédigés

### Exemple 1 — Limite par encadrement

Pour $u_n=\frac{n}{n^2+1}$, on a, pour $n\geq1$,

$$
0\leq u_n\leq\frac{n}{n^2}=\frac1n.
$$

Comme $1/n\to0$, le théorème des gendarmes donne $u_n\to0$.

### Exemple 2 — Limite d'une suite géométrique

Si $|q|<1$, alors $q^n\to0$. En effet, $|q|^n$ est une suite positive décroissante. Elle converge vers un réel $\ell\geq0$ et vérifie, par passage à la limite, $\ell=|q|\ell$. Comme $|q|<1$, on obtient $\ell=0$.

## À retenir

- La définition de convergence commence par « pour tout $\varepsilon>0$ ».
- Monotonie et bornitude ensemble donnent la convergence ; aucune des deux propriétés seule ne suffit.
- Pour une suite récurrente, le point fixe est déterminé après avoir établi la convergence.
- Une suite bornée admet toujours une sous-suite convergente, mais n'est pas nécessairement convergente.`,
      exercises: [
        {
          slug: "mpsi-suites-exercice-suite-geometrique",
          title: "Suite géométrique et limite",
          problem: String.raw`Soit $q\in\mathbb R$ avec $|q|<1$ et $u_n=q^n$ pour $n\in\mathbb N$.

1. Traiter séparément $q=0$ et $q\neq0$.
2. Démontrer que $u_n\to0$ sans utiliser de développement limité.
3. En déduire la limite de $v_n=\frac{1-q^n}{1-q}$.`,
          solution: String.raw`1. Si $q=0$, alors $u_0=1$ et $u_n=0$ pour tout $n\geq1$, donc $u_n\to0$. Supposons maintenant $0<|q|<1$.

2. Posons $r=|q|$. La suite $r^n$ est positive et décroissante, donc converge vers un réel $\ell\geq0$. Comme $r^{n+1}=r\,r^n$, le passage à la limite donne $\ell=r\ell$. Puisque $r\neq1$, on obtient $\ell=0$. Ainsi $|q^n|=r^n\to0$, donc $q^n\to0$.

3. Comme $q\neq1$, le dénominateur $1-q$ est une constante non nulle. Alors $v_n\to\frac{1-0}{1-q}=\frac1{1-q}$.`,
        },
        {
          slug: "mpsi-suites-exercice-recurrence-racine",
          title: "Suite récurrente et point fixe",
          problem: String.raw`On définit $u_0=1$ et $u_{n+1}=\sqrt{2+u_n}$.

1. Montrer que $1\leq u_n\leq2$ pour tout $n$.
2. Montrer que $(u_n)$ est croissante.
3. Déterminer sa limite.`,
          solution: String.raw`1. On a $u_0=1\in[1,2]$. Si $1\leq u_n\leq2$, alors $\sqrt3\leq u_{n+1}\leq2$, donc $1\leq u_{n+1}\leq2$. La propriété est vraie par récurrence.

2. Sur $[1,2]$, la fonction $f(x)=\sqrt{2+x}$ est croissante. Comme $u_1=\sqrt3\geq u_0$, si $u_n\geq u_{n-1}$ alors $u_{n+1}=f(u_n)\geq f(u_{n-1})=u_n$. La suite est donc croissante.

3. La suite croissante et majorée par $2$ converge vers $\ell\in[1,2]$. Par continuité, $\ell=\sqrt{2+\ell}$, donc $(\ell-2)(\ell+1)=0$. La seule racine dans $[1,2]$ est $\ell=2$.`,
        },
        {
          slug: "mpsi-suites-exercice-divergence-sous-suites",
          title: "Non-convergence et sous-suites",
          problem: String.raw`Soit $u_n=(-1)^n+\frac1n$ pour $n\geq1$.

1. Calculer les limites éventuelles de $(u_{2n})$ et $(u_{2n+1})$.
2. En déduire que $(u_n)$ ne converge pas.
3. La suite $(u_n)$ est-elle bornée ?`,
          solution: String.raw`1. On a $u_{2n}=1+\frac1{2n}\to1$ et $u_{2n+1}=-1+\frac1{2n+1}\to-1$.

2. Si $(u_n)$ convergeait vers une limite $\ell$, toutes ses suites extraites convergeraient vers $\ell$. Or les deux sous-suites précédentes ont des limites différentes, $1$ et $-1$. Donc $(u_n)$ ne converge pas.

3. Oui. Pour tout $n\geq1$, $-1\leq u_n\leq2$, donc la suite est bornée.`,
        },
        {
          slug: "mpsi-suites-exercice-gendarmes",
          title: "Théorème des gendarmes",
          problem: String.raw`Pour $n\geq1$, on pose $u_n=\frac{\sin(n)}{n}$.

1. Établir un encadrement de $u_n$ dont les deux bornes tendent vers $0$.
2. Déterminer $\lim_{n\to\infty}u_n$.`,
          solution: String.raw`1. Pour tout réel $t$, $|\sin t|\leq1$. Ainsi $-\frac1n\leq\frac{\sin n}{n}\leq\frac1n$.

2. Les deux suites bornes $-1/n$ et $1/n$ convergent vers $0$. Par le théorème des gendarmes, $u_n\to0$.`,
        },
      ],
    },
  ] satisfies SuperieurLessonResource[],
};
