/* CASE ONE: THE BAKER. See js/story.js for how lines are written.

   An objection:  line   which testimony line it stops
                  with   papers (one letter) and notes (a name) that contradict it
                  rebut  what the Prosecutor answers when only a paper was shown. A note ends the argument.
   A question (ask) appears on a line only for a player who holds that note.
   A goal         what the player wants to find out from a witness. A finale: a small game, just before the truth comes out (js/games.js) */
CASES.push({
  title: 'The Baker', accused: 'Sayaka', day: 'first', date: 14, dock: 'sayaka', register: true,

  /* for somebody who has never been here: the city, the court, and how one gets there */
  morning: {
    prologue: { kind: 'yesterday', steps: [
      { scene: 'roof', talk: [
        ['', 'This is Varn. It is a port, and it is cold, and since the war it has been a country all by itself.'],
        ['', 'The war has left us with very little coal, and with thousands of crimes that nobody ever solved. People were afraid of their own neighbors.'],
        ['', 'So the city made a promise. There would be a new court, and it would close every case on the very day that it was opened.'],
        ['', 'It is called the Court of Closure. Everybody feels a good deal safer now. Nobody has asked how it can be right so quickly.'],
      ] },
      { scene: 'tram', talk: [
        ['', 'I am not a judge, and I am not with the police. I have been a clerk for nine years, in one office after another. I copy things. I have excellent handwriting, and nobody has ever asked me for anything else.'],
        ['', 'Then there was a letter. "The Court of Closure needs a new examiner. Please begin on the fourteenth of January, at six in the morning."'],
        ['', 'It didn\'t say why they wanted me. It didn\'t say what an examiner does. I read it eleven times, to make sure.'],
        ['', 'Today is the fourteenth of January. This is the first tram.'],
      ] },
    ] },
    before: [
      ['', 'Six in the morning. The radiator knocks twice, like somebody who would rather not come in.'],
      ['', 'So this is my office. One desk. One lamp. A coat on the hook, too large for me, with a tram ticket in the pocket.'],
    ],
    after: [
      ['', 'I sit down, and I wait. Nobody comes until half past eight.'],
      ['hinata', 'There you are. Sit, sit! I am Hinata. I brought coffee. Nobody should begin a new job on an empty stomach.', 'smile'],
      ['', 'One dark glass, over one eye. He keeps the smile on the other side, where you can see it.'],
      ['me', 'The letter didn\'t say what I am supposed to do.'],
      ['hinata', 'Didn\'t it? How like us. It is quite simple. You are the examiner. Every case gets one.', 'laugh'],
      ['hinata', 'In the morning you read the papers. In the afternoon there is the trial, and you question the witnesses. And in the evening you take the stamp, and decide. Guilty, or not guilty.', 'smile'],
      ['me', 'I decide that?'],
      ['hinata', 'Nobody else! I am only the Prosecutor. I say that they did it. And then there is the Defender, who says that they didn\'t.', 'smile'],
      ['akihito', 'Does this one read?', 'neutral'],
      ['hinata', 'This one has excellent handwriting.', 'laugh'],
      ['akihito', 'That isn\'t what I asked.', 'book'],
      ['', 'A long dark-red coat goes away down the corridor. It has been out in the rain all night.'],
      ['hinata', 'And that was the Defender. Akihito. Don\'t mind the tone.', 'smile'],
      ['me', 'Whose coat is that, on the hook?'],
      ['hinata', 'The last examiner\'s. Left in such a hurry! We keep meaning to do something about it.', 'laugh'],
      ['', 'The dust on the shoulders is even. Nobody has been meaning to do anything.'],
      ['hinata', 'Now, your first case. You\'ll like this one. This morning Mr. Vask, who collects the rents, buys a bun on his way to work. At five to eight he falls off his chair, and is dead. It was poison.', 'smile'],
      ['hinata', 'So we have arrested the baker. Her name is Sayaka, and she owed him some rent. It is a very tidy file.', 'smile'],
      ['me', 'And the trial?'],
      ['hinata', 'This afternoon! Every case is closed the day it is opened. People sleep better.', 'laugh'],
      ['hinata', '{Checks} checks, {name}, that is all the morning there is. Drink it while it\'s hot.', 'smile'],
    ],
  },

  /* the Archivist brings one paper late, by mistake */
  late: 'F',
  delivery: [
    ['mizuki', 'Housing Office log. You didn\'t ask for it. My mistake.', 'neutral'],
    ['', 'There is a cloth tied over her eyes. Her hand finds my desk without touching anything else on it.'],
    ['me', 'You can\'t see what you are giving me.'],
    ['mizuki', 'No. The work goes better if one doesn\'t look.', 'smile'],
    ['mizuki', 'It is colder in the stacks than people think.', 'neutral'],
    ['', 'There is ink on her right hand. The paper stays exactly where she put it.'],
  ],

  /* data-h marks something that can be examined. `typed` letters come from a typewriter;
     `crook` means that typewriter. x, y: place on the desk; t: place on a tall screen. */
  /* the whole case on one card, before the papers */
  brief: { what: 'This morning Mr. Vask, a rent inspector, ate a bun on his way to work. At five to eight he fell down dead at his desk. It was poison, and the police have arrested the baker.',
    who: [['sayaka', 'Accused. She baked the bun.'], { name: 'Oren Vask', x: 'The dead man. He collected the rents.' }, ['syuri', 'A neighbor. She says that she saw it.'], ['kei', 'The doctor. He examined Mr. Vask.'], ['takahashi', 'The messenger at Mr. Vask\'s office.']],
    ask: 'Did Sayaka really poison him?' },

  docs: {
    A: { name: 'Charge sheet', w: 268, x: .01, y: .02, t: [.02, .01], r: -1.6, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <figure class="nophoto"><span>No photograph supplied</span></figure>
      <dl><dt>Accused</dt><dd class="typed">Sayaka, baker, Cooper Street</dd>
      <dt>Deceased</dt><dd class="typed">Oren Vask, rent inspector, Housing Office</dd></dl>
      <p class="typed"><span data-h="A.time">Mr. Vask collapsed at his desk at 07:55.</span>
      <span data-h="A.bun">A half-eaten bun from the bakery of the accused was beside him.</span></p>
      <p class="typed"><span data-h="A.motive">Motive: unpaid rent.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Statement, Syuri', w: 276, x: .275, y: .05, t: [.05, .30], r: 1.1, cls: 'statement', photo: 'syuri', html: `
      <h4 class="typed crook">Statement of Syuri, seamstress</h4>
      <p class="typed crook"><span data-h="B.light">At 07:10 I looked across from my window. The bakery was bright as day.</span></p>
      <p class="typed crook"><span data-h="B.powder">I saw the baker stir white powder from a brown jar into her dough.</span></p>
      <p class="typed crook"><span data-h="B.sold">Then she sold Mr. Vask a bun.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand low">Syuri</i><small>Signed, page 1 of 1</small></p>` },
    C: { name: 'Electricity notice', w: 258, x: .555, y: .02, t: [.47, .02], r: -.7, cls: 'notice', html: `
      <h3>Varn Light &amp; Power</h3><p class="sub"><span data-h="C.typo">Scheduled interuption</span></p>
      <p class="big"><span data-h="C.hours">Cooper Street<br><b>06:00 to 07:30</b><br>No power</span></p>
      <p><span data-h="C.sun">Residents are reminded that sunrise is at 07:48. Candles are sold at the depot, two per household.</span></p>
      <div class="stamp blue" data-h="C.stamp">Winter<br>notice</div>` },
    D: { name: 'Medical report', w: 280, x: .13, y: .40, t: [.03, .56], r: .8, cls: 'medical', photo: 'kei', html: `
      <h3>City infirmary</h3><dl><dt>Name</dt><dd class="hand">O. Vask</dd><dt>Cause</dt><dd class="hand">Poison</dd></dl>
      <p><span class="hand" data-h="D.acts">Acts 10 to 15 minutes after it is swallowed.</span></p>
      <p class="box"><small>Conclusion</small><span class="typed crook" data-h="D.concl">Consistent with the bun.</span></p>
      <p class="hand margin" data-h="D.margin">Bun tested.<br>Clean.<br>See cup.</p>
      <p class="sign" data-h="D.sign"><i class="hand">Kei</i><small>Physician's signature</small></p>` },
    E: { name: 'Bakery receipt', w: 176, x: .815, y: .06, t: [.62, .33], r: -2.4, cls: 'receipt', html: `
      <h4>Sayaka</h4><p>Cooper Street</p>
      <p class="hand"><span data-h="E.item">1 bun</span></p><p class="hand"><span data-h="E.time">07:05</span></p>
      <p class="hand">paid, thank you</p>` },
    F: { name: 'Housing Office log', w: 282, x: .50, y: .42, t: [.40, .60], r: 1.5, cls: 'log', photo: 'takahashi', html: `
      <h3>Housing Office</h3><p>Front desk log</p>
      <p class="row hand"><span data-h="F.arr"><b>07:20</b> O. Vask, arrived</span></p>
      <p class="row hand rubbed"><span data-h="F.tea"><b>07:40</b> Tea for O. Vask, court canteen</span></p>
      <p class="row hand">&nbsp;</p><p class="row hand">&nbsp;</p>
      <p class="sign"><small>Kept by the messenger, Takahashi</small></p>` },
  },

  notes: {
    dark:    { t: 'The bakery was dark', x: 'No power on Cooper Street until 07:30. No sun until 07:48. At 07:10 nothing there was bright as day.', from: 'B + C' },
    sold:    { t: 'Sold before it was poisoned', x: 'The receipt says 07:05. The statement has the baker stirring powder into dough at 07:10, and selling the bun after that.', from: 'B + E' },
    late:    { t: 'Fifty minutes', x: 'The poison acts in 10 to 15 minutes. The bun was sold at 07:05. Vask fell at 07:55.', from: 'D + E' },
    tea:     { t: 'Tea at 07:40', x: 'A cup of tea from the court canteen, 07:40. Collapse at 07:55. Fifteen minutes.', from: 'D + F' },
    rubbed:  { t: 'A line rubbed out', x: '"07:40, tea for O. Vask, court canteen." Someone took an eraser to it, and gave up halfway.', from: 'F' },
    margin:  { t: 'The physician\'s own hand', x: '"Bun tested. Clean. See cup." The ink and the slant match the signature. The typed line is not his.', from: 'D' },
    blind:   { t: 'Signed by feel', x: 'Syuri\'s signature starts on the line and ends well below it. She could not see where she was signing.', from: 'B' },
    genuine: { t: 'The notice is genuine', x: 'Blue stamp, winter notice. The power cut on Cooper Street happened as printed.', from: 'C' },
    crookB:  { t: 'A crooked letter', x: 'Syuri\'s statement: every "e" leans to the right. A bent key, not a careless typist.', from: 'B' },
    crookD:  { t: 'A crooked letter, again', x: 'The typed conclusion of the medical report: the "e" leans to the right.', from: 'D' },
    same:    { t: 'One typewriter', x: 'A seamstress\'s statement and a doctor\'s conclusion were typed on the same machine.', from: 'B + D' },
  },

  /* What one check finds: the name of a note, or something to say. */
  magnify: {
    'A.time': 'Ordinary type. Straight letters. Somebody in the registry has a clean ribbon.',
    'A.bun': '"Beside him." Not "in his hand". It proves nothing.',
    'A.motive': 'Half of Varn owes rent.',
    'B.light': 'crookB', 'B.powder': 'crookB', 'B.sold': 'crookB', 'B.sign': 'blind',
    'C.hours': 'Printed, not typed. The ink is the same all the way across.',
    'C.typo': '"Interuption", with one r. A tired clerk. Not a crime.',
    'C.sun': 'Printed with the rest of the notice.',
    'C.stamp': 'Blue ink, slightly smeared. The rulebook has something to say about colors.',
    'D.acts': 'Fountain pen. A man in a hurry, but quite sure of it.',
    'D.concl': 'crookD', 'D.margin': 'margin',
    'D.sign': 'Fountain pen. The same slant as the rest of the handwriting.',
    'E.item': 'Pencil. One bun.', 'E.time': 'Pencil, and a thumbprint in flour. Nobody has touched it since.',
    'F.arr': 'Ink. Takahashi dots every i twice.', 'F.tea': 'rubbed',
  },
  /* Two details held together. Order does not matter, "B.*" means any line of B. */
  compare: [
    ['B.light', 'C.hours', 'dark'], ['B.light', 'C.sun', 'dark'],
    ['B.powder', 'E.time', 'sold'], ['B.sold', 'E.time', 'sold'], ['B.light', 'E.time', 'sold'],
    ['D.acts', 'E.time', 'late'], ['A.time', 'E.time', 'late'],
    ['D.acts', 'F.tea', 'tea'], ['A.time', 'F.tea', 'tea'], ['D.margin', 'F.tea', 'tea'],
    ['B.*', 'D.concl', 'same'],
  ],
  rules: [
    { id: 'stamp', t: 'Winter utility notices carry a BLUE stamp. Summer notices carry a red one.',
      hit: { C: 'genuine' }, none: 'That rule is for utility notices.' },
    { id: 'doctor', t: 'Medical reports need a physician\'s signature.',
      hit: { D: 'Signed. The report is in order. The rule does not ask who typed it.' }, none: 'That rule is for medical reports.' },
    { id: 'witness', t: 'Witness statements must be signed on every page.',
      hit: { B: 'One page, one signature. In order. The rule does not ask whether she read it.' }, none: 'That rule is for witness statements.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['hinata', 'Good afternoon, everyone. The charge is murder by poison. The accused is Sayaka, the baker from Cooper Street. Three witnesses, one afternoon.', 'smile'],
    ['', 'The accused waves. She has an old burn on one cheek, from the oven. On top of it there is something fresh, and very red.'],
    ['sayaka', 'It\'s jam!', 'blood'],
    ['hinata', 'I say nothing at all, examiner. I only ask you to look.', 'laugh'],
    ['sayaka', 'I sold him a bun. I sell everybody a bun!', 'grin'],
    ['akihito', 'That was my opening statement. I had hoped to give it without the jam.', 'neutral'],
    ['hinata', 'Whenever you are ready, examiner. No hurry. Well. A little hurry.', 'laugh'],
  ],

  witnesses: [
  { id: 'syuri', plate: 'Witness one',
    goal: 'Could she really have seen that?',
    finale: { kind: 'word', q: 'No power, and no sun. What was the light in the bakery?', a: 'CANDLE', after: [['me', 'It wasn\'t a lamp, Syuri. It was something much smaller.']] },
    enter: [
      ['syuri', 'Syuri. Hems, buttons, curtains. I live across from the bakery.', 'neutral'],
      ['', 'One eye is covered. The other one is very green. She has brought a book, for courage, and holds it in both hands. It is upside down.'],
      ['hinata', 'Just tell the court what you told us, Syuri.', 'smile'],
    ],
    lines: [
      { id: 'time', t: 'I was {at my window} at ten past seven.', face: 'neutral',
        press: [['me', 'You are certain of the time?'], ['syuri', 'Ten past. The statement says ten past.', 'calm'],
          ['me', 'And what do you say?'], ['syuri', 'The same as the statement.', 'calm']],
        ask: { note: 'crookB', q: 'Who typed the statement', flag: 'limp', talk: [
          ['me', 'Every "e" in this leans over. Who typed it?'],
          ['syuri', 'It was typed when I got there. Downstairs, I think. I heard the machine through the wall.', 'calm'],
          ['syuri', 'It had a limp. You notice, when you work with machines. Tack, tack, tack... tock.', 'neutral'],
          ['hinata', 'Old buildings make all sorts of noises.', 'neutral']] } },
      { id: 'lamps', t: 'The bakery lamps were {blazing}.', face: 'warm',
        press: [['me', 'Blazing?'], ['syuri', 'Bright as day. That is the wording.', 'warm'],
          ['me', 'The wording.'], ['syuri', 'That is what it says, isn\'t it?', 'calm']] },
      { id: 'powder', t: 'The baker put {powder in the dough}.', face: 'neutral',
        press: [['me', 'Which hand did she use?'], ['syuri', 'It doesn\'t say.', 'calm'],
          ['', 'Doesn\'t. Not didn\'t see. Doesn\'t say.']],
        ask: { note: 'blind', q: 'What the page says', flag: 'unread', talk: [
          ['me', 'This is your statement, Syuri. Would you read the court the first line?'],
          ['syuri', '...It\'s a white page.', 'calm'],
          ['syuri', 'There is writing on it. I can tell that there is writing on it.', 'calm'],
          ['me', 'Let the record show that the witness was never read her own statement.'],
          ['', 'Somebody in the gallery writes that down. That will be worth something to her later.']] } },
      { id: 'bun', t: 'And then {sold the poor man a bun}.', face: 'neutral',
        press: [['syuri', 'He held the door for me. Every rent day. You don\'t expect manners from a rent inspector.', 'calm'],
          ['', 'The book has gone quite still. I should be careful with this one.']],
        again: [['me', 'You were fond of him, then.'], ['syuri', 'He is not even buried yet.', 'calm'],
          ['', 'The gallery makes a low sound. It is aimed at me.']], againCosts: true },
    ],
    wait: [
      { talk: [['', 'I say nothing. She opens the book, turns a page, and closes it again. None of that took long enough to be reading.'],
          ['syuri', 'I do close work, mostly. Anything past the end of my arm is weather.', 'calm']],
        add: { id: 'close', t: 'I do {close work}, mostly.', face: 'calm', press: [['me', 'How wide is Cooper Street?'],
          ['syuri', 'Wide enough for a tram. And the other tram.', 'calm']] } },
      { talk: [['', 'I say nothing. So does she. The gallery coughs, one row at a time.']] },
    ],
    objections: [
      { id: 'light', line: 'lamps', with: ['C', 'dark', 'genuine'], show: 'C',
        rebut: { talk: [['hinata', 'Notices are printed a week ahead, examiner. Half of those cuts never happen.', 'smile']],
          answers: [['Everybody on Cooper Street knows it happened.'], ['It carries the blue winter stamp. It was in force.', true], ['Then perhaps the lamps were on.']] },
        talk: [['me', 'Cooper Street had no power from six until half past seven. Sunrise was at 07:48.'],
          ['me', 'What were the lamps blazing with, Syuri?'],
          ['syuri', 'Lamps. It says lamps. I...', 'calm'],
          ['hinata', 'A neighbor may be mistaken about a lamp.', 'neutral']],
        becomes: { id: 'lamps', t: 'There was... {some light}.', face: 'calm',
          press: [['me', 'What sort of light?'], ['syuri', 'A small sort.', 'calm']] } },
      { id: 'sale', line: 'bun', with: ['E', 'sold'], show: 'E',
        rebut: { talk: [['hinata', 'Her own receipt! A baker can write any time she likes on a receipt.', 'laugh']],
          answers: [['Pick any time you like. Raw dough still isn\'t a bun.', true], ['Look at that honest face.'], ['It could be yesterday\'s bun.']] },
        talk: [['me', 'The receipt says 07:05. Your statement has the baker stirring in poison at 07:10, and selling the bun afterwards.'],
          ['me', 'Dough takes longer than minus five minutes.'],
          ['syuri', 'Then I... then it was the other way around?', 'calm']],
        becomes: { id: 'bun', t: 'She sold him {a bun}. I think she did.', face: 'calm',
          press: [['syuri', 'Everybody buys there. It is the only bread in the street.', 'calm']] } },
      { id: 'sale', line: 'powder', with: ['D', 'margin'], show: 'D',
        rebut: { talk: [['hinata', 'Clean by the time the doctor looked at it. These things fade.', 'smile']],
          answers: [['Perhaps it was sugar.'], ['Then somebody should test it again.'], ['He didn\'t write "faded". He wrote "see cup".', true]] },
        talk: [['me', 'The bun was tested. The doctor needed one word for it. Clean.'],
          ['syuri', 'Then what did I see her stir?', 'calm'],
          ['me', 'In a bakery? Flour, I expect.']],
        becomes: { id: 'powder', t: 'She was {stirring}. Bakers stir.', face: 'calm',
          press: [['syuri', 'I don\'t know what else to tell you about stirring.', 'calm']] } },
      { id: 'sale', line: 'powder', with: ['E', 'sold'], show: 'E',
        rebut: { talk: [['hinata', 'So the next batch was poisoned as well. That hardly helps.', 'smile']],
          answers: [['Mr. Vask didn\'t eat the next batch.', true], ['Then we should warn the customers.'], ['Perhaps she only stirred it once.']] },
        talk: [['me', 'At ten past seven the bun was already sold and halfway to the Housing Office.'],
          ['me', 'Whatever was in that bowl, Mr. Vask never met it.'],
          ['syuri', 'Then what did I see her stir?', 'calm'],
          ['me', 'In a bakery? Flour, I expect.']],
        becomes: { id: 'powder', t: 'She was {stirring}. Bakers stir.', face: 'calm',
          press: [['syuri', 'I don\'t know what else to tell you about stirring.', 'calm']] } },
    ],
    /* a fair thought about the wrong line: costs nothing */
    soft: [{ line: 'powder', with: ['C', 'dark', 'genuine'],
      talk: [['me', 'It was dark, Syuri. How did you see a powder?'], ['syuri', 'By the lamps. I said about the lamps.', 'calm'], ['', 'She did say about the lamps. That is the line to stop.']] }],
    needs: ['light', 'sale'], breaks: ['syuri', 'shock'],
    broken: [
      ['syuri', 'I saw a candle.', 'shock'],
      ['syuri', 'That is what I told them. One candle, at the back.', 'sad'],
      ['syuri', 'I signed what they gave me. I have the one eye, and it isn\'t a good one, and nobody read it to me.', 'sad'],
      ['me', 'Who gave it to you?'],
      ['syuri', 'A person with a form. It is always a person with a form.', 'sad'],
      ['syuri', 'They were kind about it. They put my hand where the line was. I think that they were feeling for it, too.', 'sad', 'limp'],
    ],
    leave: [['syuri', 'Can I go? I have a hem.', 'neutral'], ['hinata', 'You were wonderful, Syuri.', 'smile']],
  },
  { id: 'kei', plate: 'Witness two',
    goal: 'Was it really the bun?',
    finale: { kind: 'who', knows: 'syuri', q: 'Kei has signed a line that he didn\'t write. Who else has told me that today?', of: 'sayaka syuri takahashi akihito', a: 'syuri', no: 'No. Nobody has written anything for them.',
      after: [['me', 'Syuri signed what she was given, too. Somebody in this building is very helpful with other people\'s papers.']] },
    enter: [
      ['kei', 'Kei, city infirmary. I have eleven other people waiting, and they are more patient than you.', 'neutral'],
      ['', 'He has a fresh bandage, and he hasn\'t slept. His copy of the report is folded so that the edge of it cannot be seen.'],
    ],
    lines: [
      { id: 'cause', t: 'The cause was {poison}.', face: 'neutral',
        press: [['me', 'What sort?'], ['kei', 'The quick sort. You buy it for rats and you sign for it. Nobody signed for it.', 'neutral']],
        ask: { note: 'tea', q: 'Where the cup is now', flag: 'washed', talk: [
          ['me', 'He was brought a cup of tea at 07:40. Did you test it?'],
          ['kei', 'I asked for it. It had been washed.', 'worried'],
          ['me', 'Before you got there?'],
          ['kei', 'Before he was cold. It is a very clean canteen.', 'stern']] } },
      { id: 'acts', t: 'It acts {within fifteen minutes}.', face: 'neutral',
        press: [['me', 'Never slower?'], ['kei', 'Ten at the least. Fifteen at the most. I have timed it. On rats.', 'neutral'],
          ['me', 'Not fifty.'], ['kei', 'No. Not fifty.', 'neutral'], ['', 'That answer has been waiting for somebody to come along with the question.']] },
      { id: 'bun', t: 'It was {consistent with the bun}.', face: 'stern',
        press: [['me', 'Is that your conclusion?'], ['kei', 'It is the conclusion of the report.', 'stern'],
          ['me', 'Did you write it?'], ['kei', 'I signed it.', 'worried']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He unfolds his copy, looks at the margin, and folds it again. Smaller.'],
          ['kei', 'Was there something else you wanted to read to me?', 'worried']] },
      { talk: [['', 'I say nothing. He straightens his bandage, and then his report. Neither of them was crooked.']] },
    ],
    objections: [
      { id: 'bun', line: 'bun', with: ['D', 'margin'], show: 'D',
        rebut: { talk: [['hinata', 'A scribble. All doctors scribble. The conclusion is what is typed.', 'laugh']],
          answers: [['It is a very neat scribble.'], ['The scribble is in his hand. The conclusion isn\'t.', true], ['Then we should strike the whole report.']] },
        talk: [['me', 'There is a note in the margin. "Bun tested. Clean. See cup."'],
          ['kei', 'Margins are not part of the record.', 'worried'], ['me', 'It is in your hand, Kei.']] },
      { id: 'bun', line: 'bun', with: ['E', 'late', 'tea'], show: 'E',
        rebut: { talk: [['hinata', 'And if he saved it? If he ate it at his desk, at a quarter to eight?', 'smile']],
          answers: [['Nobody saves a bun that long.'], ['He would have had crumbs on him.'], ['Then he ate a clean bun. It was tested. Read the margin.', true]] },
        talk: [['me', 'Bun sold at 07:05. Mr. Vask on the floor at 07:55. You said fifteen minutes.'],
          ['kei', 'Then it was not the bun.', 'worried'],
          ['kei', 'Read the margin. Please. Somebody read the margin.', 'worried']] },
    ],
    /* true line, right idea, wrong place: costs nothing */
    soft: [{ line: 'bun', with: ['F', 'A', 'rubbed'],
      talk: [['kei', 'That is the office\'s paper. I can only answer for mine.', 'worried'], ['', 'He turns his own copy over on the rail. Face up.']] },
    { line: 'acts', with: ['E', 'A', 'F', 'late', 'tea'],
      talk: [['kei', 'That line is true, examiner. I would leave it standing.', 'neutral'], ['', 'He looks, for a moment, at the next one.']] }],
    needs: ['bun'], breaks: ['kei', 'hollow'],
    broken: [
      ['kei', 'I wrote "cup".', 'hollow'],
      ['kei', 'I know what I wrote. I do not know who typed the rest.', 'hollow'],
      ['me', 'The typed line has a crooked "e". So does Syuri\'s statement. Do you share a typewriter with a seamstress?', null, 'same'],
      ['me', 'The typed line has a crooked "e". Is that your typewriter?', null, 'crookD !same'],
      ['kei', 'I do not own a typewriter.', 'hollow', 'same'],
      ['kei', 'I do not own a typewriter.', 'hollow', 'crookD !same'],
      ['hinata', 'Let us keep to the poison, shall we.', 'neutral', 'same'],
      ['hinata', 'Let us keep to the poison, shall we.', 'neutral', 'crookD !same'],
    ],
    leave: [['kei', 'Then I will go back to the ones I can help.', 'neutral'], ['hinata', 'Admirably brief, Kei.', 'smile']],
  },
  { id: 'takahashi', plate: 'Witness three',
    goal: 'Did Mr. Vask have anything else that morning?',
    finale: { kind: 'last', q: 'He can\'t hold on to it for much longer.', lines: [['Nobody brought him anything!', 'worried'], ['I would have seen it!', 'neutral'], ['There wasn\'t any tea! What tea?', 'shock']], final: ['Your own log says', 'tea for Mr. Vask', 'at twenty to eight'] },
    enter: [
      ['takahashi', 'Takahashi. Messages, parcels, the front desk. I keep the log. I mean, I write in it.', 'worried'],
      ['', 'Takahashi bows to the gallery, sees who is sitting in it, and stops halfway.'],
      ['hinata', 'Nothing to be nervous about, Takahashi.', 'smile'],
    ],
    /* a decision before the first question */
    choice: { talk: [['', 'There is blood on Takahashi\'s cheek. It is Mr. Vask\'s. It has been there since five to eight this morning, and nobody has said a word about it.']],
      choose: [
        { t: 'Hand over your handkerchief', x: 'It isn\'t in the regulations.', flag: 'cloth', talk: [['takahashi', 'Thank you. I didn\'t like to ask.', 'worried'], ['hinata', 'That was evidence, strictly speaking.', 'smile'], ['akihito', 'That was a face, strictly speaking.', 'shy']] },
        { t: 'Begin with the log', x: 'There is a lot to do.', flag: 'nocloth', talk: [['', 'I look at my papers. When I look up, he is still looking at me. He has stopped expecting anything.']] }] },
    lines: [
      { id: 'came', t: 'Mr. Vask {came in with his bun}.', face: 'worried',
        press: [['me', 'Did he look ill?'], ['takahashi', 'He looked cold. He ate half of it on the stairs and said good morning. To me. By name.', 'worried']],
        ask: { note: 'rubbed', q: 'Whose eraser it was', flag: 'tidy', talk: [
          ['me', 'Somebody took an eraser to your log, Takahashi.'],
          ['takahashi', 'It wasn\'t mine! I don\'t own one. It came in an envelope. On my desk, like the post.', 'neutral'],
          ['me', 'With a note?'],
          ['takahashi', 'One word. It just said "tidy".', 'neutral'],
          ['', 'A very tidy file, somebody told me this morning, over coffee.']] } },
      { id: 'nobody', t: '{Nobody} brought him anything else.', face: 'worried',
        press: [['me', 'Nobody?'], ['takahashi', 'Nobody. No. I would have seen, I\'m the one who...', 'worried'],
          ['', 'He closes his mouth so fast that I hear it.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. His hands are holding something that isn\'t there. About as wide as a tray.'],
          ['takahashi', 'I would have seen it. Wouldn\'t I?', 'neutral']],
        add: { id: 'seen', t: 'I would have {seen it}.', face: 'neutral',
          press: [['me', 'Seen what?'], ['takahashi', 'Nothing! The nothing. That nobody brought.', 'neutral']] } },
      { talk: [['', 'I say nothing. He looks at the log in my file, and then at the door.']] },
    ],
    objections: [
      { id: 'tea', line: 'nobody', also: 'seen', with: ['F', 'rubbed', 'tea'], show: 'F',
        rebut: { talk: [['hinata', 'But that line was taken out. A correction. We all make them.', 'smile']],
          answers: [['You cross out a mistake. You rub out what you don\'t want read.', true], ['Then the whole log is worthless.'], ['Perhaps it was coffee.']] },
        talk: [['me', 'Your own log. 07:40. Tea for O. Vask, court canteen.'],
          ['takahashi', 'That line is... that one was supposed to be gone.', 'neutral']] },
      { id: 'tea', line: 'nobody', also: 'seen', with: ['D', 'margin'], show: 'D',
        rebut: { talk: [['hinata', '"See cup." It could be anybody\'s cup. The city is full of cups.', 'laugh']],
          answers: [['Then let us ask everybody.'], ['There are not that many cups.'], ['The log has one at 07:40, with his name on it.', true]] },
        talk: [['me', 'The doctor wrote two words you should hear. "See cup." Which cup, Takahashi?'],
          ['takahashi', 'I don\'t know which... there was only the one!', 'neutral']] },
    ],
    needs: ['tea'], breaks: ['takahashi', 'shock'],
    broken: [['takahashi', 'Tea. There was tea. Please don\'t write that down.', 'shock']],
    /* the last fork: ask, or let the silence do it */
    fork: {
      press: { t: 'Ask who poured it.', flag: 'shouted', talk: [['me', 'Who poured it?'], ['takahashi', 'I don\'t know. I don\'t know! I just carry things!', 'shock'],
        ['', 'Whatever he was about to say, I have pushed it back in.']] },
      wait: { t: 'Say nothing.', flag: 'upstairs', talk: [['', 'I say nothing. It takes nine seconds. I count them.'],
        ['takahashi', 'You were kind about my face.', 'worried', 'cloth'],
        ['takahashi', 'I only carried the tray. The cup was already poured.', 'shock'],
        ['takahashi', 'The canteen lady said it was a gift from upstairs.', 'shock'],
        ['', 'Everyone in the room looks at the ceiling. There is only one thing upstairs from the canteen.'],
        ['', 'We are sitting in it.']] },
    },
    leave: [['takahashi', 'Is that all? That\'s all? Oh, good.', 'worried'], ['hinata', 'Very helpful, Takahashi. Straight home, now.', 'smile']],
  }],


  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'noise', people: 'hinata syuri kei takahashi sayaka akihito', q: 'Where was the poison?',
    open: [['akihito', 'They have all been asked one at a time. I would like to hear them all at once.', 'book'], ['hinata', 'How noisy! By all means.', 'laugh']],
    lines: [
      { id: 'thebun', who: 'hinata', t: 'It was {in the bun}. It so often is.', face: 'smile', press: [['hinata', 'A baker, a bun, a body. One hardly has to ask!', 'laugh']] },
      { id: 'butter', who: 'sayaka', t: 'There is {nothing in it but butter}!', face: 'grin', press: [['sayaka', 'And flour. And a bit of me, on Mondays.', 'quiet'], ['', 'She shows us the burn. It doesn\'t help.']] },
      { id: 'across', who: 'syuri', t: 'I was {on the other side} of the street.', face: 'calm', press: [['syuri', 'It is further than it looks.', 'calm']] },
      { id: 'quarter', who: 'kei', t: 'It works within {a quarter of an hour}.', face: 'stern', press: [['kei', 'He fell at five to eight. One can count backwards.', 'stern']] },
      { id: 'carry', who: 'takahashi', t: 'I just {carry things}.', face: 'worried', press: [['takahashi', 'Up, mostly. It\'s mostly up.', 'worried']] },
      { id: 'early', who: 'akihito', t: 'He bought it {at five past seven}, and was perfectly well.', face: 'book', press: [['akihito', 'He said thank you for it. It is on the receipt.', 'book']] },
    ],
    object: [{ id: 'dbun', line: 'thebun', with: ['D', 'margin'], show: 'D',
      talk: [['me', 'The bun was tested, and it is clean. It says so in the margin, in very small letters.'], ['hinata', 'Margins!', 'laugh'], ['kei', 'It is my margin.', 'stern']],
      becomes: { id: 'thebun', who: 'hinata', t: 'Then it was {somewhere else}.', face: 'neutral', press: [['hinata', 'I leave the where to you.', 'neutral']] } }],
    agree: [{ id: 'dtea', line: 'quarter', with: ['F', 'tea', 'rubbed'], show: 'F', free: true,
      talk: [['me', 'A quarter of an hour before he fell, somebody brought him a cup of tea. It is in the log, if one holds it up to the light.'], ['takahashi', 'I didn\'t write that. I mean, I did.', 'shock']] }],
    end: [['akihito', 'So it wasn\'t the bun. We can all eat bread again.', 'neutral'], ['sayaka', 'I told you!', 'grin'], ['hinata', 'And now we have a cup, and nobody who was holding it. What a thing to want to prove.', 'neutral']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '07:05', scene: 'bakery', who: 'sayaka', face: 'smile', t: 'Mr. Vask buys a bun. There is nothing the matter with it.' },
      { at: '07:10', scene: 'atelier', who: 'syuri', face: 'calm', gap: true, t: 'Syuri looks across the street. It is dark. She sees one candle.' },
      { at: '07:20', scene: 'stairs', t: 'Mr. Vask comes to work. He eats half of the bun on the stairs.' },
      { at: '07:40', scene: 'hatch', who: 'takahashi', face: 'worried', gap: true, t: 'Takahashi brings him a cup of tea. It has been poured already.' },
      { at: '07:55', scene: 'secondcup', t: 'Mr. Vask falls down at his desk.' },
      { at: 'After that', scene: 'ward', who: 'kei', face: 'stern', gap: true, t: 'Kei tests the bun, and it is clean. He writes "see cup".' },
    ],
    wrong: [
      { scene: 'bakery', who: 'sayaka', face: 'knife', t: 'Sayaka stirs white powder into her dough.' },
      { scene: 'ward', who: 'kei', face: 'neutral', t: 'Kei finds the poison in the bun.' },
      { scene: 'atelier', who: 'syuri', face: 'neutral', t: 'Syuri sees everything by the light of the lamps.' },
    ],
    end: [['', 'That is how it could have been. There is one thing missing from it, and that is somebody who poured the tea.'], ['', 'I can only stamp what is in the file.']],
  },

  closing: {
    none: [['hinata', 'Splendid work. Truly. I could not have asked for a better examination.', 'laugh']],
    some: [['hinata', 'A lively afternoon! A few loose threads, but every coat has those.', 'smile']],
    all:  [['hinata', 'You have been thorough.', 'weary'],
      ['hinata', 'There is a city out there that has to sleep tonight. It does not ask to know why. It asks for the file to be closed.', 'weary']],
    always: [['akihito', 'You\'ll have the stamp in your hand in a minute. Read the file first.', 'neutral'], ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Baker confesses in spirit', lead: `Sayaka, a baker of Cooper Street, was today found guilty of the murder of Mr. Oren Vask, a servant of the Housing Office. The accused denied everything so cheerfully that the Court was able to infer the rest.`,
      more: 'The file was opened at nine and closed before dark. "A closed file is a kindness," said the Prosecutor, who brought pastries.',
      side: [['Coal', 'Two sacks per household until further notice.'], ['To let', 'Shop with oven, Cooper Street. Apply to the Court.']] },
    notguilty: { head: 'Court shows mercy', lead: `Sayaka, a baker, was released today by the generosity of the Court of Closure. Examiner {misname} signed the file. Questions about the death of Mr. Oren Vask may be sent in writing.`,
      more: 'The Court wishes it to be known that mercy is not a finding of fact.',
      side: [['Coal', 'Two sacks per household until further notice.'], ['Situations vacant', 'Seamstress wanted. Permit essential.']] },
    pending: { head: 'Fog expected', lead: `Fog is expected in the harbor until Thursday, and then more fog. Residents are asked not to walk toward the bell.`,
      more: 'The tram on Cooper Street will run as usual. The other tram will not.',
      side: [['Coal', 'Two sacks per household until further notice.'], ['Lost', 'One glove, left. Sentimental value.']] },
  },

  /* Steps can have a `when`, like lines. Places are drawn in js/scenery.js. */
  evening: {
    guilty: [
      { paper: 'guilty' },
      { scene: 'office', talk: [['', 'There is an envelope on the desk. Fifteen coins, and a slip that says BONUS.'], ['', 'It does not say what for.'],
        ['', 'There is a second envelope under it. One word on the front, typed: "tidy". Inside is an eraser. It has hardly been used.', null, 'tidy']] },
      { scene: 'boarded', talk: [['', 'Cooper Street. I take the long way home and it turns out to be this one.'], ['', 'The boards are new. The flour on the step is not.']] },
      { days: 4, label: 'Four days later' },
      { scene: 'secondcup', talk: [['', 'Second floor, Office of Land and Deeds. He was found at his desk this morning.'], ['', 'There is a cup of tea beside him. It is still full enough to be warm.'],
        ['', 'Nobody has washed it yet. I stand next to it until the doctor comes.', null, 'washed']] },
      { scene: 'office', talk: [['hinata', 'Good morning! Did you hear? Dreadful. We already have somebody for it.', 'laugh'], ['hinata', 'Coffee?', 'smile']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { scene: 'doorstep', talk: [['', 'Something is lying against my door. Wrapped in paper, and still warm.'], ['', 'There is no note. There is a thumbprint, in flour.'], ['sayaka', 'You looked at me, and then you looked at the papers. People mostly stop after the first one.', 'smile'], ['sayaka', 'It really was jam.', 'quiet']] },
      { when: '!unread', letter: ['Office of Permits', 'Syuri, seamstress. Work permit withdrawn as of today.', 'Reason: gave an unreliable statement.', 'No reply is necessary.'] },
      { when: '!unread', talk: [['', 'A copy, for my records. Somebody wanted me to have it.']] },
      { when: 'unread', letter: ['Office of Permits', 'Syuri, seamstress. Work permit: under review.', 'The record shows that the statement was read to the Court, but not to the witness.', 'She may sew until a form has been found for this.'] },
      { when: 'unread', talk: [['', 'A copy, for my records. There is no such form. I looked. She will be sewing for years.']] },
      { scene: 'office', talk: [['hinata', 'The good beans today. Don\'t tell the clerks.', 'smile'], ['hinata', 'Tell me, {name}. How did you sleep?', 'neutral'],
        ['', 'When the door has closed there is an envelope next to the cup. One word on the front, typed: "tidy". Inside is an eraser.', null, 'tidy']] },
    ],
    pending: [
      { paper: 'pending' },
      { talk: [['', 'I read it twice, front and back. There is nothing about a baker. There is nothing about a court.']] },
      { days: 2, label: 'Two days later' },
      { scene: 'stacks', talk: [['me', 'Sayaka. Pending. It should be under S.'], ['mizuki', 'There was an S this morning.', 'neutral'], ['me', 'Files don\'t just get lost.'],
        ['mizuki', 'Files do not get lost. They get put away.', 'uneasy'],
        ['me', 'Somebody sent the messenger an eraser.', null, 'tidy'], ['mizuki', 'I have never liked them. They only make the paper thinner.', 'neutral', 'tidy']] },
      { scene: 'key', talk: [['', 'When I look up, nobody is there. There is a key on my desk, and an inky thumbprint next to it.']] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is closed.',
  after: [['', 'Every "e" stands up straight.'], ['', 'So the machine is somewhere else in the building.'],
    ['', 'Downstairs, behind a wall, if a seamstress can be trusted with a sound.', null, 'limp']],
});
