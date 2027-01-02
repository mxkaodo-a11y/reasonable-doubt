/* REASONABLE DOUBT — the words every case shares. Each case has its own file: js/case1.js and so on.
   Rename people in CAST, rewrite any line. Nothing here is code you can break as long as the
   brackets and commas stay, and `node tests/words.js` tells you if something no longer fits.

   A line of talk is  [who, 'text', face, when]
     who   a name from CAST, 'me' for the examiner, '' for the examiner's thoughts
     face  which picture (see img/cast), can be left out or null
     when  only said if this happened, e.g. 'tidy' or 'guilty1 !upstairs'. Can be left out.
           Things that happen: a flag set somewhere in the case files, the name of a note the
           player holds or once held, or a verdict with its day: guilty1, notguilty1, pending1, guilty2...
           And what people think of the player: syuri+ (a friend), city- and so on, see js/meets.js.
   {curly brackets} in a testimony mark the part the player can grab.
   {name} in talk is the name the player signed with. */

/* He: Hinata, Akihito, Kei, Takahashi, Orr, Captain Saal, Haas, Toma, Silas. She: Vera, Agnes, Fumi, Mizuki, Sayaka, Syuri, Ada, Ida, Chiyo, Nozomi, the gatekeeper. */
const CAST = {
  me:     { name: 'Examiner', role: 'Before that, junior clerk', voice: 0 },
  hinata:  { name: 'Hinata', role: 'Prosecutor', voice: 196, face: 'smile', seat: 'pros' },
  akihito: { name: 'Akihito', role: 'Defender', voice: 130, face: 'neutral', seat: 'def' },
  mizuki:  { name: 'Mizuki', role: 'Archivist', voice: 262, face: 'neutral', seat: 'witness' },
  judge:  { name: 'The Judge', role: 'By speaker', voice: 82, seat: 'judge' },
  sayaka:  { name: 'Sayaka', role: 'Baker', voice: 311, face: 'smile', seat: 'dock' },
  /* `as`: the same person somewhere else, with the same pictures */
  keeper: { name: 'Matthis Orr', role: 'The accused', voice: 110, face: 'calm', seat: 'dock', as: 'orr' },
  syuri:   { name: 'Syuri', role: 'Seamstress', voice: 247, face: 'neutral', seat: 'witness' },
  kei:     { name: 'Kei', role: 'Physician, city infirmary', voice: 165, face: 'neutral', seat: 'witness' },
  /* `clean`: once this has happened, or on any later day, the pictures ending in "clean" are used */
  takahashi: { name: 'Takahashi', role: 'Office messenger', voice: 220, face: 'worried', seat: 'witness', clean: 'cloth' },
  saal:   { name: 'Captain Saal', role: 'Master of the Marit', voice: 148, face: 'calm', seat: 'witness' },
  captain: { name: 'Captain Saal', role: 'From the gallery', voice: 148, as: 'saal' },
  orr:    { name: 'Matthis Orr', role: 'Keeper, Varn Point', voice: 110, face: 'calm', seat: 'witness' },
  lund:   { name: 'Lund, Ada Ida', role: 'Dyer. One person, according to the registry', voice: 311 },
  ada:    { name: 'Ada Lund', role: 'Dyer', voice: 330, face: 'smile', seat: 'witness', side: 'left' },
  ida:    { name: 'Ida Lund', role: 'Dyer', voice: 294, face: 'neutral', seat: 'witness', side: 'right' },
  adaway: { name: 'Ada Lund', role: 'From the gallery', voice: 330 },
  courier: { name: 'Takahashi', role: 'The accused', voice: 220, face: 'worried', seat: 'dock', as: 'takahashi', clean: 'cloth' },
  /* `later`: the name on the plate, once this has happened */
  chiyo:  { name: 'The canteen lady', role: 'Court canteen', voice: 277, face: 'calm', seat: 'witness', later: ['named', 'Chiyo'] },
  nozomi: { name: 'Nozomi', role: 'Deputy Registrar', voice: 262, face: 'smile' },
  gate:   { name: 'The gatekeeper', role: 'Gate of the Court', voice: 233, face: 'calm', seat: 'witness' },
  haas:   { name: 'J. Haas', role: 'Examiner, until 7 January', voice: 130, face: 'calm', seat: 'witness' },
  mizukiback: { name: 'Mizuki', voice: 262 },
  toma:   { name: 'Toma', role: 'Messenger, nine years ago', voice: 185, face: 'calm', seat: 'witness' },
  brother: { name: 'Toma', role: 'The accused', voice: 185, face: 'calm', seat: 'dock', as: 'toma' },
  fumi:   { name: 'Fumi', role: 'Librarian', voice: 277, face: 'calm', seat: 'witness' },
  fumiaway: { name: 'Fumi', role: 'From the gallery', voice: 277 },
  porter: { name: 'A voice on the stairs', voice: 120 },
  /* the wedding: js/case8.js */
  vera:   { name: 'Vera Brandt', role: 'Nursing sister, until yesterday', voice: 277, face: 'calm', seat: 'witness' },
  bride:  { name: 'Vera Brandt', role: 'The accused', voice: 277, face: 'calm', seat: 'dock', as: 'vera' },
  agnes:  { name: 'Agnes Brandt', role: 'The mother of the groom', voice: 247, face: 'calm', seat: 'witness' },
  mother: { name: 'Agnes Brandt', role: 'From the gallery', voice: 247, as: 'agnes' },
  silas:  { name: 'Silas', role: 'Piano tuner', voice: 139, face: 'calm', seat: 'witness' },
  /* Part Two: js/case9.js and after */
  gunman: { name: 'Silas', role: 'The accused', voice: 139, face: 'calm', seat: 'dock', as: 'silas' },
  idadock: { name: 'Ida Lund', role: 'The accused', voice: 294, face: 'neutral', seat: 'dock', as: 'ida' },
  keigone: { name: 'Kei', role: 'The accused. Nobody knows where he is', voice: 165 },
  akidock: { name: 'Akihito', role: 'The accused', voice: 130, face: 'grave', seat: 'dock', as: 'akihito' },
  gatedock: { name: 'The gatekeeper', role: 'The accused', voice: 233, face: 'calm', seat: 'dock', as: 'gate' },
  orraway: { name: 'Matthis Orr', role: 'Outside', voice: 110, as: 'orr' },
  syuriaway: { name: 'Syuri', role: 'From the gallery', voice: 247 },
};

/* The Judge only ever says these. Word for word, with the same cough, whatever the case. */
const TAPES = {
  open:  'This court is in session. *khm* Let the file be closed before the light goes.',
  wrong: 'The court will not hear that again. *khm* Proceed.',
  end:   'Questioning is over. *khm* The examiner will stamp the file.',
};

/* Said when something does not hold. The Prosecutor is never warmer than now. */
const WRONG = [
  ['hinata', 'Oh, very good. Very sharp. Do go on like that.', 'laugh'],
  ['hinata', 'Excellent instinct! I told them you had instinct.', 'laugh'],
  ['hinata', 'Now that is what this court has been missing.', 'smile'],
  ['hinata', 'Beautifully put. I mean it.', 'laugh'],
  ['hinata', 'I shall be sorry when this afternoon is over.', 'smile'],
];
/* in Part Two nobody is enjoying it */
const WRONG2 = [
  ['hinata', 'No. I am sorry. I would like it to be that, too.', 'weary'],
  ['hinata', 'That isn\'t it. Take your time. We have nowhere to be.', 'neutral'],
  ['hinata', 'It doesn\'t hold. I wish that it did.', 'weary'],
  ['hinata', 'No. I used to be pleased when you did that.', 'weary'],
];
const EMPTY = [['', 'My voice has run out before my questions have.']];

const VERDICTS = {
  guilty:     { t: 'Guilty', x: 'The accused is sentenced.' },
  notguilty:  { t: 'Not guilty', x: 'The accused goes free today.' },
  pending:    { t: 'Insufficient evidence', x: 'The accused stays in a cell, file pending.' },
};

const COMPARE_NOTHING = 'I hold them side by side. These two have no quarrel.';
const CASES = [];
