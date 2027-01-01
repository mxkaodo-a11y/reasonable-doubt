/* CASE SIX: FORTY FORMS. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED, NINE YEARS AGO
     It was a hard winter, and there was one sack of coal for every name in the registry. So the Judge had names taken out: a comma here, a line
     there, forty cards in all. After that the old books had to go, because in the old books one could still count.
     2 March          Mizuki, a junior clerk of eighteen, is given a list to type: forty entries, for copying. It is a day too early.
     3 March  18:45   Toma, the messenger, leaves a lamp burning on the desk by the door, because his library books are due. He is always early.
              19:10   He gives them back. He takes forty minutes to choose three others. He is allowed three, and he has four.
              19:30   The old books burn. It begins on the top shelf, at the other end of the room. The lamp on the desk stays whole.
     4 March   8:30   The player, in their first week, copies forty sheets before lunch. Thirty-nine are cards. One is a verdict, the same size.
                      The girl at the next desk is Nozomi. The player asks her whether one has to read them. She doesn't think so.
              11:00   Mizuki is typing that verdict. In the middle of it she stops, and bends a key. It is the first crooked "e".
              11:20   The player stamps it, signs it, and goes to lunch.
              14:00   The trial. 14:30 A young man of twenty brings Toma some coffee, and something to sign. He hums. It is Hinata.
     Fumi, the librarian, told them where Toma had been. They wrote down that it had been an ordinary evening, and let her keep the reading room.
     Akihito has renewed the three books every month since then. She has stamped them every time, and thought that he knew.

   New here:  the player is a witness (`me`). The lines are what they have always told themselves, and the player objects to them */
const BOX6 = { scene: 'office', talk: [['', 'The box is still on my desk. Thirty-nine cards, all in one hand. Nobody has come for it.']],
  choose: [
    { t: 'Put back what is missing', x: 'Thirty-nine of them. It takes until the morning.', flag: 'commas', talk: [['', 'I don\'t know all of the names. I leave room for them. It is a very good hand, and for once it is doing something.'], ['', 'By five o\'clock there are fifty-eight people in the box.']] },
    { t: 'Give it to Akihito', x: 'He will know what to do with it.', flag: 'boxgiven', talk: [['akihito', 'You ought to burn it. It is the only thing that anybody has against you.', 'grave'], ['me', 'Yes.'], ['akihito', 'I\'ll get a receipt.', 'warm']] },
    { t: 'Give it back to Hinata', x: 'He had it first.', flag: 'boxback', talk: [['', 'I put it outside his door. In the morning it is outside mine again. The bow is a little neater.'], ['', 'We do that for three days. Neither of us mentions it.']] }] };

CASES.push({
  title: 'Forty Forms', accused: 'Toma', day: 'sixth', date: 54, dock: 'brother',
  before: ['notguilty1', 'upstairs', 'unread', 'cloth', 'margin', 'notguilty2', 'warm', 'notguilty3', 'mended', 'young', 'forty', 'trust', 'notguilty4', 'named', 'boxgone', 'curtain', 'ticks', 'coffee', 'leftcard', 'notguilty5', 'robe', 'coatsent'],
  begins: 'as if you had let everybody go',

  morning: {
    calendar: { from: 46, days: 7, label: 'A week later' },
    prologue: { kind: 'yesterday', steps: [
      { scene: 'library', talk: [
        ['', 'I have taken the old file to the reading room. There are sixty chairs in it, and nobody who talks.'],
        ['', 'I have read it four times. It is one page long. I keep reading the signature.'],
        ['', 'The librarian comes past, and puts something next to my elbow. It is a slip, out of the back of a book. Her hair hangs over one side of her glasses, so that one never quite knows what she is looking at.'],
        ['fumi', 'We shut at eight.', 'calm'],
        ['', 'It is the first thing that she has ever said to me. I look at the slip. Then I look at the date on it.']],
        choose: [
          { t: 'Thank her', x: 'Quietly.', flag: 'thankedfumi', talk: [['me', 'Thank you.'], ['fumi', 'It is only a slip.', 'smile'], ['', 'She has said it as if she had been carrying it for a long time, and it had been a good deal heavier than that.']] },
          { t: 'Ask her what it is', x: 'I would like to hear it from her.', flag: 'askedfumi', talk: [['me', 'What is this?'], ['fumi', 'It is what it says.', 'calm'], ['', 'She goes back to her counter. She has left her hand on the table for a moment longer than she needed to.']] }] },
      { days: { from: 53, days: 1, label: 'The next morning' } }] },
    before: [
      ['', 'There is a box on my desk. It wasn\'t there last night. Somebody has put string around it, and tied it in a very neat bow.'],
      ['', 'I know this box. It was under a bench in the corridor, on the sixth of February. When the doctor got up from the floor, it was gone.', null, 'boxgone'],
      ['', 'It has "Registry" on the side. Nozomi was going to bring it to me at two o\'clock.', null, '!boxgone'],
      ['', 'Next to it there is a cup of coffee. It is still hot. Nobody has seen anybody.'],
      ['', 'It is my handwriting. It is on every one of them.'],
      ['', 'Two Lunds have sent me a card. It has both of their names on it, and a comma so large that one could hang a coat on it.', null, 'mended notguilty3'],
      ['', 'There is a loaf on my step every morning now. This morning there were two. I think that she can tell.', null, 'notguilty1'],
      ['', 'The gatekeeper has said good evening to me. She has never done that. She looked it up first.', null, 'notguilty5'],
    ],
    after: [
      ['akihito', 'Have you read it?', 'grave'],
      ['me', 'Five times.'],
      ['akihito', 'And?', 'grave'],
      ['me', 'It is my signature.'],
      ['akihito', 'Yes.', 'neutral'],
      ['', 'He has known it for much longer than I have. He waits for me to catch up.'],
      ['akihito', 'There is a rule. A closed file can only be opened by the person who closed it. So nobody ever has. They would have to stand up and say that it was them.', 'book'],
      ['me', 'Is that why you have been so patient with me?'],
      ['akihito', 'At first.', 'warm', 'akihito+'],
      ['akihito', 'Yes.', 'neutral', '!akihito+'],
      ['hinata', 'You needn\'t do this, {name}. I say so as a friend. Nobody has ever opened one of those and been happier for it.', 'weary'],
      ['akihito', 'Nobody has ever opened one.', 'book'],
      ['hinata', '{Checks} checks. And do drink that while it is hot. I made it myself.', 'smile'],
      ['', 'He looks at the box, and at the bow, and then he admires my window.'],
    ],
  },

  late: 'G',
  delivery: [
    ['mizuki', 'This was in the box. It had slipped in between two of them. It isn\'t a card.', 'worried'],
    ['', 'She puts it down. She keeps her hand on it for a moment, as one does with something that might blow away.'],
    ['mizuki', 'One can feel how often it has been folded. Somebody has carried it about for a while, before they put it in.', 'uneasy'],
    ['', 'A light, quick hand. I know it from a registry slip. "Forty old cards, one box. For the examiner, at two."'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'Nine years ago the registry burned down, and Akihito\'s brother was convicted of it. The verdict has my signature on it. A closed file can only be opened by the person who closed it, and I have opened it.',
    who: [['toma', 'Convicted, nine years ago. He was the messenger.'], ['akihito', 'His brother.'], ['fumi', 'The librarian.']],
    ask: 'Who really burned the books?' },

  docs: {
    A: { name: 'The old verdict', w: 270, x: .01, y: .02, t: [.02, .01], r: -1.2, cls: 'charge oldverdict', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Verdict, nine years ago</p></header>
      <dl><dt>Accused</dt><dd class="typed">Toma, messenger</dd></dl>
      <p class="typed"><span data-h="A.fire">On the evening of 3 March the accused set fire to the registry, with a lamp.</span></p>
      <p class="typed crook"><span data-h="A.guilty">He is guilty. The sentence begins today, and has no end.</span></p>
      <p class="typed crook"><span data-h="A.time">Stamped 4 March, 11:20</span></p>
      <p class="sign" data-h="A.sign"><i class="hand">{name}</i><small>For the Court</small></p>
      <div class="stamp red">Guilty</div>` },
    B: { name: 'Confession of Toma', w: 258, x: .29, y: .03, t: [.05, .27], r: 1.1, cls: 'statement confession', html: `
      <h4 class="typed crook">Confession of Toma</h4>
      <p class="typed crook"><span data-h="B.lamp">I left a lamp burning in the registry.</span></p>
      <p class="typed crook"><span data-h="B.late">I was late for the library, and I ran.</span></p>
      <p class="typed crook"><span data-h="B.fault">It was my fault.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand">Toma</i><small>Signed 4 March, 14:30</small></p>` },
    C: { name: 'Library slip', w: 182, x: .83, y: .03, t: [.60, .02], r: -2, cls: 'receipt weather', html: `
      <h4>Reading room</h4><p>How to Keep Bees</p>
      <p class="hand"><span data-h="C.times">3 March<br>in 19:10, out 19:50</span></p>
      <p class="hand"><span data-h="C.due">3 books. Due 17 March</span></p>
      <p class="hand"><span data-h="C.renew">Renewed, renewed,<br>renewed (108)</span></p>` },
    D: { name: 'Fire report', w: 246, x: .06, y: .47, t: [.03, .57], r: 1.4, cls: 'medical slip', html: `
      <h3>Fire watch</h3><p><small>Registry, 3 March</small></p>
      <p class="hand"><span data-h="D.began">Began about 19:30, on the top shelf</span></p>
      <p class="hand"><span data-h="D.lamp">One lamp, on the desk by the door. Whole. Oil in it</span></p>
      <p class="hand"><span data-h="D.books">The old books: all gone</span></p>` },
    E: { name: 'List for copying', w: 264, x: .56, y: .02, t: [.40, .30], r: -.9, cls: 'statement', html: `
      <h4 class="typed">For copying, forty sheets</h4>
      <p class="typed"><span data-h="E.date">Typed 2 March. To be copied from 08:30, before lunch.</span></p>
      <p class="typed"><span data-h="E.lund">1. Lund, Ada Ida</span><br>2. Wenk, Gustav<br>3. ...</p>
      <p class="typed"><span data-h="E.dont">Do not compare with the old books.</span></p>` },
    F: { name: 'The box', w: 258, x: .335, y: .50, t: [.10, .62], r: -1.1, cls: 'medical card boxslip', html: `
      <h3>Registry of Varn</h3><p>Contents of one box</p>
      <p class="hand"><span data-h="F.count">39 cards</span></p>
      <p class="hand"><span data-h="F.form">1 other, the same size. Taken out, see file</span></p>
      <p class="hand"><span data-h="F.hand">All in one hand. Very neat</span></p>` },
    G: { name: 'A note in the box', w: 262, x: .635, y: .47, t: [.38, .55], r: 1.6, cls: 'medical slip boxnote', html: `
      <p class="hand"><span data-h="G.asked">You asked me that morning whether one had to read them.</span></p>
      <p class="hand"><span data-h="G.said">I said that I didn't think so.</span></p>
      <p class="hand"><span data-h="G.nine">I have thought about it for nine years. I would like to say something else now.</span></p>
      <p class="sign"><i class="hand">N.</i></p>` },
  },

  notes: {
    beforetrial: { t: 'Before the trial', x: 'The verdict was stamped at 11:20. Toma signed his confession at 14:30. He was guilty for three hours before he had said so.', from: 'A + B' },
    atcounter:  { t: 'Forty minutes at a counter', x: 'He gave his books back at 19:10, and took three others out at 19:50. The fire began at half past seven. He was standing in the reading room.', from: 'C + D' },
    lampwhole:  { t: 'A lamp that was whole', x: 'He did leave a lamp burning. It was found on the desk by the door, whole, with oil in it. The fire began on the top shelf.', from: 'B + D' },
    dayearly:   { t: 'A day too early', x: 'The list for copying was typed on the second of March. The old books burned on the third. Somebody already knew that they would be gone.', from: 'D + E' },
    begins:     { t: 'Where it begins', x: 'In the first sentence every "e" is straight. In the second one they lean. Somebody stopped typing in the middle of this page, and bent a key. It is the first one.', from: 'A' },
    crookT:     { t: 'The crooked letter', x: 'Toma\'s confession: every "e" leans to the right, from the first word on. He has signed it. He didn\'t write it.', from: 'B' },
    nocomma:    { t: 'It was never there', x: '"Lund, Ada Ida." It is the same in the list that the cards were copied from. Whoever copied it didn\'t lose a comma. It had been taken out before.', from: 'E' },
    fourmin:    { t: 'Four minutes', x: 'Forty sheets, from half past eight to twenty past eleven. That is four minutes for every one of them, and they had to dry.', from: 'A + E' },
    thirtynine: { t: 'Thirty-nine', x: 'There are thirty-nine cards in the box. The fortieth was a verdict. It was the same size, and it was lying in the middle.', from: 'F' },
    myhand:     { t: 'A very good hand', x: 'The cards and the verdict were signed by the same person. I have compared it with the register. I have compared it with my shopping list.', from: 'A + F' },
    overdue:    { t: 'A hundred and eight times', x: 'The rule allows two renewals. Somebody has asked for a hundred and eight of them, and somebody has stamped them all.', from: 'C' },
    askedher:   { t: 'Whether one had to', x: 'I asked the girl at the next desk whether one had to read them. She said that she didn\'t think so. She was nineteen. So was I.', from: 'G' },
  },

  magnify: {
    'A.fire': 'Straight letters, every one of them. I look at the next sentence.',
    'A.guilty': 'begins', 'A.time': 'The little wheels of the stamp are very clean. It was before lunch.', 'A.sign': 'myhand',
    'B.lamp': 'crookT', 'B.late': 'crookT', 'B.fault': 'crookT',
    'B.sign': 'His own hand. He has pressed very hard. People do that when they want to be helpful.',
    'C.times': 'Two stamps, forty minutes apart. She sets them by the clock.',
    'C.due': 'He would have been early. He always was.',
    'C.renew': 'overdue',
    'D.began': 'Pencil, and a thumb of soot. Whoever wrote this had been in there.',
    'D.lamp': '"Whole" has been underlined. Nobody has ever asked why.',
    'D.books': 'All gone. So nobody could look anything up.',
    'E.date': 'Straight letters. The second of March. It takes me a moment to see what is the matter with that.',
    'E.lund': 'nocomma',
    'E.dont': 'One doesn\'t forbid a thing that nobody would have thought of.',
    'F.count': 'I count them. I count them again, because of what I remember.',
    'F.form': 'thirtynine',
    'F.hand': 'It is. I was very proud of it.',
    'G.asked': 'askedher', 'G.said': 'askedher',
    'G.nine': 'The ink is quite new. She must have written it on the bench.',
  },
  compare: [
    ['A.time', 'B.sign', 'beforetrial'], ['A.guilty', 'B.sign', 'beforetrial'],
    ['C.times', 'D.began', 'atcounter'], ['A.fire', 'C.times', 'atcounter'], ['B.late', 'C.times', 'atcounter'],
    ['B.lamp', 'D.lamp', 'lampwhole'], ['A.fire', 'D.lamp', 'lampwhole'], ['B.fault', 'D.lamp', 'lampwhole'], ['B.fault', 'D.began', 'lampwhole'], ['B.lamp', 'D.began', 'lampwhole'], ['A.fire', 'D.began', 'lampwhole'],
    ['D.began', 'E.date', 'dayearly'], ['D.books', 'E.date', 'dayearly'], ['D.books', 'E.dont', 'dayearly'], ['A.fire', 'E.date', 'dayearly'],
    ['A.time', 'E.date', 'fourmin'],
    ['E.date', 'F.count', 'thirtynine'], ['E.date', 'F.form', 'thirtynine'], ['A.sign', 'F.form', 'thirtynine'],
    ['A.sign', 'F.hand', 'myhand'], ['F.hand', 'G.asked', 'askedher'],
    ['A.guilty', 'B.lamp', 'The same letter, on the same day. It hasn\'t been straight again since.'],
    ['B.late', 'C.due', 'They were due on the seventeenth. The ones before that were due on the third. He wasn\'t late for anything in his life.'],
  ],
  rules: [
    { id: 'reopen', t: 'A closed file can only be opened by the person who has closed it.',
      hit: { A: 'That would be me.' }, none: 'That rule is for closed files.' },
    { id: 'aftertrial', t: 'A verdict is stamped after the trial, and never before.',
      hit: { A: 'beforetrial' }, none: 'That rule is for verdicts.' },
    { id: 'signs', t: 'Whoever signs a verdict has read it.',
      hit: { A: 'It isn\'t a rule. It is a sentence that somebody would have liked to be true.' }, none: 'That rule is for verdicts.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['', 'Two seconds.'],
    ['hinata', 'Good afternoon. A closed file has been opened. I would like the court to know that this has never happened before.', 'neutral'],
    ['akihito', 'There is a rule for it. Only the person who has closed it can open it again.', 'book'],
    ['hinata', 'And who would want to do that?', 'smile'],
    ['me', 'I have done it already. This morning. There isn\'t a form, so I used a knife.'],
    ['', 'It takes the gallery a moment. Then it goes from row to row, like somebody putting out lamps.'],
    ['brother', 'Am I late?', 'shock'],
    ['', 'They have brought him up from downstairs. There is a red ribbon in his hair, with a bow on either side. They don\'t match. He will have done it without a mirror.'],
    ['akihito', 'No. You\'re not late.', 'warm'],
    ['brother', 'You\'ve got glasses.', 'smile'],
    ['akihito', 'You\'ve got a scar.', 'shock'],
    ['brother', 'That was only a door. It was in a hurry.', 'calm'],
  ],

  witnesses: [
  { id: 'fumi', plate: 'Witness one', quiet: true,
    goal: 'What has nobody ever asked her?',
    finale: { kind: 'who', q: 'Somebody stood at her counter for forty minutes, while the registry burned. Who?', of: 'hinata toma akihito nobody', a: 'toma', no: 'No. She would have written that down.' },
    enter: [
      ['fumi', 'Fumi. The reading room.', 'calm'],
      ['', 'She says it so quietly that the whole gallery leans forward. She waits until it has stopped creaking.'],
      ['', 'She has brought a book. She has kept a finger in it, so that she can go on as soon as this is over.'],
      ['hinata', 'A little louder, perhaps?', 'smile'],
      ['fumi', 'No.', 'smile'],
    ],
    lines: [
      { id: 'shut6', t: 'The reading room {shuts at eight}.', face: 'calm',
        press: [['me', 'Every evening?'], ['fumi', 'At five to eight I ring a small bell. Nobody likes it.', 'calm']] },
      { id: 'ordinary', t: 'It was {an ordinary evening}.', face: 'calm',
        press: [['me', 'The third of March, nine years ago. You remember it?'], ['fumi', 'I remember it quite well. I was told that it was ordinary.', 'calm'], ['', 'She has put a very small weight on "told". One would have to be a librarian to hear it.']] },
      { id: 'nobodythere', t: '{Nobody of interest} was there.', face: 'calm',
        press: [['fumi', 'That is what they wrote down. I thought it was a rude thing to say about a person.', 'shock'], ['me', 'About which person?'], ['', 'She looks at the ceiling, where it says SILENCE.']] },
      { id: 'stamps', t: 'I stamp {what is put in front of me}.', face: 'smile',
        press: [['me', 'So did I.'], ['fumi', 'I know. I have seen your hand. It is a very good hand.', 'calm']],
        ask: { note: 'overdue', q: 'Why she has never said no', flag: 'fumicounted', talk: [
          ['me', 'A book may be renewed twice. You have renewed these three a hundred and eight times.'], ['fumi', 'There is a rule about that. I have been looking for it.', 'smile'], ['akihito', 'I thought that you hadn\'t noticed.', 'shock'], ['fumi', 'It is a reading room. One notices everything. It is so quiet.', 'calm']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. She approves of it. It is the first time that anybody in here has.']] },
      { talk: [['', 'I say nothing, and neither does she. The gallery has stopped breathing, so as not to miss it.']] },
    ],
    objections: [
      { id: 'counter', line: 'nobodythere', with: ['C', 'atcounter'], show: 'C',
        rebut: { talk: [['hinata', 'A stamp! One turns the little wheels, and it says whatever one likes.', 'smile']],
          answers: [['Hers are very well looked after.'], ['She sets them by the clock, every day. You asked her to, for the tram.'], ['Then why has nobody turned them back? It has been lying in a book for nine years.', true]] },
        talk: [['me', 'On the third of March somebody gave three books back at ten past seven, and took out three others at ten to eight. It is your stamp.'], ['me', 'That is forty minutes at your counter.'], ['fumi', 'He couldn\'t make up his mind about the horse.', 'shock']] },
      { id: 'counter', line: 'ordinary', with: ['D', 'A'], show: 'D',
        rebut: { talk: [['hinata', 'Things burn. One has ordinary evenings all the same.', 'smile']],
          answers: [['Not very often.'], ['The registry is across the square from the reading room. She will have needed her curtains.', true], ['It depends on the evening.']] },
        talk: [['me', 'The registry burned down that evening. It began at half past seven.'], ['me', 'One can see it from your counter.'], ['fumi', 'We watched it. He asked me whether anybody was in there.', 'shock'], ['me', 'Who did?']] },
    ],
    needs: ['counter'], breaks: ['fumi', 'shock'],
    broken: [
      ['fumi', 'One is allowed three. He had four. It took him forty minutes to put one of them back.', 'shock'],
      ['fumi', 'We could see the light from the window. He said, "I hope that nobody is in there." And then he asked me whether he was still in time.', 'shock'],
      ['me', 'You have known that for nine years.'],
      ['fumi', 'Somebody came the next morning, with a form. I told them. They wrote down that it had been an ordinary evening. They asked me whether I liked my reading room.', 'calm'],
      ['', 'It is a very quiet voice. I had thought that she kept it like that for the sake of the books.'],
      ['akihito', 'I stood at your counter every month.', 'shock'],
      ['fumi', 'A hundred and eight times. I thought that you knew. I thought that this was what you came to tell me.', 'over'],
    ],
    leave: [['fumi', 'May I go back? There is nobody at the counter.', 'calm'], ['hinata', 'So very clear. What one could hear of it.', 'smile']],
  },
  { id: 'me', plate: 'Witness two', quiet: true,
    goal: 'What did I really do that morning?',
    finale: { kind: 'last', q: 'I have told it to myself so often.', lines: [['It was my first week!', ''], ['Somebody will have checked it!', ''], ['I would have remembered!', '']], final: ['I signed it', 'and I went to lunch', 'and I forgot'] },
    call: [
      ['akihito', 'I call the clerk who signed it.', 'grave'],
      ['', 'Nobody gets up. It takes me a moment.'],
      ['hinata', 'Akihito.', 'weary'],
      ['akihito', 'I have waited nine years to ask. I can wait until the examiner has walked over there.', 'grave'],
      ['', 'It is eleven steps. I have never counted them from this side.'],
    ],
    enter: [
      ['me', '{name}. Examiner.'],
      ['akihito', 'And before that?', 'neutral'],
      ['me', 'Junior clerk. It was my first week.'],
      ['', 'So this is what they have been looking at, all this time. It is a very large curtain.'],
    ],
    lesson: { t: 'My own words', x: ['I am the witness. These are the things that I have always told myself about that morning.', 'Stop me, and <b>object</b>. Nobody else is going to.'] },
    lines: [
      { id: 'readall', t: 'I {read all of them}.',
        press: [['akihito', 'Did you?', 'grave'], ['me', 'I must have. I always read everything.'], ['', 'It has become true at some time since then.']] },
      { id: 'allcards', t: 'There were {forty cards}.',
        press: [['akihito', 'You counted them?', 'book'], ['me', 'I was proud of it. Forty, before lunch.']] },
      { id: 'mistake', t: 'I {made a mistake}, with a comma.',
        press: [['me', '"Lund, Ada, Ida." I left one out. Two people have shared one coat ever since.'], ['', 'I have been carrying that comma for four weeks.']],
        ask: { note: 'askedher', q: 'What I had asked her', flag: 'askedthen', talk: [
          ['me', 'I asked the girl at the next desk whether one had to read them.'], ['', 'I can hear myself do it. I still can\'t see her face.'], ['me', 'She said that she didn\'t think so. I believe that we were both relieved.'], ['hinata', 'You were children.', 'weary'], ['akihito', 'So was he.', 'grave']] } },
      { id: 'aftertrial', t: 'I signed the verdict {after the trial}.',
        press: [['me', 'One does. It is in the rulebook.'], ['akihito', 'Yes. It is.', 'grave']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. I am good at it. It turns out to be quite different from here.']] },
      { talk: [['', 'I say nothing. Akihito waits. I think that he has learned it from me.']] },
    ],
    objections: [
      { id: 'unread6', line: 'readall', with: ['E', 'fourmin'], show: 'E', free: true,
        talk: [['me', 'From half past eight to twenty past eleven. That is four minutes for every one of them, and they had to dry.'], ['me', 'I didn\'t read them. I copied them. One can do that without reading. One is a good deal faster.'], ['akihito', 'Thank you.', 'grave'], ['', 'He isn\'t being polite. He has written it down.']],
        becomes: { id: 'readall', t: 'I {copied all of them}.', press: [['me', 'In a very good hand.']] } },
      { id: 'onewasnt', line: 'allcards', with: ['F', 'thirtynine'], show: 'F', free: true,
        talk: [['me', 'Thirty-nine. There are thirty-nine cards in that box. The fortieth was a verdict, and it was the same size.'], ['me', 'It was in the middle. I had got into the rhythm of it.'], ['hinata', 'Somebody had put it there, {name}. So that you wouldn\'t notice.', 'weary'], ['me', 'And I didn\'t.']],
        becomes: { id: 'allcards', t: 'There were {thirty-nine, and him}.', press: [['', 'I have never said it out loud before. It is a short sentence.']] } },
      { id: 'notlost', line: 'mistake', with: ['nocomma', 'E'], show: 'E', free: true, flag: 'nomistake',
        talk: [['me', 'It isn\'t in the list. The comma. Somebody had taken it out before I ever saw it.'], ['me', 'I didn\'t make a mistake. I copied forty of them, and I didn\'t make a single one.'], ['', 'It ought to be a relief.']],
        becomes: { id: 'mistake', t: 'I didn\'t {make one mistake}.', press: [['akihito', 'No. They could rely on you.', 'grave']] } },
      { id: 'toosoon', line: 'aftertrial', with: ['A', 'B', 'beforetrial'], show: 'A', free: true,
        talk: [['me', 'Twenty past eleven. They didn\'t try him until two.'], ['', 'I had finished early. I remember that I was praised for it.'], ['brother', 'I did wonder why they weren\'t asking me anything.', 'calm']],
        becomes: { id: 'aftertrial', t: 'I signed it {before lunch}.', press: [['me', 'I was told to be finished before lunch. So I was.']] } },
    ],
    needs: ['unread6', 'onewasnt', 'toosoon'], breaks: ['me', ''],
    broken: [
      ['', 'It was soup. I remember the soup.'],
      ['me', 'I remember what there was for lunch, Akihito. I don\'t remember him.'],
      ['akihito', 'No.', 'grave'],
      ['akihito', 'I wanted you to have done it on purpose. For nine years. And then you came here, and you gave that boy your handkerchief.', 'grave', 'cloth'],
      ['akihito', 'I wanted you to have done it on purpose. For nine years. And then you came here, and you read everything.', 'grave', '!cloth'],
      ['akihito', 'It is so much harder to be angry with somebody who has only been tidy.', 'grave'],
      ['akihito', 'I had meant to hate you for a good deal longer than this.', 'shy', 'akihito*'],
      ['', 'There is a form for everything in this building. There isn\'t one for this.'],
    ],
    fork: {
      press: { t: 'Say that you are sorry.', flag: 'sorry6', talk: [['me', 'I am sorry.'], ['akihito', 'I know. One can tell by how you read.', 'warm'], ['', 'It doesn\'t make anything lighter. But he moves over a little at the rail, so that there is somewhere to put my hands.']] },
      wait: { t: 'Say nothing.', flag: 'stood', talk: [['', 'I don\'t say anything. I don\'t look away, either. It takes a long time, and it is the least that I can do.'], ['akihito', 'They always begin to explain. You are the first one who hasn\'t.', 'neutral']] },
    },
    leave: [['', 'I go back to my own place. It is eleven steps in this direction, too.'], ['hinata', 'That was quite unnecessary, {name}. But so well put.', 'weary']],
  },
  { id: 'toma', plate: 'The accused', quiet: true,
    goal: 'What has he been sorry for, all this time?',
    finale: { kind: 'word', q: 'It wasn\'t his lamp, and it wasn\'t an accident. What did somebody want to be rid of?', a: 'BOOKS', after: [['me', 'Not yours. The ones on the top shelf.']] },
    enter: [
      ['toma', 'Toma. I used to be the messenger.', 'calm'],
      ['', 'He is twenty-eight. He has spent a third of it two floors under this room.'],
      ['toma', 'Is that the new one? With the ribbon? He\'s got it nearly right.', 'smile'],
      ['', 'Up in the gallery Takahashi puts a hand to his ear, and turns pink.', null, '!guilty4'],
    ],
    lines: [
      { id: 'waslate', t: 'I was {late for the library}.', face: 'calm',
        press: [['toma', 'I ran the whole way. I was only just early.', 'smile']],
        ask: { note: 'overdue', q: 'About the three books', flag: 'booksdue', talk: [
          ['me', 'Your brother has renewed them. Every month.'], ['toma', 'All three? The horse, too?', 'smile'], ['akihito', 'I know a great deal about bees.', 'warm'], ['', 'For a moment they look very much alike. It is something that they do with their shoulders.']] } },
      { id: 'leftlamp', t: 'I {left a lamp burning}.', face: 'calm',
        press: [['toma', 'On the desk by the door. I thought of it on the stairs. I thought, I\'ll do it tomorrow.', 'calm']] },
      { id: 'myfault', t: 'So it was {my fault}.', face: 'calm',
        press: [['toma', 'It was the only lamp. What else would it have been?', 'calm'], ['', 'He isn\'t defending himself. He is trying to be of help.']] },
      { id: 'signedit', t: 'I {confessed}. It was all quite true.', face: 'calm',
        press: [['toma', 'They had written it out for me already. It was much better than I would have done it.', 'smile']],
        ask: { note: 'crookT', q: 'Who wrote it for him', flag: 'firste', talk: [
          ['me', 'Every "e" in it leans over.'], ['toma', 'I thought that it was the ink. It had been such a bad day.', 'calm'], ['mizukiback', 'It wasn\'t the ink.'], ['', 'She is standing at the back again, next to the door. She has taken off her right glove.'], ['mizukiback', 'It was the first one. One had to do something, and there was only the one key within reach.']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. He looks round the room, at the candles and the windows. He is reading it, as one reads something that one has had read to one.']] },
      { talk: [['', 'I say nothing. He pulls one of his bows straight. Now it is the other one that is wrong.']] },
    ],
    objections: [
      { id: 'notyours', line: 'myfault', also: 'leftlamp', with: ['D', 'lampwhole'], show: 'D',
        rebut: { talk: [['hinata', 'He left a lamp, and there was a fire. One needn\'t be a professor.', 'smile']],
          answers: [['There are many kinds of lamp.'], ['The lamp was found on the desk. It was whole, and there was still oil in it.', true], ['Professors have fires, too.']] },
        talk: [['me', 'You did leave a lamp burning. You are quite right about that. You have been right about it for nine years.'], ['me', 'It stood on the desk by the door, and in the morning it was still standing there. The fire began on the top shelf, at the other end of the room.'], ['toma', 'It didn\'t fall over?', 'shock'], ['me', 'It is in the report. I don\'t think that anybody has ever read it to you.']],
        becomes: { id: 'myfault', t: 'Then {what was it}?', face: 'shock', press: [['toma', 'It was burning when I left. I am quite sure of it. I have thought about it every night.', 'calm']] } },
      { id: 'receipt', line: 'signedit', with: ['A', 'B', 'beforetrial', 'crookT'], show: 'B',
        rebut: { talk: [['hinata', 'But he agrees with it! One can\'t object to a man who agrees.', 'laugh']],
          answers: [['One can always object.'], ['He agreed three hours after the verdict. That isn\'t a confession. It is a receipt.', true], ['Then I agree, too.']] },
        talk: [['me', 'They had your verdict at twenty past eleven. They only needed you to sign for it.'], ['toma', 'He said that it would be easier for my brother. If it was tidy.', 'calm'], ['akihito', 'Who said that?', 'shock'], ['toma', 'A young man. He was very nice. He brought me some coffee, and he hummed.', 'smile'],
          ['', 'Nobody looks at the Prosecutor. I have never heard anything as loud as that.']],
        becomes: { id: 'signedit', t: 'I {signed what they gave me}.', face: 'calm', press: [['toma', 'It was good coffee.', 'calm']] } },
    ],
    needs: ['notyours', 'receipt'], breaks: ['toma', 'over'],
    broken: [
      ['toma', 'Then I didn\'t do it.', 'over'],
      ['', 'He says it as one puts on a shoe that somebody has lent one.'],
      ['toma', 'I have been so sorry. I\'ve written to them. The people in the books. I didn\'t know what they were called, so I put, "To whom it may concern."', 'over'],
      ['akihito', 'They never arrived.', 'grave'],
      ['toma', 'I thought that they were angry.', 'smile'],
      ['toma', 'Are they very late by now? The books?', 'calm'],
      ['fumiaway', 'No.'],
      ['', 'It comes from the last row. It is the loudest that I have ever heard her.'],
    ],
    leave: [['toma', 'Shall I go back down? I know the way.', 'calm'], ['hinata', 'Not yet. We haven\'t quite finished with you.', 'neutral']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'fire', people: 'hinata akihito fumi toma mizuki', q: 'Who burned the books?',
    open: [['akihito', 'They burned on the third. By half past eight the next morning there was a list, and forty cards, and somebody to copy them. That is very quick.', 'book'], ['hinata', 'The registry has always been so efficient.', 'smile']],
    lines: [
      { id: 'theboy', who: 'hinata', t: 'The boy {confessed}. It is signed.', face: 'neutral', press: [['hinata', 'He was so cooperative. One hardly meets that any more.', 'weary']] },
      { id: 'smelled', who: 'toma', t: 'I could {smell it} from the counter.', face: 'calm', press: [['toma', 'I thought that it was somebody\'s supper.', 'shock']] },
      { id: 'bright', who: 'fumi', t: 'It was {bright enough to read by}.', face: 'calm', press: [['fumi', 'I drew the curtains. It didn\'t seem right to read by it.', 'over']] },
      { id: 'typedit', who: 'mizuki', t: 'The list was typed {the day before}.', face: 'uneasy', press: [['mizuki', 'One was given it on the second. One thought nothing of it. One has thought of it since.', 'uneasy']] },
      { id: 'coal', who: 'akihito', t: 'It had been {a hard winter}.', face: 'grave', press: [['akihito', 'One sack of coal for every name. My mother used to say that it was a good thing that there were four of us.', 'grave']] },
    ],
    object: [{ id: 'dboy', line: 'theboy', with: ['A', 'B', 'beforetrial'], show: 'A',
      talk: [['me', 'He signed at half past two. The verdict had been stamped at twenty past eleven. He confessed to something that had been decided before lunch.'], ['hinata', 'He did say that it was no trouble.', 'weary']],
      becomes: { id: 'theboy', who: 'hinata', t: 'The boy {signed what he was given}.', face: 'weary', press: [['hinata', 'We all did.', 'weary']] } }],
    agree: [{ id: 'dlist', line: 'typedit', with: ['E', 'dayearly', 'D'], show: 'E', free: true,
      talk: [['me', 'The second of March. It is on the list. And the books burned on the third.'], ['me', 'So on the second somebody already knew who was going to be left when they were gone.'], ['mizuki', 'Forty names. There were more of them in the books.', 'uneasy'], ['', 'How many more? Nobody asks it. One can hear everybody not asking it.']] }],
    end: [['akihito', 'They took people out. And then they burned the books, so that nobody could count.', 'grave'], ['hinata', 'There wasn\'t enough coal. Somebody had to be cold. It was thought kinder if it was somebody who wasn\'t there.', 'weary'],
      ['', 'He says it very gently. I believe that somebody once said it to him, in just that voice.']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '2 March', scene: 'stacks', who: 'mizuki', face: 'worried', t: 'Mizuki is given a list to type. It has forty names on it.' },
      { at: '3 March, 19:10', scene: 'library', who: 'toma', face: 'shock', gap: true, t: 'Toma has run to the library. He has left a lamp burning.' },
      { at: '19:30', scene: 'fire', t: 'The old books burn. It begins on the top shelf.' },
      { at: '4 March, 8:30', scene: 'office', gap: true, t: 'I copy forty sheets before lunch. I don\'t read them.' },
      { at: '11:20', scene: 'verdict', t: 'One of them is a verdict. I sign it.' },
      { at: '14:30', scene: 'cells', who: 'hinata', face: 'smile', gap: true, t: 'A young man brings Toma some coffee, and something to sign.' },
    ],
    wrong: [
      { scene: 'stacks', who: 'toma', face: 'shock', t: 'Toma knocks over the lamp, and runs away.' },
      { scene: 'office', t: 'I read all of them, and wonder about one.' },
      { scene: 'library', who: 'fumi', face: 'calm', t: 'Fumi says where he was, and somebody listens.' },
    ],
    end: [['', 'There are six pictures, and I am in two of them. I have never been in any before.'], ['', 'I look at them for quite a long time. Then I take the stamp. It is the same one.']],
  },

  closing: {
    none: [['hinata', 'So it was all just as it said. How reassuring for you, {name}.', 'smile']],
    some: [['hinata', 'There are one or two things that one would do differently today. There always are.', 'smile']],
    all:  [['hinata', 'I was twenty. I was told to take him some coffee.', 'weary'], ['hinata', 'It was the first time that I had ever made it for anybody. He said that it was very good.', 'weary'], ['', 'He is looking at his hands. I think that he has forgotten that the rest of us are here.']],
    always: [
      ['akihito', 'I could have had another examiner. I asked for you.', 'grave'],
      ['akihito', 'Whatever it says, I would like you to come to supper.', 'shy', 'akihito*'],
      ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Old verdict as good as new', lead: `A file that had been closed for nine years was opened by mistake yesterday, and has been closed again. Examiner {misname} had already signed it once, and found that this was enough.`,
      more: 'Readers are reminded that files keep better in the dark.',
      side: [['Coal', 'The depot thanks residents for their patience, and asks for the sacks back.'], ['Reading room', 'Books may be renewed twice.']] },
    notguilty: { head: 'Short delay ends', lead: `Toma, a messenger, was released today after a short delay. The Court finds that the old registry burned down by itself. Examiner {misname} has signed the file for the second time.`,
      more: 'The delay was nine years.',
      side: [['Found', 'Thirty-nine persons. They may apply to the registry, if they can prove it.'], ['Coal', 'The depot thanks residents for their patience, and asks for the sacks back.']] },
    pending: { head: 'Fire still being looked into', lead: `A fire that was put out nine years ago is being looked into. Residents who remember it are asked to stop.`,
      more: 'The smoke has been dealt with.',
      side: [['Lost', 'A list. Forty lines. The finder is asked not to read it.'], ['Coal', 'The depot thanks residents for their patience, and asks for the sacks back.']] },
  },

  evening: {
    guilty: [
      { paper: 'guilty' },
      { scene: 'cells', talk: [['toma', 'Could you tell him that I\'m not cross? He always thinks that I am.', 'smile'], ['', 'I say that I will.'], ['toma', 'It was nice to be up there. There were so many windows.', 'calm'], ['', 'He has given me a letter. "To whom it may concern." I am the first person who has ever taken one with them.']] },
      { scene: 'library', talk: [['', 'Akihito puts three books on the counter. The librarian looks at them. She doesn\'t reach for the stamp.'], ['fumi', 'I can\'t.', 'over'], ['akihito', 'No.', 'grave'], ['', 'He leaves them there. He walks past me as one walks past a chair.']] },
      BOX6,
      { scene: 'office', talk: [['hinata', 'You signed it twice. I don\'t think that I could have done that.', 'weary'], ['', 'It is meant as a kindness. I have never been so frightened of one.'], ['hinata', 'Coffee?', 'smile']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { scene: 'library', talk: [
        ['', 'He puts three books on the counter, one after the other, with the edges straight.'], ['toma', 'I\'m so sorry. They\'re a little late.', 'shock'], ['fumi', 'They were due today.', 'smile'],
        ['', 'She stamps them in. She doesn\'t stamp them out again. It is a very small sound, and sixty chairs hear it.'], ['toma', 'Would you have anything about bees?', 'calm'], ['akihito', 'I can tell you about bees.', 'warm'],
        ['', 'They walk to the tram. He stops in front of every window. His brother waits, each time, as if they had all the time in the world.'],
        ['akihito', 'There\'s soup. It\'s terrible. You had better come, too.', 'warm', 'akihito+']] },
      BOX6,
      { scene: 'office', talk: [['', 'There is no coffee in the morning. There is a cup, and it has been washed twice, and it is empty.'], ['', 'I ask at the front desk. The Prosecutor is in. Nobody has seen him.']] },
    ],
    pending: [
      { paper: 'pending' },
      { days: 2, label: 'Two days later' },
      { scene: 'cells', talk: [['toma', 'I\'m pending!', 'smile'], ['toma', 'It\'s much better. I was "no end" before.', 'smile'], ['', 'His brother has brought the horse. They are reading it through the bars, a page each. They are both very bad at the voices.'], ['akihito', 'It isn\'t enough.', 'grave'], ['akihito', 'It\'s more than there was on Monday.', 'neutral']] },
      BOX6,
      { scene: 'stacks', talk: [['mizuki', 'I have put him under T. He is the only one in that drawer who is alive.', 'neutral'], ['mizuki', 'One checks, now and then. One knocks.', 'smile']] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is open.',
  ending: 'click',
  after: [
    ['', 'It is a different sentence. It has the same number of "e"s in it.'],
    ['', 'It is after midnight. I am putting on my coat, when I hear somebody humming. Two bars of it, a little out of tune.'],
    ['', 'It comes from upstairs. There is only one thing upstairs.'],
    ['', 'The humming stops. Then I hear the Judge.'],
    ['judge', TAPES.open],
    ['', 'The same words. At half past twelve at night, in an empty room.'],
    ['', 'Two seconds.'],
    ['*', 'rewind'],
    ['', 'A click. And then something being wound back to the beginning.'],
  ],
});
