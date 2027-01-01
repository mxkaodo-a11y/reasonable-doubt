/* CASE FOUR: THE SECOND CUP. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED
     Eight years ago the Judge sealed an order to the canteen: when an examiner sends for the old registry cards, they get tea with
     sugar from the blue tin. The Judge is dead, so nobody can ever take it back. It works by itself. Two examiners have been ticked
     off on it by the canteen, and a third one has ticked their own name. After the twins the player sent for the other cards.
     6 February, 09:00  Nozomi, Deputy Registrar, comes to look at the player. She remembers the morning when the cards were copied.
                13:30  She is early. She sits down on the bench, with a box of forty cards. Syuri is on the other bench, about her permit.
                13:40  Takahashi brings two teas: a plain one for the visitor, one with sugar for the examiner. She drinks hers.
                13:50  Hinata has seen the tray go up. He stops the player on the stairs with a form. He has only thought of one cup.
                14:00  The examiner is late. Takahashi comes for the tray. "The examiner won't mind," she says, and stirs the other tea.
                14:12  She falls. Takahashi catches her. When Kei gets up from the floor again, the box is gone.
     Syuri told them about two cups. They typed a different statement, with a sentence out of the first one, and read it to her
     eleven times, until she knew it by heart.

   New here:  `backwards`  the same testimony from the end. What was only learned comes apart there. `turn` is said the first time
              `enough`     any one of these ends it, as well as all of `needs`
              a line or a silence can carry a `flag` */
const LETTER4 = { when: 'guilty1', letter: ['Office of Corrections', 'Re: Sayaka. Baker, Cooper Street.', 'It has been noted that the method was the same, and that the prisoner was in her cell at the time.', 'This does not affect the verdict, which is closed.'] };
const BAKER4 = { when: 'guilty1', scene: 'cells', talk: [
  ['', 'I have read it standing up. Then I went down there.'],
  ['sayaka', 'Oh, it\'s you! Is it four yet? I always start the dough at four.', 'smile'],
  ['', 'I have something to say. I have even written it down. I can\'t find the place where it begins.'],
  ['sayaka', 'They told me that there has been another one. So it wasn\'t me!', 'grin'],
  ['sayaka', 'I knew that. But it\'s nice to hear it from somebody.', 'quiet'],
  ['', 'There is a form for closing a verdict. I spend an hour looking for the form that opens one. There is a drawer for it. The drawer is empty, and very clean.']] };
const ORDER4 = { sheet: 'G', talk: [['', 'The card from the hatch is evidence until midnight. Then it goes back up. An order stands.'], ['', 'Three ticks, and a line with my initials.']],
  choose: [
    { t: 'Burn it', x: 'It says nothing about matches.', flag: 'burned', talk: [['', 'It burns quite blue. In the morning there is a new one next to the hatch. The ink is still wet, and every "e" leans to the right.']] },
    { t: 'Tick your own name', x: 'As far as the card knows, you have had your tea.', flag: 'ticked', fill: ' \u2713', talk: [['', 'One small tick. As far as this building is concerned I am dead now, and nobody needs to bring me anything.'], ['', 'It is surprisingly restful.']] },
    { t: 'Leave it alone', x: 'It is evidence.', flag: 'leftcard', talk: [['', 'I put it back into the file. At midnight somebody comes for it, and says good evening.']] }] };
const NIGHT4 = [['me', 'Good night.', null, '!named'], ['chiyo', 'Good night, examiner.', 'calm', '!named'], ['me', 'Good night, Chiyo.', null, 'named'], ['', 'She looks up. I don\'t think that anybody in this building has ever said the second half of that.', null, 'named'], ['chiyo', 'Good night.', 'smile', 'named']];

/* where all the asking ends, whichever way one goes */
const TOLD4 = { id: 'told', who: 'akihito', t: 'They all did as they were told. So {somebody told them}.', face: 'grave', press: [['akihito', 'It goes up. It always goes up. I have never got to the top of it.', 'grave']] };

CASES.push({
  title: 'The Second Cup', accused: 'Takahashi', day: 'fourth', date: 38, dock: 'courier',
  before: ['notguilty1', 'upstairs', 'unread', 'cloth', 'margin', 'notguilty2', 'warm', 'notguilty3', 'mended', 'young', 'trust'],
  begins: 'as if you had let everybody go',

  morning: {
    calendar: { from: 30, days: 7, label: 'A week later' },
    /* the day before, one place after the other */
    prologue: { kind: 'yesterday', steps: [
      { scene: 'bench', talk: [
        ['', 'The bench outside my office. People who sit on it look at the floor, as a rule. This one is looking at my door, as if it were a nice door.'],
        ['nozomi', 'You are the one who has asked for the cards.', 'smile'],
        ['', 'I had sent a slip to the registry, after the Lunds. The other cards from that morning. I only wanted to look at the handwriting.'],
        ['nozomi', 'Nozomi, Deputy Registrar. Nine years, and nobody has ever asked me for anything interesting.', 'smile'],
        ['nozomi', 'There are forty of them. They fit into one box. I can bring it up at two.', 'smile'],
        ['me', 'You needn\'t have come up here just to tell me that.'],
        ['nozomi', 'No. I wanted to see whether it was really you.', 'smile'],
        ['', 'She says it kindly. I wait for the rest of it.'],
        ['nozomi', 'You don\'t remember. That\'s all right. We shared a desk once, for a morning.', 'smile'],
        ['', 'I have a good memory. I look for her in it, and there is nobody there. It is like putting your foot on a stair that somebody has taken away.'],
        ['nozomi', 'I would rather tell you with the door closed. Two o\'clock?', 'smile']],
        choose: [
          { t: 'Promise to be on time', x: 'It is only up the stairs.', flag: 'promised', talk: [['me', 'Two o\'clock. I will be on time.'], ['nozomi', 'I\'m always early. Don\'t worry about me. I like a good bench.', 'smile']] },
          { t: 'Offer her some tea', x: 'It is cold in this corridor.', flag: 'offered', talk: [['me', 'I will have somebody bring you some tea.'], ['nozomi', 'Oh, lovely. Plain, please. I have never seen the point of sugar.', 'smile']] }] },
      { scene: 'stairs', talk: [
        ['', 'At ten to two I was on my way up.'],
        ['hinata', 'There you are! A signature, if you would. It won\'t take a moment.', 'smile'],
        ['', 'It was a request for more chairs. It took him some time to find the right line, and it took him some time to find a pen.'],
        ['hinata', 'And here. And here. And once more, here. You have such a patient signature, {name}.', 'smile'],
        ['', 'I signed for those chairs eleven times. He was humming. I remember it, because he was a little out of tune.'],
        ['hinata', 'There! Now you are late, and it is all my fault. Do tell them that I said so.', 'laugh']] },
      { scene: 'benchafter', talk: [
        ['takahashi', 'Somebody\'s coming. I\'ve sent for somebody. It\'s going to be all right.', 'worried'],
        ['', 'He is kneeling on the floor in front of the bench. He isn\'t talking to me.'],
        ['', 'There is a tray, with two cups on it. Both of them are empty.']] },
      { days: { from: 37, days: 1, label: 'The next morning' } }] },
    before: [
      ['', 'Somebody has put the bench straight. There is a clean square on the floor where it used to stand.'],
      ['', 'I had told her that I would be on time.', null, 'promised'],
      ['', 'I had them bring her some tea. I was being kind.', null, 'offered'],
      ['', 'There were two loaves on my step. She must have heard.', null, 'notguilty1'],
      ['', 'Two Lunds waved at me from the tram this morning. Then they argued about who had waved first.', null, 'notguilty3'],
      ['', 'There is a very bright lamp on the lower stairs now. I take the other ones.', null, 'guilty3'],
      ['', 'The cell for Lund is still empty, and still signed for.', null, 'pending3'],
    ],
    after: [
      ['hinata', 'You are not to blame for the bench. I wanted to say that first.', 'neutral'],
      ['hinata', 'Poison, in a cup of tea. We have had one of those before.', 'weary'],
      ['me', 'A baker was convicted of that one.', null, 'guilty1'],
      ['hinata', 'And she still is! So there must have been two of them.', 'laugh', 'guilty1'],
      ['me', 'Then it was never the baker.', null, '!guilty1'],
      ['hinata', 'But nobody says that it was! You see? We agree.', 'laugh', '!guilty1'],
      ['hinata', 'This time we have the one who carried the tray. He was still holding her when they found him.', 'smile'],
      ['me', 'Takahashi.'],
      ['akihito', 'He was holding her because she was falling. I had thought that this was the usual way round.', 'book'],
      ['akihito', 'He has asked me who is going to finish his round.', 'neutral'],
      ['', 'I know the round. A hundred and forty steps, nine doors. The third one opens if you say please.', null, 'seen_takahashi_1'],
      ['hinata', '{Checks} checks, {name}. And your coffee. I do like to bring it myself.', 'smile'],
    ],
  },

  late: 'G',
  delivery: [
    ['mizuki', 'This was on the wall, next to the hatch. It came off in my hand. It must have been the steam.', 'smile'],
    ['', 'She puts the card down, and turns it until I can read it.', null, '!exposed'],
    ['', 'Her right hand is still bandaged. The left one puts the card down, and turns it until I can read it.', null, 'exposed'],
    ['me', 'Did you type this?'],
    ['mizuki', 'One types what one is given. It is an old one. I was a good deal younger, and so was the key.', 'uneasy'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'Nozomi, the Deputy Registrar, had an appointment with me. I was late. While she waited outside my office she drank a cup of tea, and there was poison in it.',
    who: [['takahashi', 'Accused. He carried the tray.'], ['nozomi', 'The dead woman. She wanted to tell me something.'], ['syuri', 'She was sitting on a bench close by.'], ['chiyo', 'She made the tea.'], ['kei', 'The doctor. He came when it was too late.']],
    ask: 'Who wanted her dead?' },

  docs: {
    A: { name: 'Charge sheet', w: 264, x: .01, y: .02, t: [.02, .01], r: -1.3, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed">Takahashi, messenger</dd><dt>Deceased</dt><dd class="typed">Nozomi, Deputy Registrar</dd></dl>
      <p class="typed"><span data-h="A.time">Died after 14:12, outside the examiner's office.</span>
      <span data-h="A.tea">Poison, in a cup of tea.</span></p>
      <p class="typed"><span data-h="A.tray">The tray was carried by the accused.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Statement, Syuri', w: 268, x: .285, y: .03, t: [.05, .25], r: 1.1, cls: 'statement', photo: 'syuri', html: `
      <h4 class="typed crook">Statement of Syuri, seamstress</h4>
      <p class="typed crook"><span data-h="B.where">At twenty to two I was on the other bench.</span></p>
      <p class="typed crook"><span data-h="B.cup">I saw Takahashi bring the cup.</span></p>
      <p class="typed crook"><span data-h="B.powder">I saw him stir white powder from a brown jar into it.</span></p>
      <p class="typed crook"><span data-h="B.fell">She drank, and she fell at once.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand low">Syuri</i><small>Read back to the witness</small></p>` },
    C: { name: 'Messenger\'s log', w: 286, x: .56, y: .01, t: [.43, .02], r: -.8, cls: 'log repairs', html: `
      <h3>Messages and parcels</h3><p>6 February. Takahashi</p>
      <p class="row hand"><span data-h="C.box"><b>13:30</b> Visitor, early. With a box</span></p>
      <p class="row hand"><span data-h="C.tea"><b>13:40</b> Two (2) teas up</span></p>
      <p class="row hand"><span data-h="C.tray"><b>14:00</b> For the tray. Not finished</span></p>
      <p class="row hand"><span data-h="C.help"><b>14:12</b> Help</span></p>` },
    D: { name: 'Medical report', w: 240, x: .06, y: .46, t: [.03, .56], r: 1.5, cls: 'medical slip', html: `
      <h3>City infirmary</h3><p><small>Nozomi, 6 February</small></p>
      <p class="hand"><span data-h="D.acts">The <u>same</u> poison as in <u>January</u>. 10 to 15 minutes. K.</span></p>
      <p class="hand"><span data-h="D.two">Two cups. Both empty. K.</span></p>
      <p class="hand"><span data-h="D.sugar">Poison only in the one with sugar. K.</span></p>
      <p class="sign"><i class="hand" data-h="D.sign">Kei</i></p>` },
    E: { name: 'Canteen slip', w: 178, x: .83, y: .05, t: [.62, .32], r: -2.1, cls: 'receipt weather', html: `
      <h4>Canteen</h4><p>Examiner's bench, 13:35</p>
      <p class="hand"><span data-h="E.plain">1 tea, plain<br>(visitor)</span></p>
      <p class="hand"><span data-h="E.sugar">1 tea, sugar<br>(examiner)</span></p>` },
    F: { name: 'Registry slip', w: 272, x: .335, y: .45, t: [.08, .60], r: -.9, cls: 'medical card takenout', photo: 'nozomi', html: `
      <h3>Registry of Varn</h3><p>Taken out</p>
      <p class="hand"><span data-h="F.what">40 old cards, one box</span></p>
      <p class="hand"><span data-h="F.for">for the examiner, at two</span></p>
      <p class="sign"><i class="hand" data-h="F.sign">Nozomi</i></p>
      <p class="hand"><small>Returned</small><span class="blank" data-h="F.back">&nbsp;</span></p>` },
    G: { name: 'Card from the hatch', w: 272, x: .635, y: .44, t: [.38, .54], r: 1.2, cls: 'statement hatchcard', html: `
      <h4 class="typed crook">Standing order to the canteen</h4>
      <p class="typed crook"><span data-h="G.order">When an examiner sends for the old registry cards: tea, with sugar from the blue tin.</span></p>
      <p class="typed crook"><span data-h="G.seal">From upstairs. Eight years ago, in March.</span></p><b class="wax" data-h="G.seal"></b>
      <p class="hand ticks"><span data-h="G.ticks">E. L. \u2713 &nbsp;M. O. \u2713 &nbsp;J. H. <em>\u2713</em><br>{initials}<i class="gap"></i></span></p>` },
  },

  notes: {
    crookS:    { t: 'The crooked letter', x: 'Syuri\'s statement: every "e" leans to the right. She has signed it. She didn\'t write this one, either.', from: 'B' },
    again:     { t: 'The same sentence', x: '"White powder from a brown jar." I have read that before. In January it was in Syuri\'s other statement, and there was a baker in it.', from: 'B' },
    cups:      { t: 'Two cups', x: 'Two teas went up, and two cups were empty. Syuri\'s statement only has one.', from: 'B + E' },
    atonce:    { t: 'Nobody falls at once', x: 'The poison takes ten to fifteen minutes. The statement has her drinking and falling in one sentence.', from: 'B + D' },
    attwo:     { t: 'She drank at two', x: 'The teas came at 13:40. If the first one had been poisoned, she would have fallen before two. She fell at 14:12. She drank something else, at two o\'clock.', from: 'C + D' },
    yours:     { t: 'The one with sugar', x: 'The poison was only in the cup with sugar. The plain one was for the visitor. The one with sugar was mine.', from: 'D + E' },
    backwards: { t: 'From the end', x: 'A witness may be asked to begin at the end. What was seen can be told from either side. What was learned only goes forward.', from: 'B' },
    cards:     { t: 'I sent for the cards', x: 'She was bringing me the old registry cards, because I had asked for them. The card from the hatch says what happens then.', from: 'F + G' },
    crookG:    { t: 'An old crooked letter', x: 'The card is eight years old, and the "e" leaned to the right even then. Somebody bent that key a long time ago, and has been very patient.', from: 'G' },
    ticks:     { t: 'Three ticks', x: 'E. L., M. O., J. H. They are struck out in the register that I signed on my first day. The third tick is in a different ink. The fourth line is mine.', from: 'G' },
    stands:    { t: 'An order stands', x: 'An order stands until the person who gave it takes it back. The seal on this one is the Judge\'s.', from: 'G' },
    boxgone:   { t: 'The box', x: 'Forty cards, in one box. It left the registry, and it was next to her on the bench. It never came back, and nobody has written down where it went.', from: 'C + F' },
  },

  magnify: {
    'A.time': 'Straight letters. Twelve minutes past two. I came up the stairs at twenty past.',
    'A.tea': '"A cup." The registry has only counted one.',
    'A.tray': 'It is the only thing on this sheet that nobody disputes. He least of all.',
    'B.where': 'crookS', 'B.cup': 'crookS', 'B.powder': 'again', 'B.fell': 'crookS',
    'B.sign': 'Her own hand, running downhill again. This time somebody has added, in small straight letters, that it was read back to her.',
    'C.box': 'Two dots on every i. He always writes down what people are carrying. It is the first thing that he looks at.',
    'C.tea': 'He has written it as a word, and then as a number, to be certain.',
    'C.tray': 'He came for the tray at two, and she hadn\'t finished. He will have stood there for a moment, not wanting to hurry her.',
    'C.help': 'The pen has gone through the paper.',
    'D.acts': 'He has underlined "same", and then he has underlined "January".',
    'D.two': 'He has counted them. Nobody had asked him to.',
    'D.sugar': 'Ink, and very large. He doesn\'t write in margins any more.',
    'D.sign': 'His initial is at the end of every line. There is no room left on this page for anybody else.',
    'E.plain': 'Pencil, in a round and tidy hand. The visitor comes first.',
    'E.sugar': 'Pencil. There is a grain of sugar stuck to the paper. I don\'t touch it.',
    'F.what': 'Forty. It is only a number. I read it twice.',
    'F.for': '"At two." She has underlined it, as one does with something nice.',
    'F.sign': 'A light, quick hand. I look for it in my memory again, and there is still nobody there.',
    'F.back': 'boxgone',
    'G.order': 'crookG',
    'G.seal': 'The Judge\'s seal. The wax has gone brown. It was pressed down with a steady hand, a very long time ago.',
    'G.ticks': 'ticks',
  },
  compare: [
    ['B.cup', 'E.plain', 'cups'], ['B.cup', 'E.sugar', 'cups'], ['B.cup', 'C.tea', 'cups'], ['B.cup', 'D.two', 'cups'], ['A.tea', 'D.two', 'cups'], ['A.tea', 'C.tea', 'cups'], ['A.tea', 'E.sugar', 'cups'], ['A.tea', 'E.plain', 'cups'],
    ['B.fell', 'D.acts', 'atonce'],
    ['C.tea', 'D.acts', 'attwo'], ['A.time', 'D.acts', 'attwo'], ['C.help', 'D.acts', 'attwo'], ['C.tray', 'D.acts', 'attwo'],
    ['D.sugar', 'E.sugar', 'yours'], ['D.sugar', 'E.plain', 'yours'],
    ['F.for', 'G.order', 'cards'], ['F.what', 'G.order', 'cards'], ['E.sugar', 'G.order', 'cards'],
    ['C.box', 'F.what', 'boxgone'], ['C.box', 'F.back', 'boxgone'],
    ['B.powder', 'G.order', 'The statement has a brown jar. The card has a blue tin. Whoever wrote the statement has never been inside the canteen.'],
    ['B.*', 'G.order', 'Two papers, eight years apart, off the same machine. It has been busy.'],
    ['D.sugar', 'G.order', 'The blue tin. So it isn\'t in the tea at all. It is in the sugar.'],
  ],
  rules: [
    { id: 'end', t: 'A witness may be asked to begin at the end.',
      hit: { B: 'backwards' }, none: 'That rule is for witnesses. The page sticks to the next one. I don\'t think that it has been opened for years.' },
    { id: 'order', t: 'An order stands until the person who gave it takes it back.',
      hit: { G: 'stands' }, none: 'That rule is about orders.' },
    { id: 'bench', t: 'Visitors wait on the bench, and are offered tea.',
      hit: { C: 'In order. She waited, and she was offered tea. It must have been a kind rule once.', E: 'In order. One for the visitor, and one for whoever she had come to see.' }, none: 'That rule is about visitors.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['', 'Two seconds. I have stopped pretending that I don\'t count.'],
    ['hinata', 'Good afternoon! Murder by tea, again. We live in a city without imagination.', 'laugh'],
    ['courier', 'I only carried the tray.', 'worried'],
    ['courier', 'Good afternoon, examiner. Is it... are we allowed to say good afternoon?', 'smile', 'takahashi+'],
    ['akihito', 'There is a line for the motive on the charge sheet. This time it isn\'t even there. Somebody has left out the line.', 'book'],
    ['hinata', 'He is shy. We thought it kinder not to ask.', 'smile'],
    ['courier', 'Who has the two o\'clock post?', 'neutral'],
    ['', 'Nobody has the two o\'clock post.'],
  ],

  witnesses: [
  { id: 'syuri', plate: 'Witness one',
    goal: 'What did she see, and what has she only learned?',
    finale: { kind: 'last', title: 'By heart', q: 'She says it as it was read to her.', lines: [['I saw Takahashi bring the cup.', 'neutral'], ['He stirred white powder into it.', 'calm'], ['She drank, and she fell at once.', 'sad']], final: ['That is what', 'they read to you', 'Now tell me what you saw'] },
    enter: [
      ['syuri', 'Syuri. Hems, buttons, curtains.', 'neutral'],
      ['syuri', 'You were quite hard on me, the last time.', 'sad', 'syuri-'],
      ['syuri', 'I signed it by myself. You can read all of the letters.', 'warm', 'syuri_name'],
      ['hinata', 'We were so pleased with you in January that we have asked you back.', 'smile'],
      ['', 'She has her book with her again. It is the right way up. Somebody has helped her with that.'],
    ],
    lesson: { t: 'From the end', x: ['This witness has learned her statement by heart. Pressing her will only bring it out again.', 'But what is learned only goes forward. Choose <b>From the end</b> to hear it backwards. Things come loose there.', 'You can go back and forth as often as you like.'] },
    turn: [['me', 'Thank you. Would you tell it again, please? From the end.'], ['hinata', 'From the end?', 'neutral'], ['me', 'It is in the rulebook. The page was stuck.'], ['syuri', 'I haven\'t practiced that way.', 'calm']],
    lines: [
      { id: 'where', t: 'At twenty to two I was {on the other bench}.', face: 'neutral',
        press: [['me', 'What had you come for?'],
          ['syuri', 'My permit. They have found a form for it.', 'warm', 'notguilty1 unread'], ['syuri', 'They said that I could have my permit back.', 'calm', 'notguilty1 !unread'], ['syuri', 'They said that I had been such a good witness.', 'warm', '!notguilty1'],
          ['', 'And then she says it again. "At twenty to two I was on the other bench." It comes out in a different voice, and I don\'t think that it is hers.']] },
      { id: 'cup', t: 'I saw Takahashi bring {the cup}.', face: 'neutral',
        press: [['me', 'In which hand?'], ['syuri', 'I saw Takahashi bring the cup.', 'neutral'], ['', 'The same words, and the same breath in the same place.']],
        ask: { note: 'crookS', q: 'Who read it to her', flag: 'readout', talk: [
          ['me', 'Did somebody read this to you?'], ['syuri', 'Oh, yes. You told them that they had to.', 'warm', 'unread'], ['syuri', 'Oh, yes. They were very patient.', 'warm', '!unread'],
          ['syuri', 'Eleven times. Until I could do it without them.', 'warm'],
          ['syuri', 'It wasn\'t like when you read to me. There wasn\'t a single boiler in it.', 'sad', 'syuri_poem'],
          ['syuri', 'It wasn\'t like my sister\'s letter. I didn\'t want to hear any of it again.', 'sad', 'syuri_letter !syuri_poem'],
          ['', 'In January I had it written down that nobody had read her own statement to her. I was quite proud of that.', null, 'unread'], ['', 'It is a very thorough building.']] } },
      { id: 'powder', t: 'He stirred {white powder} into it.', face: 'calm',
        press: [['me', 'Where did he have it from?'], ['syuri', 'From a brown jar.', 'calm'], ['me', 'A brown jar. In the corridor.'], ['syuri', 'It doesn\'t say where.', 'calm']],
        ask: { note: 'again', q: 'Where she has said that before', flag: 'twice', talk: [
          ['me', 'You have said this sentence before, Syuri. In January. There was a baker in it.'], ['syuri', 'Was there?', 'calm'], ['syuri', 'It did feel easy. I thought that I was getting better at it.', 'sad']] } },
      { id: 'fell', t: 'She drank, and {she fell at once}.', face: 'neutral',
        press: [['me', 'At once?'], ['syuri', 'She drank, and she fell at once.', 'neutral'], ['', 'She isn\'t looking at me. She has her head on one side, like somebody who is listening for the next line.']] },
    ],
    backwards: [
      { id: 'bfell', t: 'She fell. Before that, she drank {the other one}.', face: 'calm',
        press: [['me', 'The other what?'], ['syuri', 'The other... It doesn\'t say "other". Did I say "other"?', 'calm']] },
      { id: 'bpowder', t: 'Before that, {somebody stirred it}.', face: 'calm',
        press: [['me', 'Who did?'], ['syuri', 'She did. No. It says that he did.', 'sad'], ['', 'That is the first time she has told me what it says, instead of what she saw.']] },
      { id: 'bcup', t: 'Before that, he brought {two cups}.', face: 'calm',
        press: [['me', 'How many?'], ['syuri', 'The cup. It is "the cup". You are making me count.', 'sad']] },
      { id: 'bwhere', t: 'And before that, {they read it to me}.', face: 'sad',
        press: [['me', 'Before you sat down on the bench?'], ['syuri', 'Before I... It goes round and round. It starts with them reading it.', 'sad']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. She smiles at me, and waits. She thinks that it is my line.']] },
      { flag: 'curtain', talk: [['', 'I say nothing. She looks past me, at the bench, and at the curtain behind it where the Judge sits.'], ['syuri', 'I did that one, you know.', 'warm'],
        ['syuri', 'They wanted it sewn shut. At the bottom, too. I said, but how does anybody get out? They said that I should do the bottom twice.', 'calm'],
        ['', 'The Prosecutor has dropped his pen. It takes him some time to pick it up.']] },
      { talk: [['', 'I say nothing. She hums a little. She has stopped listening for the next line.']] },
    ],
    objections: [
      { id: 'learned', line: 'bwhere', with: ['B', 'crookS', 'again', 'backwards'], show: 'B',
        rebut: { talk: [['hinata', 'All witnesses prepare! I prepare. It is a courtesy to the court.', 'laugh']],
          answers: [['Nobody has ever prepared me.'], ['If she had seen it, she could begin anywhere.', true], ['Then we should all have had a copy.']] },
        talk: [['me', 'You have told it all the way back to where it starts, Syuri. It doesn\'t start on a bench.'], ['syuri', 'No.', 'sad'], ['syuri', 'It starts in a little room, with a person with a form.', 'sad']] },
      { id: 'apart', line: 'fell', with: ['D', 'atonce'], show: 'D',
        rebut: { talk: [['hinata', '"At once" is a manner of speaking.', 'smile']],
          answers: [['It may have been a very small cup.'], ['The doctor says ten minutes at the least. He has signed that line.', true], ['She was thirsty.']] },
        talk: [['me', 'She drank, and then she sat there for ten minutes or more. Were you looking somewhere else?'], ['syuri', 'She drank, and she fell at once.', 'calm'], ['syuri', 'If I leave out "at once", I don\'t know how it goes on.', 'sad']],
        becomes: { id: 'fell', t: 'She drank, and {she fell}.', face: 'calm', press: [['syuri', 'It sounds so bare like that.', 'calm']] } },
      { id: 'apart', line: 'bfell', with: ['B', 'C', 'D', 'E', 'cups', 'yours', 'attwo'], show: 'B',
        rebut: { talk: [['hinata', 'The other, the first, the last. The poor woman is upset!', 'smile']],
          answers: [['Everybody here is upset.'], ['There is no "other" in her statement. That one is her own.', true], ['Then we should ask the cup.']] },
        talk: [['me', 'The other one. So there were two, and she drank them one after the other.'], ['syuri', 'I am not supposed to know that one.', 'sad']],
        becomes: { id: 'bfell', t: 'She fell. Before that, she drank {mine}.', face: 'sad', press: [['syuri', 'Yours, I mean. Not mine. The one that was yours.', 'sad'], ['', 'It is a slip of the tongue. I write it down very slowly.']] } },
      { id: 'twocups', line: 'cup', with: ['C', 'D', 'E', 'cups'], show: 'E',
        rebut: { talk: [['hinata', 'Two were ordered. It doesn\'t follow that two were carried.', 'smile']],
          answers: [['Nobody orders two teas for fun.'], ['He looks strong enough.'], ['The doctor found two on the tray, and both of them were empty.', true]] },
        talk: [['me', 'Not the cup. The cups. There were two of them on that tray.'], ['syuri', 'I saw Takahashi bring the cup.', 'neutral'], ['', 'It comes out just the same. But this time she has blushed.']],
        becomes: { id: 'cup', t: 'I saw Takahashi bring {the cups}.', face: 'sad', press: [['syuri', 'It has an extra letter now. I am sorry. I am trying to put it in.', 'sad']] } },
      { id: 'twocups', line: 'bcup', with: ['A', 'B', 'crookS', 'cups'], show: 'B',
        rebut: { talk: [['hinata', 'One cup, two cups. It is hardly the point.', 'neutral']],
          answers: [['It is a small point.'], ['She may be seeing double.'], ['It is exactly the point. Only one of them was poisoned.', true]] },
        talk: [['me', 'Your statement has one cup in it. You have just remembered two.'], ['syuri', 'I remember it both ways. Is that allowed?', 'sad']],
        becomes: { id: 'bcup', t: 'Before that, he brought {two}.', face: 'sad', press: [['syuri', 'One for her, and one for you. He put yours down so carefully.', 'sad']] } },
    ],
    soft: [
      { line: 'powder', with: ['G', 'crookG', 'again'], talk: [['me', 'A brown jar. Are you sure that it wasn\'t a blue tin?'], ['syuri', 'It says a jar.', 'calm'], ['', 'It said a jar in January, too. It isn\'t her mistake. There is no point in taking it out on her.']] },
      { line: 'bpowder', with: ['D', 'E', 'G', 'yours', 'cards'], talk: [['me', 'What was she stirring?'], ['syuri', 'Sugar. You can smell it from the other bench. One doesn\'t get it often.', 'sad'], ['', 'I write that down. It isn\'t the place where her statement comes apart, but nobody has typed that one for her.']] },
    ],
    needs: ['apart', 'twocups'], enough: ['learned'], breaks: ['syuri', 'shock'],
    broken: [
      ['syuri', 'There were two.', 'shock'],
      ['syuri', 'There was hers, and there was the one that smelled of sugar. I told them that. They said that it would only confuse people.', 'sad'],
      ['me', 'What else did you tell them?'],
      ['syuri', 'That he ran. Toward her, I mean. People don\'t run toward a thing that they have done.', 'quiet'],
      ['courier', 'I was only coming for the tray.', 'worried'],
      ['syuri', 'May I say my own now? It isn\'t very long.', 'warm'],
      ['syuri', 'I wanted to tell you before. They said that I mustn\'t talk to you. Because of the tram.', 'sad', 'syuri*'],
      ['akihito', 'I believe that is what the room is for.', 'warm'],
    ],
    leave: [['syuri', 'Can I go? I have a coat to look at.', 'neutral'], ['hinata', 'Word perfect, Syuri.', 'smile']],
  },
  { id: 'chiyo', plate: 'Witness two', quiet: true,
    goal: 'Whom was the cup with sugar for?',
    finale: { kind: 'word', q: 'It wasn\'t in the pot, and it wasn\'t in the tea. What was the poison in?', a: 'SUGAR' },
    enter: [
      ['chiyo', 'I have left the kettle on. Will it take long?', 'calm'],
      ['', 'She has taken off her apron and folded it over her arm. I have had my soup from her every day since January. I have never seen her below the chin.'],
      ['hinata', 'She isn\'t here as a witness, strictly speaking. She is here because of the tea.', 'smile'],
    ],
    lines: [
      { id: 'who', t: 'I am {the canteen lady}.', face: 'smile', flag: 'named',
        press: [['me', 'And your name?'], ['chiyo', 'Oh!', 'calm'], ['', 'She has to think about it. It isn\'t that she has forgotten. It is that nobody has asked for it from this side of the hatch.'], ['chiyo', 'Chiyo.', 'smile'], ['', 'The clerk looks up. The clerk has had to cross something out.']],
        again: [['me', 'Chiyo.'], ['chiyo', 'Yes?', 'smile'], ['me', 'Nothing. I was only making sure.']] },
      { id: 'same', t: 'Two teas, {the same as ever}.', face: 'smile',
        press: [['me', 'Out of the same pot?'], ['chiyo', 'One pot, two cups. If there had been something wrong with the tea, there would have been something wrong with both.', 'calm'], ['', 'And she had drunk the first one, and was still sitting there at two.']] },
      { id: 'tray', t: 'I gave the tray to {the polite one}.', face: 'smile',
        press: [['me', 'Takahashi.'], ['chiyo', 'He says thank you. Nobody says thank you to a hatch.', 'smile'], ['courier', 'It\'s good tea.', 'smile']] },
      { id: 'touched', t: 'Nobody else {touched the cups}.', face: 'calm',
        press: [['me', 'Nobody at all?'], ['chiyo', 'I put them on the tray myself. One plain, and one as ordered.', 'calm']],
        adds: { id: 'ordered', t: 'One was {as ordered}.', face: 'calm', press: [['me', 'Ordered by whom?'], ['chiyo', 'It\'s on a card next to the hatch. It was there before I was. I dust it on Fridays.', 'calm']],
          ask: [
            { note: 'ticks', q: 'About the ticks', flag: 'counted', talk: [
              ['me', 'There are ticks on that card. Whose are they?'], ['chiyo', 'Mine. You tick it when the cup comes back empty. It\'s so that nobody gets it twice.', 'smile'], ['', 'It is a very considerate system.'],
              ['me', 'All three of them?'], ['chiyo', 'Two. I don\'t remember doing the third.', 'calm']] },
            { note: 'stands', q: 'Who could take the card down', flag: 'seal', talk: [
              ['me', 'There is a seal on that card.'], ['chiyo', 'That\'s the Judge\'s. I asked once whether I could move it, because of the steam. They said that only the Judge could do that.', 'calm'],
              ['me', 'And did anybody ask the Judge?'], ['chiyo', 'No. You should have seen their faces.', 'smile'], ['', 'I look at the Prosecutor\'s. It isn\'t doing anything at all.']] }] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. Somewhere below us a kettle has started to whistle. She is the only one in the room who hears it.'], ['chiyo', 'It will boil dry.', 'calm']] },
      { talk: [['', 'I say nothing. She straightens the glass of water on the rail, so that the handle would point to me, if it had one.']] },
    ],
    objections: [
      { id: 'mine', line: 'same', also: 'ordered', with: ['D', 'E', 'yours'], show: 'E',
        rebut: { talk: [['hinata', 'One of them took sugar. Half of Varn would, if there were any.', 'laugh']],
          answers: [['Sugar is very bad for people.'], ['The poison was only in the one with sugar. The slip says whose that was.', true], ['Takahashi doesn\'t take sugar.']] },
        talk: [['me', 'They were not the same. One was plain, for the visitor. The other one had sugar in it, for the examiner.'], ['me', 'The poison was in the sugar.'],
          ['', 'I hear myself say it. It takes a moment longer until I listen.'], ['chiyo', 'But that one was yours.', 'shock'], ['', 'Nobody in the gallery coughs.']] },
      { id: 'mine', line: 'touched', also: 'ordered', with: ['G', 'cards', 'ticks', 'crookG', 'stands'], show: 'G', free: true,
        talk: [['me', '"When an examiner sends for the old registry cards: tea, with sugar from the blue tin."'], ['', 'I wait for the Prosecutor to object. He doesn\'t.'],
          ['me', 'I sent for the cards. The second cup wasn\'t for her.'], ['chiyo', 'No. That one was yours.', 'shock'], ['', 'Nobody in the gallery coughs.']] },
    ],
    soft: [
      { line: 'tray', with: ['A', 'C', 'cups'], talk: [['chiyo', 'Yes, that\'s what I said. He carried it. I\'m the one who made it.', 'calm'], ['', 'It is true, and she is proud of it. I should be careful where I put that.']] },
      { line: 'who', with: ['G', 'E', 'ticks', 'cards', 'stands'], talk: [['chiyo', 'That\'s from my wall!', 'calm'], ['', 'She is pleased to see it. It isn\'t who she is that is wrong. It is what she was told to do.']] },
    ],
    needs: ['mine'], breaks: ['chiyo', 'shock'],
    broken: [
      ['chiyo', 'It\'s a blue tin. It says "examiner" on it.', 'shock'],
      ['chiyo', 'I thought that you all just liked it sweet.', 'shock'],
      ['', 'She had an appointment with me at two o\'clock, and I was late. There was a cup of tea getting cold. Nobody likes to see that.'],
      ['chiyo', 'There was a slip for Mr. Vask, too. In January. "A gift from upstairs." I thought, how nice. Somebody is thinking of him.', 'sad'],
      ['chiyo', 'And then the one for Land and Deeds.', 'sad', 'guilty1'],
      ['chiyo', 'I always used the good cup.', 'sad'],
      ['hinata', 'I bring you yours myself, {name}. Every morning. Did you never wonder why?', 'neutral'],
      ['', 'I have never seen him look at anybody like that. As if I were standing too near the edge of a table.'],
    ],
    fork: {
      press: { t: 'Ask him about the stairs.', flag: 'keptlate', talk: [['me', 'Yesterday, at ten to two. You stopped me on the stairs. You had a form.'], ['hinata', 'It needed a signature.', 'neutral'], ['me', 'It needed eleven.'],
        ['hinata', 'I had seen the tray go up.', 'weary'], ['', 'It isn\'t said to the court. The clerk has put down the pen.'],
        ['', 'He had seen the tray go up, and he had thought of a form. He had thought of me. He hadn\'t thought of anybody else.'], ['hinata', 'I had only counted one cup.', 'weary'], ['hinata', 'I did ask whether you would just go home, if I said so. You wouldn\'t say yes. So I brought a form.', 'weary', 'hinata* seen_hinata_4']] },
      wait: { t: 'Say nothing.', flag: 'coffee', talk: [['', 'I say nothing. He looks at the speaker above the bench, and then, very quickly, somewhere else.'], ['hinata', 'I can\'t take it down. You mustn\'t think that I haven\'t tried.', 'weary'], ['hinata', 'You counted the cups on my shelf once. I have wanted to tell you ever since.', 'weary', 'hinata_cups'],
        ['hinata', 'An order stands until the one who gave it takes it back. That is what makes it an order.', 'neutral'], ['', 'So somebody could take it back. And in eight years, nobody has.']] },
    },
    leave: [['chiyo', 'I\'m going to go and throw away the tin.', 'sad'], ['hinata', 'The tin belongs to the court.', 'neutral']],
  },
  { id: 'kei', plate: 'Witness three', quiet: true,
    goal: 'Her tea was plain. What did she stir?',
    finale: { kind: 'who', q: 'Somebody was supposed to drink that second cup at two o\'clock. Who?', of: 'nozomi takahashi me chiyo', a: 'me', no: 'No. Nobody had ordered it for them.', after: [['', 'I point at my own name. One doesn\'t often get the chance.']] },
    call: [
      ['akihito', 'I\'d like to call the doctor.', 'neutral'],
      ['hinata', 'We have his report.', 'smile'],
      ['akihito', 'Yes. He wrote it himself this time. I\'d like to hear what that sounds like.', 'book'],
    ],
    enter: [
      ['kei', 'Kei, city infirmary. I have eleven other people waiting.', 'neutral'],
      ['kei', 'I slept last night. You needn\'t look so surprised.', 'flustered', 'kei_slept'],
      ['kei', 'I would ask you to hold the lamp, but I see that they have candles.', 'worried', 'kei_lamp !kei_slept'],
      ['', 'It was eleven in January, too. I hope that they aren\'t the same ones.'],
    ],
    lesson: { t: 'Both true', x: ['A reminder. Two things can disagree without anybody lying.', 'Grab a line. Choose <b>Both true</b>. Pick the paper that seems to disagree with it, and then the reason why both are right.'] },
    lines: [
      { id: 'poison', t: 'It is {the same poison} as in January.', face: 'neutral',
        press: [['me', 'You are certain?'], ['kei', 'I have had an unfortunate amount of practice.', 'neutral'],
          ['kei', 'There is a baker in a cell for that one. She was in it yesterday afternoon. I went and asked.', 'stern', 'guilty1'], ['', 'Somebody in the gallery starts to say something, and is told not to.', null, 'guilty1']] },
      { id: 'hers', t: 'Hers {had nothing in it}.', face: 'neutral',
        press: [['me', 'Nothing at all?'], ['kei', 'Tea. I would have given it to a child.', 'neutral']] },
      { id: 'stirred', t: 'She {stirred it}, and then she drank.', face: 'stern',
        press: [['me', 'How can you know that?'], ['kei', 'There was one spoon on the tray, and it was wet. I look at spoons now.', 'stern']] },
      { id: 'awake', t: 'She was {still awake} when I came.', face: 'worried',
        press: [['me', 'Did she say anything?'], ['kei', 'She asked whether you had come yet.', 'worried'], ['', 'I ask him to repeat the time, and I write it down. It is something to do with my hands.']],
        ask: { note: 'boxgone', q: 'What she had with her', flag: 'hummed', talk: [
          ['me', 'She was bringing me a box.'], ['kei', 'It was under the bench when I knelt down. When I got up, it wasn\'t.', 'neutral'], ['me', 'Who else was there?'],
          ['kei', 'Takahashi. Two guards. And somebody behind me, who was humming. A little out of tune.', 'stern'], ['', 'The Prosecutor has stopped humming.']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. He straightens his report. Then he turns it round on the rail, so that I can read it from where I am.'], ['kei', 'It is all in there. For once.', 'neutral']] },
      { talk: [['', 'I say nothing. He has closed his eyes. I think that he is asleep, and I let him have it.']] },
    ],
    both: [
      { id: 'stir', line: 'stirred', also: 'hers', papers: ['E', 'cups'], reasons: ['C', 'D', 'attwo'], whole: ['yours'], show: ['E', 'C'],
        rebut: { talk: [['hinata', 'Hers was plain. He has told us so himself. There was nothing in it to stir!', 'smile']],
          answers: [['Some people like to stir.'], ['Hers had been empty for a quarter of an hour. She was stirring mine.', true], ['Then the spoon is mistaken.']] },
        talk: [['me', 'Her own tea was plain, and she had finished it long before two. There was nothing in it to stir.'], ['me', 'At two o\'clock I still hadn\'t come. It was the other cup that she stirred.'],
          ['kei', 'I wrote down what was in them. I didn\'t write down whose they were.', 'worried'], ['kei', 'Nobody ever wants to know that.', 'worried']] },
    ],
    objections: [],
    soft: [
      { line: 'hers', with: ['D', 'E', 'A', 'cups', 'yours'], talk: [['kei', 'That line is true, examiner. So is the next one. You will have to do something else with them.', 'neutral']] },
      { line: 'stirred', with: ['E', 'cups', 'yours', 'attwo', 'C'], talk: [['kei', 'I am not lying, and neither is that. I have had a long time to think about it.', 'neutral'], ['', 'It isn\'t an objection. It is two things that are both true.']] },
    ],
    needs: ['stir'], breaks: ['kei', 'hollow'],
    broken: [
      ['kei', 'In January I wrote "see cup" in a margin. In very small letters.', 'hollow'],
      ['me', 'I read it.', null, 'margin'], ['me', 'I didn\'t see it.', null, '!margin'],
      ['me', 'I have the whole of January in my desk, Kei. In a small notebook. It is all in there.', null, 'kei_notebook'],
      ['kei', 'If I had written it across the whole page, she would have read it, too. She read everything. It was her profession.', 'hollow'],
      ['courier', 'I came for the tray at two. I said that I could wait.', 'worried'],
      ['courier', 'She said, "The examiner won\'t mind." And she took the spoon.', 'worried'],
      ['', 'I wouldn\'t have minded.'],
      ['', 'The speaker above the bench is humming, very quietly, as it does all day. The seal on that order is the Judge\'s. The Judge is sitting ten feet away from me, behind a curtain.'],
    ],
    fork: {
      press: { t: 'Ask the Judge to take the order back.', flag: 'askedjudge', talk: [['me', 'There is an order next to the canteen hatch, with the seal of this court on it. I ask the Judge to take it back.'], ['', 'Nobody breathes. The humming gets a little louder.'],
        ['judge', TAPES.wrong], ['', '"Again."'], ['', 'I have never asked before.'], ['hinata', 'There! You have your answer. Shall we go on?', 'neutral'], ['', 'He has said it very quickly. He isn\'t looking at the speaker. He is looking at me, to see what I have heard.']] },
      wait: { t: 'Say nothing.', flag: 'watched', talk: [['', 'I say nothing. I look at the curtain behind the bench. There is a draft from the door, and it moves everything in this room a little: the papers, the candles, the end of Takahashi\'s ribbon.'], ['', 'It doesn\'t move the curtain.'],
        ['', 'It has been sewn shut. At the bottom, twice.', null, 'curtain'], ['hinata', 'Is something the matter, {name}?', 'neutral'], ['me', 'No. I was only counting.']] },
    },
    leave: [['kei', 'Then I will go back to the eleven.', 'neutral'], ['hinata', 'So thorough, Kei. Somebody will have to teach you to write smaller.', 'smile']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'chain', people: 'hinata syuri chiyo kei courier akihito', q: 'Who wanted her dead?',
    open: [['akihito', 'I would like everybody to say what it is that they do. Only that.', 'book'], ['hinata', 'How restful. Do let us.', 'smile']],
    lines: [
      { id: 'hated', who: 'hinata', t: 'Somebody {wanted Nozomi dead}!', face: 'smile', press: [['hinata', 'One doesn\'t poison a person by accident. It would be so careless.', 'laugh']] },
      { id: 'bring', who: 'courier', t: 'I only {carry the tray}.', face: 'worried', press: [['me', 'Who told you to?'], ['courier', 'Nobody tells me. It\'s on the hatch, and there\'s a slip on it. Chiyo puts it there.', 'worried']],
        adds: { id: 'fill', who: 'chiyo', t: 'I only {fill the order}.', face: 'calm', press: [['me', 'Who gives you the order?'], ['chiyo', 'The card does. One plain and one sweet. I warm the cups first.', 'calm'], ['me', 'And who wrote the card?'], ['chiyo', 'It was there when I came. I thought that somebody had thought about it.', 'sad']], adds: TOLD4 } },
      { id: 'say', who: 'syuri', t: 'I only {say what it says}.', face: 'calm', press: [['me', 'Who wrote what it says?'], ['syuri', 'It comes on a form. The doctor has always signed it already.', 'sad']],
        adds: { id: 'write', who: 'kei', t: 'I only {write it down}.', face: 'stern', press: [['me', 'Who tells you what to write?'], ['kei', 'The form does. The cause of death is filled in when I get it.', 'hollow'], ['me', 'By whom?'], ['kei', 'In ink.', 'stern']], adds: TOLD4 } },
    ],
    object: [{ id: 'dmeant', line: 'hated', with: ['E', 'D', 'yours', 'cards'], show: 'E',
      talk: [['me', 'Nobody did. Hers was the plain one, and there was nothing in it. The other cup was for the examiner.'], ['', 'I have said it quite calmly. I look at my hand, to see whether it knows.'], ['hinata', 'I do wish that you would sit down, {name}.', 'weary']],
      becomes: { id: 'hated', who: 'hinata', t: 'Then nobody {wanted her dead}.', face: 'weary', press: [['hinata', 'No. Everybody liked her. It is in all of the statements.', 'weary']] } }],
    agree: [{ id: 'dorder', line: 'told', with: ['G', 'stands', 'ticks', 'crookG', 'cards'], show: 'G', free: true,
      talk: [['me', 'It is on a card, next to the hatch. It is eight years old, and it has a seal on it, and it tells everybody what to do.'], ['chiyo', 'It\'s a very clear card.', 'sad'], ['courier', 'So nobody here did anything.', 'worried'], ['akihito', 'No. That is how it was done.', 'grave']] }],
    end: [['hinata', 'A card can\'t stand in the dock.', 'neutral'], ['akihito', 'Whoever sealed it can.', 'book'], ['', 'Everybody looks at the speaker. It hums.']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '13:30', scene: 'bench', who: 'nozomi', face: 'smile', t: 'Nozomi is early. She has forty old cards with her, in a box.' },
      { at: '13:40', scene: 'bench', who: 'takahashi', face: 'neutral', gap: true, t: 'Takahashi brings two teas. One is plain, and one has sugar in it.' },
      { at: '13:50', scene: 'stairs', who: 'hinata', face: 'smile', gap: true, t: 'Hinata stops me on the stairs. He has a form.' },
      { at: '14:00', scene: 'bench', who: 'nozomi', face: 'smile', gap: true, t: 'I am late. She stirs the other cup, so that it isn\'t wasted.' },
      { at: '14:12', scene: 'benchafter', who: 'takahashi', face: 'shock', t: 'She falls, and Takahashi catches her.' },
      { at: 'After that', scene: 'benchafter', t: 'Nobody has seen the box with the cards again.' },
    ],
    wrong: [
      { scene: 'bench', who: 'takahashi', face: 'worried', t: 'Takahashi stirs white powder from a brown jar into the cup.' },
      { scene: 'bench', who: 'syuri', face: 'calm', t: 'Syuri is thirsty, and changes the cups round.' },
      { scene: 'bench', who: 'nozomi', face: 'smile', t: 'Nozomi drinks her own tea, and falls at once.' },
    ],
    end: [['', 'There isn\'t anybody in it who wanted her to die. I go through it again, to be certain.'], ['', 'There is only somebody missing. I was supposed to be in the fourth picture.']],
  },

  closing: {
    none: [['hinata', 'One cup, one tray, one messenger. You make it look so easy, {name}!', 'laugh']],
    some: [['hinata', 'So there were two cups on a tray. Trays do that.', 'smile']],
    all:  [['hinata', 'You will want to know who did it. Nobody did it. It is on a card.', 'weary'], ['hinata', 'I would give a great deal for somebody to have done it, {name}. I could do something about a somebody.', 'weary']],
    always: [
      ['courier', 'I carried the last one, too. In January. I said, "Here you are."', 'worried'],
      ['courier', 'I\'ve still got your message. They let me keep it. I said that it was evidence.', 'smile', 'takahashi_note'],
      ['courier', 'It\'s all right, whatever it is. I know what it\'s like now, to arrive somewhere.', 'smile', 'seen_takahashi_4'],
      ['akihito', 'He has carried everything that this building has ever handed to him. It is the only thing he is guilty of.', 'neutral'],
      ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Tray found in guilty hands', lead: `Takahashi, a messenger, was today found guilty of the death of Miss Nozomi, Deputy Registrar. The Court was touched by how politely he took it.`,
      more: 'Messages will be delivered as soon as somebody has been found to deliver them.',
      side: [['Canteen', 'Open as usual.'], ['Coal', 'A quarter of a sack per household. Residents may share.']] },
    notguilty: { head: 'Tea to blame', lead: `The Court finds that Miss Nozomi, Deputy Registrar, was killed by a cup of tea, and that the tea acted alone. A messenger was released. Examiner {misname} signed the file.`,
      more: 'Residents are advised to take it without sugar.',
      side: [['Canteen', 'The blue tin has been replaced by a blue tin.'], ['Coal', 'A quarter of a sack per household. Residents may share.']] },
    pending: { head: 'Bench removed', lead: `The bench on the second floor of the Court of Closure has been removed for repairs. Visitors are asked not to wait.`,
      more: 'Visitors who are already waiting are asked to stop.',
      side: [['Registry', 'The Deputy Registrar is not in today.'], ['Coal', 'A quarter of a sack per household. Residents may share.']] },
  },

  evening: {
    guilty: [
      { paper: 'guilty' },
      LETTER4, BAKER4,
      { scene: 'cells', talk: [['takahashi', 'They asked whether I wanted to say anything. I said thank you. It just came out.', 'smile'], ['takahashi', 'Who does the post, if I\'m in here?', 'worried'],
        ['akihito', 'My brother worried about his library books.', 'grave'], ['', 'The Defender says it to the bars. I don\'t think that I was supposed to hear it.']] },
      { scene: 'hatch', talk: [['chiyo', 'He always said thank you. Did they write that down?', 'sad'], ['', 'The good cup is on the rack, upside down. She takes it off, and washes it, and puts it back.'], ...NIGHT4] },
      ORDER4,
      { scene: 'office', talk: [['', 'There is an envelope on the desk. Fifteen coins. I put it into the drawer, with the others.'], ['hinata', 'Coffee! I made it myself. I washed the cup myself. I do want you to know that.', 'smile'], ['', 'He watches me until I have finished it. He looks like a man who is counting to fifteen minutes.']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      LETTER4, BAKER4,
      { scene: 'tram', talk: [['takahashi', 'They let me out by the front door. I have only ever used the other one.', 'smile'],
        ['akihito', 'Hold still. That bow is a disgrace.', 'neutral'], ['akihito', 'My brother used to tie one like that. Every morning, and very badly.', 'warm'], ['', 'It takes the Defender four attempts. Takahashi stands quite still for all of them.'],
        ['akihito', 'Who tied this?', 'shock', 'takahashi_ribbon'], ['', 'I look out of the window.', null, 'takahashi_ribbon'],
        ['takahashi', 'Thank you. For asking me things. People mostly just hand me something.', 'smile']] },
      { scene: 'hatch', talk: [['chiyo', 'They have sent me a new tin. It is blue.', 'sad'], ['chiyo', 'I have put it on the top shelf. I can\'t reach the top shelf.', 'smile'], ['', 'I have read a good many regulations. There is nothing in any of them about being short.'], ...NIGHT4] },
      ORDER4,
      { scene: 'office', talk: [['hinata', 'I hear that you have sent for the cards again.', 'neutral'], ['me', 'There is a box missing.', null, 'boxgone'], ['hinata', 'Boxes do that.', 'smile', 'boxgone'],
        ['hinata', 'Please go on letting me bring the coffee.', 'weary'], ['', 'It is the first time that he has ever said please.']] },
    ],
    pending: [
      { paper: 'pending' },
      LETTER4, BAKER4, ORDER4,
      { days: 2, label: 'Two days later' },
      { scene: 'stacks', talk: [['me', 'Takahashi. Pending. He isn\'t under T.'], ['mizuki', 'He isn\'t under anything. He is on the stairs. One can hear him. Two steps at a time, and then he remembers.', 'smile']] },
      { scene: 'office', talk: [['takahashi', 'Good morning! I\'m pending.', 'smile'], ['takahashi', 'They said that I can carry things until somebody decides. I\'m just not to carry anything to drink.', 'worried'], ['', 'He puts the post on my desk, and then he stands there for a moment, in case I say something.'],
        ['hinata', 'I shall have to get used to the stairs. Coffee?', 'smile']] },
      { scene: 'hatch', talk: [['chiyo', 'Nobody has said whether I\'m allowed to go on.', 'sad'], ['chiyo', 'So I go on.', 'calm'], ...NIGHT4] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is closed.',
  /* this day ends with the coat */
  ending: 'lining',
  after: [
    ['', 'It is late. I thought that everybody had gone home.'],
    ['syuri', 'It\'s one of mine.', 'calm'],
    ['', 'Syuri is standing next to the hook, with the sleeve of the coat between two fingers. That is how she reads.'],
    ['syuri', 'I took it in, in December. He had got so thin. It wouldn\'t be too large for you, if you ate something.', 'warm'],
    ['syuri', 'And he wanted a pocket in the lining. One that nobody would find. I thought that it was for money.', 'calm'],
    ['', 'I look into the other pocket first, the one that I know. The tram ticket is for the eighth of January. Nobody has ever punched it.'],
    ['', 'Then she shows me where to cut.'],
    ['syuri', 'There is a piece of paper. There is writing on it. I can tell that there is writing on it.', 'shock'],
    ['*', 'lining'],
    ['', 'It has been hanging there since January. It has been behind me the whole time.'],
  ],
});
