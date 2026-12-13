export {
  type FicheSeedRecord,
  makeExercicesSession,
  makePlanif,
} from "./fiches-3ac-s1/part1";

export const ggbBlock = (spec: Record<string, any>) =>
  `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n`;

export const red = (txt: string) => `<span class="fiche-red">${txt}</span>`;
export const green = (txt: string) => `<span class="fiche-green">${txt}</span>`;
export const blue = (txt: string) => `<span class="fiche-blue">${txt}</span>`;

export const TOOLS_COLLEGE =
  "Livre scolaire – tableau – craie – instruments de géométrie – calculatrice – ordinateur – projecteur.";

export const TOOLS_LYCEE =
  "Livre scolaire – tableau – calculatrice scientifique – logiciel GeoGebra / tableur – ordinateur – projecteur.";
