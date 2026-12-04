// Utilità per confrontare in modo "tollerante" il testo scritto da Irene con le frasi dette dagli avatar.

const STOPWORDS = new Set(
  (
    'il lo la i gli le un uno una di a da in con su per tra fra e ed o ma che chi non mi ti si ci vi ne ' +
    'ho ha hai hanno abbiamo sono sei siamo era ero mio mia miei mie tuo tua suo sua suoi sue nostro nostra loro ' +
    'del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle ' +
    'nel nello nella nei negli nelle sul sullo sulla sui sugli sulle dell all dall nell sull quell ' +
    'quello quella questo questa come anche piu molto poco tutto tutti tutte sempre quando dove perche cosa ' +
    'anni anno volta volte me te lui lei noi voi essere avere fatto fare stato stata ancora gia poi ' +
    'detto dice diceva dicevo parlato parla raccontato racconta lei lui'
  ).split(' '),
)

const NUMBERS: Record<string, string> = {
  '1': 'uno', '2': 'due', '3': 'tre', '4': 'quattro', '5': 'cinque', '6': 'sei', '7': 'sette', '8': 'otto',
  '9': 'nove', '10': 'dieci', '15': 'quindici', '16': 'sedici', '20': 'venti', '30': 'trenta',
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => NUMBERS[w] ?? w)
}

/** Radice grossolana: toglie la vocale finale e tiene al massimo 5 lettere (dormire/dorme, sorella/sorelle…). */
export function stem(word: string): string {
  return word.replace(/[aeiou]$/, '').slice(0, 5)
}

export function stemsMatch(a: string, b: string): boolean {
  if (a === b) return true
  return Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a))
}

/** Radici delle parole significative di un concetto. */
export function keywordStems(text: string): string[] {
  const words = tokenize(text)
  const meaningful = words.filter((w) => !STOPWORDS.has(w) && w.length >= 3)
  return [...new Set((meaningful.length ? meaningful : words).map(stem))]
}

/** Radici di tutte le parole di un testo libero. */
export function textStems(text: string): string[] {
  return [...new Set(tokenize(text).map(stem))]
}
