import type { AvatarRef } from '../data/types'

/**
 * Modello di frase: `{slot}` viene sostituito con un valore a caso tra quelli in `slots`,
 * le parole tra `*asterischi*` sono concetti chiave fissi. Ogni valore scelto e ogni parola
 * con asterischi diventa un "concetto" che Irene dovrà ricordare.
 */
export type Template = {
  text: string
  slots?: Record<string, string[]>
}

export type Avatar = AvatarRef & {
  id: string
  gender: 'f' | 'm'
  /** Tono e velocità della voce, per distinguere gli avatar anche con poche voci disponibili */
  pitch: number
  rate: number
  theme: string
  templates: Template[]
}

export const AVATARS: Avatar[] = [
  {
    id: 'luna',
    name: 'Luna',
    color: '#ff8a65',
    gender: 'f',
    pitch: 1.15,
    rate: 1.05,
    theme: 'Sonno e ansia',
    templates: [
      {
        text: 'Stanotte non ho *dormito* quasi per niente, continuavo a pensare {a}.',
        slots: { a: ['al colloquio di domani', 'a mia madre in ospedale', "ai soldi dell'affitto", 'all\'esame di guida'] },
      },
      {
        text: 'Quando mi sveglio {quando} sento subito {cosa}.',
        slots: {
          quando: ['alle tre di notte', 'prima della sveglia', 'la domenica mattina'],
          cosa: ['un peso sul petto', 'il cuore che batte forte', 'un nodo allo stomaco', 'una gran voglia di piangere'],
        },
      },
      {
        text: 'La mia *psicologa* mi ha consigliato di {consiglio}.',
        slots: {
          consiglio: [
            'scrivere un diario prima di dormire',
            'fare esercizi di respirazione',
            'spegnere il telefono alle dieci',
            'camminare dopo cena',
          ],
        },
      },
      {
        text: 'Ho *paura* di {paura}, anche se so che è esagerato.',
        slots: {
          paura: ['prendere la metropolitana', 'restare da sola in casa', 'guidare in autostrada', 'parlare davanti a tanta gente'],
        },
      },
      {
        text: 'Questa settimana però {positivo}, e ne sono *contenta*.',
        slots: {
          positivo: [
            "sono riuscita a uscire con un'amica",
            'ho dormito otto ore di fila',
            'non ho avuto attacchi di panico',
            'ho ricominciato a leggere',
          ],
        },
      },
      {
        text: 'A volte di *notte* {notte} per calmarmi.',
        slots: { notte: ['guardo vecchie foto', 'ascolto il rumore della pioggia', 'conto le pecore come i bambini', 'accarezzo il mio gatto'] },
      },
    ],
  },
  {
    id: 'bruno',
    name: 'Bruno',
    color: '#4db6ac',
    gender: 'm',
    pitch: 0.8,
    rate: 0.95,
    theme: 'Lavoro',
    templates: [
      {
        text: 'Al {luogo} il mio *capo* {azione}.',
        slots: {
          luogo: ['magazzino', 'supermercato', 'cantiere', 'ufficio'],
          azione: [
            'mi ha urlato contro davanti a tutti',
            'mi ha tolto le ferie di agosto',
            'mi ha fatto i complimenti per la prima volta',
            'mi ha chiesto di fare il turno di notte',
          ],
        },
      },
      {
        text: 'Lavoro da {anni} nello stesso posto e mi sento {stato}.',
        slots: { anni: ['dieci anni', 'quindici anni', 'quasi vent\'anni'], stato: ['stanco', 'invisibile', 'sfruttato', 'bloccato'] },
      },
      {
        text: 'Un mio *collega* {collega}.',
        slots: {
          collega: [
            'è stato licenziato senza motivo',
            'ha preso il posto che volevo io',
            'mi ha invitato a cena a casa sua',
            'ha avuto un incidente con il furgone',
          ],
        },
      },
      {
        text: 'Sto pensando di *cambiare* lavoro per {piano}.',
        slots: { piano: ['aprire una pizzeria', 'fare il corso da elettricista', 'trasferirmi in Germania', 'tornare a studiare'] },
      },
      {
        text: 'La *sera* torno a casa e {sera}.',
        slots: {
          sera: [
            'mi addormento sul divano',
            'litigo con mia moglie per niente',
            'non ho voglia di parlare con nessuno',
            'gioco ai videogiochi fino a tardi',
          ],
        },
      },
      {
        text: 'Il *lunedì* mattina per me è {lunedi}.',
        slots: { lunedi: ['un incubo', 'il momento peggiore della settimana', 'quasi un sollievo'] },
      },
    ],
  },
  {
    id: 'viola',
    name: 'Viola',
    color: '#9575cd',
    gender: 'f',
    pitch: 0.95,
    rate: 0.95,
    theme: 'Famiglia',
    templates: [
      {
        text: 'Mia {parente} mi ha *chiamato* dopo {tempo} di silenzio.',
        slots: { parente: ['sorella', 'madre', 'zia', 'cugina'], tempo: ['tre mesi', 'due anni', 'sei mesi'] },
      },
      {
        text: 'A *pranzo* la domenica {pranzo}.',
        slots: {
          pranzo: [
            'finisce sempre con una litigata',
            'mio padre non mi rivolge la parola',
            'mia nonna cucina le lasagne',
            'nessuno mette mai via il telefono',
          ],
        },
      },
      {
        text: 'Mio *figlio* {figlio}.',
        slots: {
          figlio: [
            'non vuole più andare a scuola',
            'ha preso un bel voto in matematica',
            'si chiude in camera tutto il giorno',
            'vuole andare a vivere da solo',
          ],
        },
      },
      {
        text: 'Da quando {evento} in casa nostra è tutto *diverso*.',
        slots: {
          evento: ['è morto il nonno', 'mio fratello si è sposato', 'abbiamo venduto la casa al mare', 'mia madre si è ammalata'],
        },
      },
      {
        text: 'Vorrei dire a mia *madre* che {madre}, ma non ci riesco.',
        slots: { madre: ['mi sento sempre giudicata', 'le voglio bene', 'non tornerò a vivere con lei', 'ho perso il lavoro'] },
      },
      {
        text: 'Per il *compleanno* di {chi} abbiamo {cosa}.',
        slots: {
          chi: ['mio padre', 'mia sorella', 'mio marito'],
          cosa: ['organizzato una festa a sorpresa', 'litigato per il ristorante', 'fatto una gita al lago'],
        },
      },
    ],
  },
  {
    id: 'teo',
    name: 'Teo',
    color: '#ffd54f',
    gender: 'm',
    pitch: 1.05,
    rate: 1.1,
    theme: 'Corpo e sport',
    templates: [
      {
        text: 'Ho ricominciato ad *allenarmi* {dove}.',
        slots: { dove: ['in piscina', 'in palestra', 'correndo al parco', 'in bicicletta'] },
      },
      {
        text: 'Il *dottore* mi ha detto di {dottore}.',
        slots: { dottore: ['smettere di fumare', 'perdere qualche chilo', 'fare le analisi del sangue', 'mangiare meno zuccheri'] },
      },
      {
        text: 'Quando faccio *sport* mi sento {come}.',
        slots: { come: ['leggero', 'più sicuro di me', 'libero dai pensieri', 'finalmente stanco nel modo giusto'] },
      },
      {
        text: 'Da {tempo} non {abitudine} più e mi sento *meglio*.',
        slots: { tempo: ['un mese', 'due settimane', 'tre mesi'], abitudine: ['bevo alcol', 'fumo', 'mangio cibo spazzatura', 'bevo caffè'] },
      },
      {
        text: 'Mi sono fatto male {dove} giocando a {gioco}.',
        slots: { dove: ['al ginocchio', 'alla spalla', 'alla caviglia'], gioco: ['calcetto', 'tennis', 'basket', 'pallavolo'] },
      },
      {
        text: 'Il mio *allenatore* dice che {coach}.',
        slots: { coach: ['devo avere più pazienza', 'sono il più costante del gruppo', 'mollo sempre troppo presto'] },
      },
    ],
  },
  {
    id: 'marta',
    name: 'Marta',
    color: '#64b5f6',
    gender: 'f',
    pitch: 1.3,
    rate: 1.1,
    theme: 'Amicizie e amore',
    templates: [
      {
        text: 'La mia *migliore amica* {amica}.',
        slots: {
          amica: ['si è trasferita a Milano', 'non mi risponde più ai messaggi', 'si sposa a giugno', 'mi ha detto una bugia enorme'],
        },
      },
      {
        text: 'Ho *conosciuto* un ragazzo {dove} e {come}.',
        slots: {
          dove: ['in palestra', 'a un matrimonio', "su un'app", 'in biblioteca'],
          come: ['mi fa ridere tantissimo', 'non so se fidarmi', 'mi ha già presentato i suoi genitori'],
        },
      },
      {
        text: 'Mi sento *sola* soprattutto {quando}.',
        slots: {
          quando: ['il sabato sera', 'quando vedo le foto degli altri', 'durante le feste', 'quando torno dal lavoro'],
        },
      },
      {
        text: 'Con il mio *ex* {ex}.',
        slots: {
          ex: ['ci siamo rivisti per un caffè', 'ho litigato per il cane', 'ho chiuso definitivamente', 'ci sentiamo ancora ogni tanto'],
        },
      },
      {
        text: 'Faccio fatica a *fidarmi* delle persone da quando {evento}.',
        slots: {
          evento: [
            "un'amica ha raccontato i miei segreti",
            'il mio fidanzato mi ha lasciata con un messaggio',
            'mi hanno esclusa dal gruppo del liceo',
          ],
        },
      },
      {
        text: 'Questo *weekend* {weekend}.',
        slots: {
          weekend: [
            'vado a un concerto con le colleghe',
            'resto a casa a guardare film',
            "vado a trovare un'amica a Napoli",
            'festeggio il compleanno al mare',
          ],
        },
      },
    ],
  },
  {
    id: 'gino',
    name: 'Gino',
    color: '#f06292',
    gender: 'm',
    pitch: 0.7,
    rate: 0.9,
    theme: 'Ricordi',
    templates: [
      {
        text: 'Da *bambino* {ricordo}.',
        slots: {
          ricordo: ['passavo le estati in campagna dai nonni', 'avevo paura del buio', 'volevo fare il pilota', 'vivevo vicino al porto'],
        },
      },
      {
        text: 'Mi è tornato in mente {cosa} e mi sono {emozione}.',
        slots: {
          cosa: ['mio padre', 'il mio primo cane', 'la casa dove sono cresciuto', 'un vecchio compagno di scuola'],
          emozione: ['commosso', 'arrabbiato', 'messo a ridere'],
        },
      },
      {
        text: 'Ho ritrovato in *cantina* {oggetto}.',
        slots: {
          oggetto: ['le lettere di mia madre', 'la mia prima chitarra', 'un album di fotografie', 'i quaderni delle elementari'],
        },
      },
      {
        text: 'Quando avevo {eta} {fatto}.',
        slots: {
          eta: ['sedici anni', "vent'anni", "trent'anni"],
          fatto: ['sono partito per il militare', 'ho perso il mio migliore amico', 'ho lasciato la scuola', 'ho vinto una gara di ballo'],
        },
      },
      {
        text: 'Mi *manca* {manca}.',
        slots: {
          manca: ['il profumo del pane di mia nonna', 'giocare a carte al bar', 'la voce di mio fratello', 'il mare della mia città'],
        },
      },
      {
        text: 'Mio *nonno* mi diceva sempre che {nonno}.',
        slots: { nonno: ['chi ha pazienza vince', 'bisogna lavorare con le mani', 'la famiglia viene prima di tutto'] },
      },
    ],
  },
]

export const toRef = (a: AvatarRef): AvatarRef => ({ name: a.name, color: a.color })
