// ============================================================
//  BANQUE DE QUESTIONS — Maths 6ème
//  Calculs, Fractions, Géométrie (périmètre & aire)
// ============================================================

const QUESTIONS = [

  // ── CALCULS ─────────────────────────────────────────────
  { id: 1,  category: "calcul", question: "24 + 37 = ?",           answer: 61,    points: 10 },
  { id: 2,  category: "calcul", question: "156 − 79 = ?",          answer: 77,    points: 10 },
  { id: 3,  category: "calcul", question: "8 × 9 = ?",             answer: 72,    points: 10 },
  { id: 4,  category: "calcul", question: "7 × 6 = ?",             answer: 42,    points: 10 },
  { id: 5,  category: "calcul", question: "144 ÷ 12 = ?",          answer: 12,    points: 10 },
  { id: 6,  category: "calcul", question: "63 ÷ 7 = ?",            answer: 9,     points: 10 },
  { id: 7,  category: "calcul", question: "25 × 4 = ?",            answer: 100,   points: 15 },
  { id: 8,  category: "calcul", question: "350 + 280 = ?",         answer: 630,   points: 15 },
  { id: 9,  category: "calcul", question: "1 000 − 364 = ?",       answer: 636,   points: 15 },
  { id: 10, category: "calcul", question: "12 × 15 = ?",           answer: 180,   points: 20 },
  { id: 11, category: "calcul", question: "256 ÷ 8 = ?",           answer: 32,    points: 20 },
  { id: 12, category: "calcul", question: "3 × 7 × 4 = ?",        answer: 84,    points: 20 },
  { id: 13, category: "calcul", question: "99 × 2 = ?",            answer: 198,   points: 15 },
  { id: 14, category: "calcul", question: "500 ÷ 25 = ?",          answer: 20,    points: 20 },
  { id: 15, category: "calcul", question: "48 + 52 + 100 = ?",     answer: 200,   points: 15 },

  // ── FRACTIONS ───────────────────────────────────────────
  {
    id: 16, category: "fraction",
    question: "1/2 + 1/2 = ? (écris le numérateur si la fraction vaut un entier)",
    answer: 1, points: 15
  },
  {
    id: 17, category: "fraction",
    question: "3/4 × 4 = ?",
    answer: 3, points: 20
  },
  {
    id: 18, category: "fraction",
    question: "Quelle fraction est égale à 0,5 ? Numérateur seul (dénominateur = 2)",
    answer: 1, points: 15
  },
  {
    id: 19, category: "fraction",
    question: "2/3 + 1/3 = ?",
    answer: 1, points: 15
  },
  {
    id: 20, category: "fraction",
    question: "6/2 = ?",
    answer: 3, points: 10
  },
  {
    id: 21, category: "fraction",
    question: "1/4 de 80 = ?",
    answer: 20, points: 20
  },
  {
    id: 22, category: "fraction",
    question: "3/5 de 100 = ?",
    answer: 60, points: 20
  },
  {
    id: 23, category: "fraction",
    question: "10/5 = ?",
    answer: 2, points: 10
  },
  {
    id: 24, category: "fraction",
    question: "1/3 de 90 = ?",
    answer: 30, points: 15
  },
  {
    id: 25, category: "fraction",
    question: "5/2 = ? (en nombre décimal, écrire le chiffre avant la virgule)",
    answer: 2, points: 20
  },

  // ── GÉOMÉTRIE — PÉRIMÈTRE ────────────────────────────────
  {
    id: 26, category: "geometrie",
    question: "Périmètre d'un carré de côté 6 cm = ? cm",
    answer: 24, points: 20
  },
  {
    id: 27, category: "geometrie",
    question: "Périmètre d'un rectangle 8 cm × 3 cm = ? cm",
    answer: 22, points: 20
  },
  {
    id: 28, category: "geometrie",
    question: "Périmètre d'un triangle équilatéral de côté 5 cm = ? cm",
    answer: 15, points: 15
  },
  {
    id: 29, category: "geometrie",
    question: "Périmètre d'un carré de côté 9 cm = ? cm",
    answer: 36, points: 15
  },
  {
    id: 30, category: "geometrie",
    question: "Périmètre d'un rectangle 12 cm × 5 cm = ? cm",
    answer: 34, points: 20
  },

  // ── GÉOMÉTRIE — AIRE ─────────────────────────────────────
  {
    id: 31, category: "geometrie",
    question: "Aire d'un carré de côté 4 cm = ? cm²",
    answer: 16, points: 20
  },
  {
    id: 32, category: "geometrie",
    question: "Aire d'un rectangle 7 cm × 3 cm = ? cm²",
    answer: 21, points: 20
  },
  {
    id: 33, category: "geometrie",
    question: "Aire d'un triangle base 6 cm hauteur 4 cm = ? cm²",
    answer: 12, points: 25
  },
  {
    id: 34, category: "geometrie",
    question: "Aire d'un carré de côté 10 cm = ? cm²",
    answer: 100, points: 15
  },
  {
    id: 35, category: "geometrie",
    question: "Aire d'un rectangle 9 cm × 6 cm = ? cm²",
    answer: 54, points: 20
  },
  {
    id: 36, category: "geometrie",
    question: "Aire d'un triangle base 10 cm hauteur 6 cm = ? cm²",
    answer: 30, points: 25
  },
  {
    id: 37, category: "geometrie",
    question: "Périmètre d'un hexagone régulier de côté 4 cm = ? cm",
    answer: 24, points: 25
  },
  {
    id: 38, category: "geometrie",
    question: "Aire d'un carré de côté 7 cm = ? cm²",
    answer: 49, points: 20
  }
];

// Mélange et sélectionne N questions
function getRandomQuestions(n = 10) {
  const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// Catégorie → emoji
const CATEGORY_EMOJI = {
  calcul:    "🔢",
  fraction:  "½",
  geometrie: "📐"
};
