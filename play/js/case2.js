/* CASE TWO: THE LIGHTHOUSE KEEPER. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED (nobody in this case is lying)
     16:00  Orr looks at the mat. No notices. 16:30 he lights the lamp and goes up. He may not come down before sunrise.
     17:10  Takahashi pushes the power notice under the door.
     03:50  Fog. The lamp is burning, but at the Comb you can see forty paces, and the Point is a mile away.
     03:55  Orr switches on the fog bell, which hangs on the Comb. It runs on electricity.
     04:00  The harbor line is switched off. It used to be exempt. The bell stops after five minutes.
     04:20  Captain Saal takes a bell that has stopped for a bell that is behind him, turns for the harbor, and hits the Comb.
   The court needed the harbor's power that night: somebody was typing on the lower level.

   "Both true":  line     which testimony line it is about
                 papers   what seems to disagree with that line (one letter: a paper, a name: a note)
                 reasons  why both are right all the same
                 whole    notes that carry the whole thought, and go with anything from either list
                 rebut    what the Prosecutor answers when no note was used */
CASES.push({
  title: 'The Lighthouse Keeper', accused: 'Orr, Matthis', day: 'second', date: 22, dock: 'keeper', both: true,
  /* nobody here is lying. The face somebody makes when they are taken for a liar */
  honest: { saal: 'uneasy', orr: 'uneasy', takahashi: 'worried' },
  /* for a player who starts here: as if the baker had gone home */
  before: ['notguilty1', 'upstairs'],
  begins: 'as if you had let the baker go',

  morning: {
    calendar: { from: 14, days: 8, label: 'Eight days later' },
    prologue: { kind: 'sea', words: 'The harbor, a little before four in the morning.' },
    before: [
      ['', 'The fog has come up from the harbor and into the building. It stands in the corridor as if it had an appointment.'],
      ['', 'There was a loaf on my step again. She never knocks.', null, 'notguilty1'],
      ['', 'I don\'t walk home along Cooper Street any more. It adds eleven minutes.', null, 'guilty1'],
      ['', 'The key is in my pocket. I have tried it on every door on this floor. There are other floors.', null, 'pending1'],
      ['', 'The eraser is still in the drawer. I have started locking the drawer.', null, 'tidy !pending1'],
    ],
    after: [
      ['hinata', 'Coffee! Did you hear it last night? No, of course not. That is rather the trouble.', 'smile'],
      ['hinata', 'I have used my own cup. The one that you made me mine in.', 'shy', 'hinata_cup'],
      ['hinata', 'A coal ship, on the rocks outside the harbor. Two dead. Four hundred tons of coal at the bottom of the sea, in January.', 'neutral'],
      ['hinata', 'The captain says there was no light. The keeper says he lit it. One of them is lying, so it should be a short day.', 'smile'],
      ['me', 'And if neither of them is?'],
      ['hinata', 'Then you would be the first examiner to find a case with nobody in it!', 'laugh'],
      ['akihito', 'It would be easier if one of them were lying.', 'neutral'],
      ['akihito', 'Everybody in this building would like it to be easier. I\'d be careful with that.', 'book'],
      ['akihito', 'And eat something first. It needn\'t be soup.', 'warm', 'akihito_soup'],
      ['', 'He has an umbrella over his arm. He has hung it so that the broken side is toward himself.', null, 'akihito_rain'],
      ['hinata', '{Checks} checks, {name}. The city is cold this week, and it would like to know whom to thank.', 'smile'],
    ],
  },

  late: 'G',
  delivery: [
    ['mizuki', 'The light account. For the stairs.', 'neutral'],
    ['me', 'Which stairs?'],
    ['mizuki', 'They burn all night. It is a waste, if nobody is using them.', 'worried'],
    ['', 'A sheet of figures. The inky thumbprint is right beside the line I am meant to read.'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'In the night a coal ship, the Marit, ran onto the rocks outside the harbor. Two seamen drowned. The captain says that the lighthouse was dark. The keeper says that he lit the lamp.',
    who: [['orr', 'Accused. He keeps the lighthouse at Varn Point.'], { name: 'Holm and Reeve', x: 'The two seamen who drowned.' }, ['saal', 'The captain of the ship.'], ['takahashi', 'The messenger. He carries notices for the electric company, too.']],
    ask: 'Whose fault was it?' },

  docs: {
    A: { name: 'Charge sheet', w: 266, x: .01, y: .02, t: [.02, .01], r: -1.4, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed">Matthis Orr, keeper of the light, Varn Point</dd>
      <dt>Deceased</dt><dd class="typed">J. Holm and T. Reeve, seamen</dd></dl>
      <p class="typed"><span data-h="A.wreck">The coal ship Marit struck the Comb at 04:20.</span>
      <span data-h="A.out">The lamp at Varn Point was out.</span></p>
      <p class="typed"><span data-h="A.coal">Lost: two men, four hundred tons of coal.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Statement, Capt. Saal', w: 268, x: .285, y: .04, t: [.05, .26], r: 1.2, cls: 'statement', photo: 'saal', html: `
      <h4 class="typed">Statement of Captain Saal, master of the Marit</h4>
      <p class="typed"><span data-h="B.light">At four o'clock there was no light.</span></p>
      <p class="typed"><span data-h="B.bell">I heard the fog bell, and then I did not.</span></p>
      <p class="typed"><span data-h="B.turn">A bell that stops is a bell behind you. I turned for the harbor.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand">Saal</i><small>Signed, page 1 of 1</small></p>` },
    C: { name: 'Lamp log, Varn Point', w: 268, x: .565, y: .01, t: [.45, .02], r: -.8, cls: 'log lamp', photo: 'orr', html: `
      <h3>Varn Point</h3><p>Lamp log, kept by M. Orr</p>
      <p class="row hand"><span data-h="C.mat"><b>16:00</b> No notices.</span></p>
      <p class="row hand"><span data-h="C.lit"><b>16:30</b> Lamp lit. Going up.</span></p>
      <p class="row hand"><span data-h="C.fog"><b>03:50</b> Fog.</span></p>
      <p class="row hand"><span data-h="C.bell"><b>03:55</b> Bell switched on.</span></p>
      <p class="row hand"><span data-h="C.sun"><b>07:41</b> Sunrise. Lamp out.</span></p>` },
    D: { name: 'Harbor inspection', w: 204, x: .10, y: .47, t: [.03, .58], r: 1.6, cls: 'medical slip', html: `
      <h3>Harbor Board</h3>
      <p><small>Inspection, 08:00</small></p>
      <p class="hand"><span data-h="D.cold">Lamp found cold.</span></p>
      <p class="hand"><span data-h="D.oil">Oil at dusk: 40 liters<br>Oil now: 25 liters</span></p>
      <p><small>The lamp burns one liter an hour.</small></p>` },
    E: { name: 'Weather slip', w: 172, x: .84, y: .05, t: [.62, .36], r: -2.2, cls: 'receipt weather', html: `
      <h4>Weather</h4><p>Harbor office</p>
      <p class="hand"><span data-h="E.fog">03:50<br>Fog, from the east</span></p>
      <p class="hand"><span data-h="E.see">At the Comb: see 40 paces</span></p>
      <p class="hand"><span data-h="E.mile">Comb to Point: 1 mile</span></p>` },
    F: { name: 'Power notice', w: 268, x: .335, y: .42, t: [.08, .60], r: -.6, cls: 'notice', html: `
      <h3>Varn Light &amp; Power</h3><p class="sub">Scheduled interruption</p>
      <p class="big"><span data-h="F.hours">Harbor Row<br><b>04:00 to 05:30</b><br>No power</span></p>
      <p><span data-h="F.line"><s>Exempt: harbor line (fog bell, cranes).</s></span></p>
      <p class="pasted typed crook"><span data-h="F.slip">The exemption is withdrawn. Harbor line included.</span></p>
      <p class="hand" data-h="F.door">Under the door, 17:10. Takahashi</p>
      <div class="stamp blue" data-h="F.stamp">Winter<br>notice</div>` },
    G: { name: 'Light account', w: 282, x: .63, y: .46, t: [.40, .56], r: 1.3, cls: 'log', html: `
      <h3>Court of Closure</h3><p>Light account, last night</p>
      <p class="row hand"><span data-h="G.room"><b>18:00</b> Courtroom, off</span></p>
      <p class="row hand"><span data-h="G.steps"><b>22:00</b> Front steps, off</span></p>
      <p class="row hand"><span data-h="G.low"><b>04:00</b> Lower level, on</span></p>
      <p class="row hand"><span data-h="G.from">from the harbor line, to 05:30</span></p>
      <p class="sign"><small>Kept in the stacks</small></p>` },
  },

  notes: {
    whosays:  { t: 'Nobody saw it go out', x: 'The captain swears he saw no light. The charge sheet says the lamp was out. Those are two different sentences.', from: 'A + B' },
    soot:     { t: 'Soot in the ink', x: 'Every entry after 16:30 has lamp soot in it. He wrote them at their hour, next to a burning lamp.', from: 'C' },
    burned:   { t: 'Fifteen hours, fifteen liters', x: 'Lit at 16:30, put out at 07:41. The tank is fifteen liters down, at a liter an hour. The lamp burned all night.', from: 'C + D' },
    cold:     { t: 'Cold at eight', x: 'The inspector found a cold lamp at 08:00. It was put out at 07:41, because the sun was up.', from: 'C + D' },
    fog:      { t: 'Forty paces', x: 'In that fog you could see forty paces. The lamp is a mile from the Comb. Lit or not, nobody could have seen it.', from: 'B + E' },
    bell:     { t: 'Five minutes of bell', x: 'Orr switched the bell on at 03:55. The harbor line went off at 04:00. The bell rang for five minutes, and stopped by itself.', from: 'F' },
    door:     { t: 'Under the door at 17:10', x: 'Orr looked for notices at four and went up at half past. The notice came at ten past five.', from: 'C + F' },
    dayahead: { t: 'A day ahead', x: 'Harbor notices must be delivered a full day ahead. This one arrived eleven hours before the cut.', from: 'F' },
    book:     { t: 'By the book', x: 'Fog at 03:50, bell at 03:55. The regulations ask for nothing else from a keeper.', from: 'C' },
    crookF:   { t: 'The crooked letter', x: 'The slip pasted onto the power notice. Every "e" leans to the right. Somebody at this court withdrew the exemption.', from: 'F' },
    where:    { t: 'Where the light went', x: 'At 04:00 the harbor line was switched off for the bell, and on for the lower level of this building.', from: 'F + G' },
  },

  magnify: {
    'A.wreck': 'Straight letters. The registry types what it is told.',
    'A.out': 'whosays',
    'A.coal': 'The men come first. Somebody in the registry insisted on that, I think.',
    'B.light': 'whosays',
    'B.bell': 'Straight letters. He pressed the pen through the paper under "did not", and then apologized in the margin.',
    'B.turn': 'Straight letters. Nobody has rewritten this one.',
    'B.sign': 'A steady signature. On the line.',
    'C.mat': 'Clean ink. No soot. The lamp was not burning yet.',
    'C.lit': 'soot', 'C.fog': 'soot', 'C.bell': 'soot', 'C.sun': 'soot',
    'D.cold': 'Pencil. He touched it to be sure: there is a round smudge on the paper.',
    'D.oil': 'Pencil. Both numbers were measured with the same stick.',
    'E.fog': 'Pencil, damp.', 'E.see': 'Pencil, damp. "Paces", because nobody could see far enough to use anything longer.',
    'E.mile': 'Printed on every slip. Someone always asks.',
    'F.hours': 'Printed. The usual hours.',
    'F.line': 'The line was there for years. You can tell, it is part of the printing plate.',
    'F.slip': 'crookF',
    'F.door': 'Takahashi dots every i twice.',
    'F.stamp': 'Blue ink. It runs under the pasted slip, not over it. The slip came later.',
    'G.room': 'Ink.', 'G.steps': 'Ink.',
    'G.low': 'where', 'G.from': 'where',
  },
  compare: [
    ['A.out', 'B.light', 'whosays'],
    ['C.lit', 'D.oil', 'burned'], ['C.sun', 'D.oil', 'burned'], ['A.out', 'D.oil', 'burned'], ['B.light', 'D.oil', 'burned'],
    ['C.sun', 'D.cold', 'cold'], ['A.out', 'D.cold', 'The inspector came at eight. The ship was on the rocks at twenty past four. This says nothing about the night.'],
    ['B.light', 'E.see', 'fog'], ['B.light', 'E.mile', 'fog'], ['B.light', 'E.fog', 'fog'], ['A.out', 'E.see', 'fog'], ['A.out', 'E.fog', 'fog'], ['A.out', 'E.mile', 'fog'], ['C.lit', 'E.see', 'fog'],
    ['B.light', 'C.lit', 'The captain saw no light. The keeper lit the lamp. I read both of them again. I believe both of them.'],
    ['C.bell', 'F.hours', 'bell'], ['C.bell', 'F.slip', 'bell'], ['C.bell', 'F.line', 'bell'], ['B.bell', 'F.hours', 'bell'], ['B.bell', 'F.slip', 'bell'], ['B.bell', 'F.line', 'bell'],
    ['B.bell', 'C.bell', 'The keeper switched it on. The captain heard it. So far, they agree. Then something else happened.'],
    ['C.mat', 'F.door', 'door'], ['C.lit', 'F.door', 'door'],
    ['F.slip', 'G.low', 'where'], ['F.slip', 'G.from', 'where'], ['F.hours', 'G.low', 'where'], ['F.hours', 'G.from', 'where'], ['F.line', 'G.from', 'where'], ['F.line', 'G.low', 'where'],
  ],
  rules: [
    { id: 'stamp', t: 'Winter utility notices carry a BLUE stamp. Summer notices carry a red one.',
      hit: { F: 'Blue. The notice is in order. The rule was written before anybody thought of pasting things onto notices.' }, none: 'That rule is for utility notices.' },
    { id: 'keeper', t: 'A keeper does not leave the lamp between dusk and sunrise. In fog, the keeper switches on the bell.',
      hit: { C: 'book' }, none: 'That rule is for keepers of a light.' },
    { id: 'ahead', t: 'Notices to the harbor are delivered a full day ahead.',
      hit: { F: 'dayahead' }, none: 'That rule is for notices to the harbor.' },
  ],

  /* shown once, before the first testimony */
  lesson: { t: 'Both true', x: ['Two papers can disagree without anybody lying.',
    'Grab a line. Choose <b>Both true</b>. Pick the paper that seems to disagree with it, and then the reason why both are right.',
    'You can still object. Somebody just has to be lying for it.'] },

  open: [
    ['judge', TAPES.open],
    ['', 'The same words as last week. The same cough. It must be the damp.'],
    ['hinata', 'Good afternoon. The charge is negligence. One ship, two men, and a winter\'s worth of coal. The accused is Matthis Orr, keeper of the light.', 'smile'],
    ['keeper', 'She was lit.', 'calm'],
    ['akihito', 'That is all he has said since they brought him in.', 'neutral'],
    ['hinata', 'And the captain will tell you that she was not. I do love a simple case.', 'laugh'],
    ['akihito', 'You\'ll want to find the liar, examiner. Everyone does. Try not finding one.', 'neutral'],
  ],
  /* the first time somebody honest is objected to. Costs nothing, once. */
  hint: [['akihito', 'You keep looking for the liar. What if there isn\'t one?', 'book'], ['', 'I have a paper that disagrees, and a witness who means it. Perhaps both can stay.']],

  witnesses: [
  { id: 'saal', plate: 'Witness one',
    goal: 'Why didn\'t he see a light?',
    finale: { kind: 'who', q: 'Somebody was up there all night. He has waved at every ship for ten years. Who?', of: 'hinata takahashi orr nobody', a: 'orr', no: 'No. There are two hundred steps, and somebody would have complained about them.' },
    enter: [
      ['saal', 'Saal. I had the Marit for ten years.', 'calm'],
      ['', 'Had. He has pressed his white jacket. There is still salt in the seams.'],
      ['hinata', 'Take your time, Captain. Just tell us about the light.', 'smile'],
    ],
    lines: [
      { id: 'light', t: 'At four there was {no light}.', face: 'calm',
        press: [['me', 'None at all?'], ['saal', 'I have brought coal into Varn for ten years. I know where to look. I looked.', 'calm'], ['me', 'Through that glass?'], ['saal', 'It is for the sun. I take it off at night.', 'calm'], ['', 'The Prosecutor wears one, too. I have never seen him take it off.']],
        ask: { note: 'whosays', q: 'What he really saw', flag: 'nobow', talk: [
          ['me', 'Did you see the lamp go out, Captain?'], ['saal', 'I saw no light.', 'calm'], ['me', 'That isn\'t what I asked.'],
          ['saal', '...No. I did not see it go out.', 'uneasy'],
          ['saal', 'I did not see anything. I could not see my own bow.', 'uneasy'],
          ['hinata', 'Which is what one expects when a lamp is out.', 'neutral']] } },
      { id: 'bell', t: 'I heard the bell, {and then I did not}.', face: 'calm',
        press: [['me', 'How long did it ring?'], ['saal', 'Minutes. A few.', 'calm'], ['me', 'And then?'], ['saal', 'Then it was quiet, and I was glad.', 'calm']] },
      { id: 'behind', t: 'A bell that stops is {a bell behind you}.', face: 'calm',
        press: [['saal', 'It hangs on the Comb. While you can hear it, the rocks are ahead. When it fades, you are past them.', 'calm'],
          ['me', 'Did it fade?'], ['saal', '...No.', 'uneasy'], ['saal', 'No. It stopped.', 'uneasy']] },
      { id: 'turn', t: 'So I {turned for the harbor}.', face: 'calm',
        press: [['saal', 'Holm and Reeve were asleep in the bow. They had the early watch.', 'calm'], ['', 'He says it to the rail, not to me. I should leave that one alone.']],
        again: [['me', 'You gave the order to turn.'], ['saal', 'Yes.', 'shout'], ['', 'It is the right answer to the wrong question. The gallery knows it before I do.']], againCosts: true },
    ],
    wait: [
      { talk: [['', 'I say nothing. The captain is looking at the man in the dock. The man in the dock is looking back. Neither of them looks angry.'],
        ['saal', 'He waves. When we go out. He can\'t see who it is, from up there. He waves at all of us.', 'calm']] },
      { talk: [['', 'I say nothing. He stands the way people stand on something that moves.']] },
    ],
    both: [
      { id: 'light', line: 'light', papers: ['C', 'D', 'soot', 'burned', 'whosays'], reasons: ['E'], whole: ['fog'], show: ['C', 'E'],
        rebut: { talk: [['hinata', 'Fog! How convenient, for a man who may simply have been asleep.', 'laugh']],
          answers: [['He doesn\'t look like somebody who sleeps.'], ['A lamp that is out doesn\'t burn fifteen liters of oil.', true], ['Everybody sleeps.']] },
        talk: [['me', 'He lit the lamp at half past four, and it burned until sunrise.'],
          ['me', 'And you saw no light. The fog came in at ten to four. At the Comb, one could see forty paces.'],
          ['me', 'The Point is a mile away, Captain. It was burning the whole time. Nobody could have seen it.'],
          ['saal', 'A mile.', 'uneasy']],
        becomes: { id: 'light', t: 'There was a light, {behind the fog}.', face: 'uneasy', press: [['saal', 'A mile. It might as well have been the moon.', 'uneasy']] } },
      { id: 'bell', line: 'bell', also: 'behind', flag: 'bellknown', papers: ['C', 'book'], reasons: ['F', 'crookF'], whole: ['bell'], show: ['C', 'F'],
        rebut: { talk: [['hinata', 'The keeper has a switch, and the captain has ears. One of them is mistaken.', 'smile']],
          answers: [['Then the captain is.'], ['Then the keeper is.'], ['The switch works. At four there was nothing behind it.', true]] },
        talk: [['me', 'He switched the bell on at five to four. You heard it.'],
          ['me', 'At four o\'clock the harbor line was switched off to save power. The bell is on the harbor line.'],
          ['saal', 'It didn\'t stop because I was past it.', 'uneasy'],
          ['saal', 'It just stopped.', 'uneasy']],
        becomes: { id: 'bell', t: 'I heard the bell, and then {they turned it off}.', face: 'uneasy', press: [['saal', 'You trust a bell. It is the only thing out there that has no opinion.', 'uneasy']] } },
    ],
    needs: ['light'], breaks: ['saal', 'shout'],
    broken: [
      ['saal', 'He was up there.', 'shout'],
      ['saal', 'All night he was up there turning it, and I stood on my bridge and cursed him for sleeping.', 'uneasy'],
      ['saal', 'And the bell wasn\'t behind me. It was in front of me the whole time, with its mouth shut.', 'uneasy', 'bellknown'],
      ['saal', 'I had the Marit, Mr. Orr. You always waved.', 'wave'],
      ['keeper', 'That was you?', 'wave'],
      ['', 'Orr puts up a hand, black with soot, and waves back. It is the first time that he has seen who it was.'],
    ],
    leave: [['saal', 'I am staying at the seamen\'s house. In case somebody needs me to have been wrong.', 'calm'], ['hinata', 'So clear, Captain. So very clear.', 'smile']],
  },
  { id: 'orr', plate: 'Witness two',
    goal: 'What went wrong, if he did everything right?',
    finale: { kind: 'last', title: 'Keep time with him', q: 'He is humming. Twelve seconds, and then again.', tip: 'Tap when the ring meets the circle.', then: 'He has stopped humming.', lines: [['I put the switch down.', 'calm'], ['It goes down like anything.', 'uneasy'], ['It\'s always rung.', 'shock']], final: ['The switch works', 'but at four o\'clock', 'there was nothing behind it'] },
    enter: [
      ['orr', 'Orr. I keep the light.', 'calm'],
      ['', 'They have let him keep his lantern. It stands on the rail. Nobody could think of a rule against it.'],
      ['hinata', 'Mr. Orr. Tell us, in your own words, how it was not your fault.', 'laugh'],
    ],
    lines: [
      { id: 'lit', t: 'I lit her at {half past four}.', face: 'proud',
        press: [['me', 'Her?'], ['orr', 'You\'d call her that too, if you had carried the oil.', 'proud']],
        ask: { note: 'soot', q: 'To see his hands', flag: 'hands', talk: [
          ['me', 'There is soot in your ink, Mr. Orr. Would you show the court your hands?'],
          ['orr', 'They don\'t come clean. I did try, this morning. I knew I was coming here.', 'wave'],
          ['', 'Nobody in the gallery coughs. For once.'],
          ['hinata', 'Thank you. You may put those away.', 'neutral']] } },
      { id: 'morning', t: 'She burned {until the morning}.', face: 'calm',
        press: [['me', 'How do you know?'], ['orr', 'I was standing next to her.', 'calm']] },
      { id: 'rang', t: 'The fog came, so I {rang the bell}.', face: 'calm',
        press: [['me', 'Did you hear it?'], ['orr', 'You don\'t hear it from the lamp room. You hear the gears. I put the switch down, and it rings.', 'calm'],
          ['me', 'But did it?'], ['orr', '...It\'s always rung.', 'shock']],
        ask: { note: 'book', q: 'About the regulations', talk: [
          ['me', 'Fog at ten to four, the bell at five to. You did it exactly by the book.'],
          ['orr', 'There\'s a book?', 'calm'], ['akihito', 'Let the record show that there is a book, and that he is what it is about.', 'shy']] } },
      { id: 'told', t: '{Nobody told me} otherwise.', face: 'calm',
        press: [['me', 'Otherwise than what?'], ['orr', 'I don\'t know. That is what they keep asking me.', 'uneasy']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He hums, very quietly. He stops, and then he hums again. It takes me a while.'],
        ['', 'Twelve seconds. He is keeping time with a lamp that isn\'t here.'],
        ['orr', 'Who\'s up there now?', 'uneasy'], ['', 'Nobody answers him. I look at the Prosecutor, and the Prosecutor looks at the clock.']] },
      { talk: [['', 'I say nothing. He hums. Twelve seconds.']] },
    ],
    both: [
      { id: 'cold', line: 'morning', papers: ['D', 'A'], reasons: ['C', 'soot', 'burned'], whole: ['cold'], show: ['D', 'C'],
        rebut: { talk: [['hinata', 'And who says he put it out at sunrise? Why not at midnight?', 'smile']],
          answers: [['He says so.'], ['The tank says so. Fifteen liters is fifteen hours.', true], ['Nobody puts out a lamp at midnight.']] },
        talk: [['me', 'The inspector found a cold lamp at eight. The sun came up at 07:41.'],
          ['me', 'He put it out because it was morning. That is what one does with lamps.'],
          ['orr', 'You can\'t leave her burning in daylight. It\'s rude.', 'proud']],
        becomes: { id: 'morning', t: 'She burned {fifteen hours}.', face: 'proud', press: [['orr', 'Fifteen hours and eleven minutes. I didn\'t like to say. It sounds like bragging.', 'proud']] } },
      { id: 'bell', line: 'rang', flag: 'bellknown', papers: ['B'], reasons: ['F', 'crookF'], whole: ['bell'], show: ['B', 'F'],
        rebut: { talk: [['hinata', 'A keeper who doesn\'t notice that his own bell has stopped?', 'neutral']],
          answers: [['It hangs on the Comb, a mile out. He stands next to the gears.', true], ['He looks as if he could do with some sleep.'], ['Perhaps he did notice.']] },
        talk: [['me', 'You switched the bell on at five to four. The captain heard it, for five minutes.'],
          ['me', 'At four they cut the power to the harbor line.'],
          ['orr', 'The bell\'s not on the cuts. The bell\'s never been on the cuts.', 'shock'],
          ['me', 'It was last night.']],
        becomes: { id: 'rang', t: 'I put {the switch} down.', face: 'uneasy', press: [['orr', 'It\'s a good switch. It goes down like anything.', 'uneasy']] } },
      { id: 'door', line: 'told', papers: ['F'], reasons: ['C', 'dayahead'], whole: ['door'], show: ['F', 'C'],
        rebut: { talk: [['hinata', 'It was in his own house. He could have come down and looked.', 'smile']],
          answers: [['There are a great many stairs.'], ['He may not. Regulations. Not between dusk and sunrise.', true], ['He should have.']] },
        talk: [['me', 'There was a notice. It went under your door at ten past five.'],
          ['orr', 'I go up at half past four.', 'calm'],
          ['me', 'I know. It was lying on the mat all night, and you were two hundred steps above it.']],
        becomes: { id: 'told', t: 'It was {on the mat}.', face: 'uneasy', press: [['orr', 'I\'ll have stepped on it, coming down. When they came to fetch me.', 'uneasy']] } },
    ],
    needs: ['cold', 'bell'], breaks: ['orr', 'shock'],
    broken: [
      ['orr', 'I had my hand on the switch.', 'shock'],
      ['orr', 'I stood there with my hand on it, to be sure. And she was ringing for nobody.', 'grief'],
      ['orr', 'You\'d think it would feel different. A switch with nothing behind it.', 'grief'],
      ['captain', 'It wouldn\'t have. I\'ve had a wheel like that.'],
      ['', 'The captain says it from the gallery. Nobody gives him the floor. Nobody takes it away from him, either.'],
    ],
    leave: [['orr', 'Somebody will have to trim the wick by four.', 'calm'], ['hinata', 'Very moving. We shall see to it, Mr. Orr.', 'smile']],
  },
  { id: 'takahashi', plate: 'Witness three',
    goal: 'Did the keeper ever get the notice?',
    finale: { kind: 'word', q: 'It was delivered, and he never got it. Where did it lie all night?', a: 'DOORMAT', after: [['me', 'On the mat. He was two hundred steps above it.']] },
    enter: [
      ['takahashi', 'Oh. It\'s you. You\'re not going to shout again?', 'neutral', 'shouted'],
      ['takahashi', 'Oh, good, it\'s you! You\'re the one who waits.', 'worried', 'upstairs'],
      ['takahashi', 'I washed your handkerchief. It\'s a very good handkerchief.', 'smile', 'cloth'],
      ['takahashi', 'And I\'ve still got your message. I keep it in the log, so that it\'s official.', 'smile', 'takahashi_note'],
      ['takahashi', 'They said that I have to answer you.', 'tired', 'takahashi-'],
      ['takahashi', 'Takahashi. Messages, parcels. We\'ve met. You didn\'t ask me very much.', 'worried', '!shouted !upstairs'],
      ['hinata', 'Our Takahashi carries the notices for Light and Power, too. A busy pair of legs.', 'smile'],
    ],
    lines: [
      { id: 'took', t: 'I took the notice {to the Point}.', face: 'worried',
        press: [['takahashi', 'It\'s an hour if the tram runs. There\'s a dog.', 'worried'], ['me', 'Did the tram run?'], ['takahashi', 'One of them did.', 'worried']],
        ask: { note: 'crookF', q: 'Who pasted the slip on', flag: 'wet', talk: [
          ['me', 'There is a slip pasted over the last line. Did you do that?'],
          ['takahashi', 'No! It was on there when I got it. It was still wet. It stuck to my bag.', 'neutral'],
          ['me', 'Who gave it to you?'],
          ['takahashi', 'It was on my desk. Like the post. Things just are on my desk.', 'worried']] } },
      { id: 'had', t: '{He had it} before the cut.', face: 'worried',
        press: [['me', 'You gave it to him?'], ['takahashi', 'I gave it to the door.', 'worried']] },
      { id: 'knock', t: 'I pushed it {under the door}.', face: 'worried',
        press: [['me', 'You didn\'t knock?'], ['takahashi', 'There\'s a sign! DO NOT KNOCK. LAMP BURNING.', 'worried'], ['', 'It is the best evidence I have heard all day, and nobody is writing it down.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He looks at Orr, and then at his own shoes, and counts something on his fingers.'],
        ['takahashi', 'It was dark when I got there. It was already dark.', 'neutral']] },
      { talk: [['', 'I say nothing. He has stopped counting. He has reached the number that he was afraid of.']] },
    ],
    both: [
      { id: 'door', line: 'had', also: 'knock', papers: ['C'], reasons: ['F', 'dayahead'], whole: ['door'], show: ['C', 'F'],
        rebut: { talk: [['hinata', 'Delivered is delivered. The messenger did everything right, and the keeper did not read his post.', 'smile']],
          answers: [['He may not come down for it. Not between dusk and sunrise.', true], ['Then somebody should have knocked.'], ['Nobody reads their post.']] },
        talk: [['me', 'He wrote "no notices" at four o\'clock, and that was true.'],
          ['me', 'You brought it at ten past five, and that is true as well.'],
          ['takahashi', 'He was already up there.', 'neutral']] },
    ],
    needs: ['door'], breaks: ['takahashi', 'shock'],
    broken: [
      ['takahashi', 'It was there all night. It was just lying there.', 'shock'],
      ['takahashi', 'I was proud of it! I ran the last bit. I thought, that\'s early, that\'s almost a whole day early.', 'shock'],
      ['me', 'You carried it as fast as it could be carried, Takahashi.'],
    ],
    fork: {
      press: { t: 'Ask why it was so late.', flag: 'shouted2', talk: [['me', 'The rule says a day ahead. Why did you only have it at five?'],
        ['takahashi', 'Because that\'s when I got it! I don\'t make them! I don\'t make anything!', 'shock'], ['', 'He is right. And now he is going to be right somewhere else, with the door closed.']] },
      wait: { t: 'Say nothing.', flag: 'warm', unless: 'shouted', talk: [['', 'I say nothing. It takes him less time than last week.', null, 'upstairs'], ['', 'I say nothing. It takes eleven seconds.', null, '!upstairs'],
        ['takahashi', 'It was warm.', 'neutral'],
        ['takahashi', 'The paper. When I got it. Like a roll, when you get there early. I carried it inside my coat the whole way.', 'neutral'],
        ['', 'Paper is warm for a minute after it comes out of a machine. Perhaps two.'],
        ['', 'It hadn\'t come from Light and Power. It had come up the stairs.']],
        refused: [['', 'I say nothing. He looks at me, and says nothing back.'], ['takahashi', 'I don\'t think I should say things to you.', 'worried'], ['', 'Last week I asked him too loudly. It turns out that he keeps a log of that as well.']] },
    },
    leave: [['takahashi', 'He\'s got a dog, did I say? Somebody should feed the dog.', 'worried'], ['hinata', 'I am sure that somebody will.', 'smile']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'fog', people: 'hinata saal orr takahashi akihito', q: 'Whose fault was it?',
    open: [['hinata', 'Two men are dead, and I have yet to hear one person say that they are sorry.', 'smile'], ['saal', 'I am sorry.', 'uneasy'], ['orr', 'So am I.', 'uneasy'], ['hinata', 'That isn\'t what I meant.', 'neutral']],
    lines: [
      { id: 'minesaal', who: 'saal', t: '{It was mine}. I gave the order.', face: 'uneasy', press: [['saal', 'I would turn there again. And it would be wrong again.', 'uneasy']] },
      { id: 'mineorr', who: 'orr', t: 'No. {It was mine}. She is my bell.', face: 'uneasy', press: [['orr', 'You look after a thing for ten years, and one night it is quiet.', 'uneasy']] },
      { id: 'knocked', who: 'takahashi', t: 'I could have {knocked}.', face: 'worried', press: [['takahashi', 'There was a sign. I always do what it says on signs.', 'worried']] },
      { id: 'asleep', who: 'hinata', t: 'Somebody {must have been asleep}!', face: 'laugh', press: [['hinata', 'It was four in the morning. I am always asleep.', 'smile'], ['', 'I don\'t know why I write that down. I don\'t think that it is true.']] },
      { id: 'off', who: 'akihito', t: 'The bell didn\'t break. Somebody {switched it off}.', face: 'book', press: [['akihito', 'Things that break make a noise. Things that are switched off just stop.', 'book']] },
    ],
    object: [{ id: 'dsleep', line: 'asleep', with: ['C', 'soot', 'burned', 'book'], show: 'C',
      talk: [['me', 'He wrote something down when he lit the lamp, and when the fog came, and when he rang the bell. People who are asleep don\'t write.'], ['orr', 'I did yawn.', 'uneasy'], ['hinata', 'Strike the yawn.', 'smile']],
      becomes: { id: 'asleep', who: 'hinata', t: 'So everybody {was awake}. How tiresome.', face: 'neutral', press: [['hinata', 'It would have been so much shorter.', 'weary']] } }],
    agree: [{ id: 'dcut', line: 'off', with: ['F', 'bell', 'crookF', 'dayahead', 'G', 'where'], show: 'F', free: true,
      talk: [['me', 'At four o\'clock. It is on the notice. It used to say there that the bell stays on. Somebody has pasted a slip of paper over that.'], ['saal', 'A slip of paper.', 'uneasy'], ['', 'He says it very quietly. It is the loudest thing that I have heard all day.']] }],
    end: [['akihito', 'Two people have said that it was theirs. I would like to know whose it really was.', 'grave'], ['hinata', 'It has been a long night for everybody.', 'neutral'], ['', 'That isn\'t an answer. It is only true.']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '16:30', scene: 'point', who: 'orr', face: 'proud', t: 'Orr lights the lamp, and stays with it until sunrise.' },
      { at: '17:10', scene: 'point', who: 'takahashi', face: 'worried', gap: true, t: 'Takahashi pushes a notice under the door. Nobody is downstairs.' },
      { at: '03:55', scene: 'pointdark', who: 'orr', face: 'calm', t: 'Fog. Nobody can see the Point any more. Orr switches on the bell.' },
      { at: '04:00', scene: 'sea', gap: true, t: 'The harbor line is switched off, and the bell stops.' },
      { at: '04:20', scene: 'sea', who: 'saal', face: 'uneasy', gap: true, t: 'Captain Saal thinks that the bell is behind him, and turns.' },
      { at: '07:41', scene: 'point', who: 'orr', face: 'calm', t: 'The sun comes up. Orr puts out the lamp.' },
    ],
    wrong: [
      { scene: 'point', who: 'orr', face: 'uneasy', t: 'Orr falls asleep, and the lamp goes out.' },
      { scene: 'sea', who: 'saal', face: 'calm', t: 'Captain Saal sees the light, and doesn\'t trust it.' },
      { scene: 'point', who: 'orr', face: 'calm', t: 'Orr reads the notice, and puts it back on the mat.' },
    ],
    end: [['', 'Everybody in it does what they are supposed to do. I go through it twice, and there is nobody whom I could have stopped.'], ['', 'At four o\'clock the harbor line is switched off. Somebody must have wanted it for something else.']],
  },

  closing: {
    none: [['hinata', 'A pleasure to watch. You never once lost sight of the obvious.', 'laugh']],
    some: [['hinata', 'So some of them were telling the truth. It happens! One of them will simply have to stop.', 'smile']],
    all:  [['hinata', 'So nobody lied.', 'weary'],
      ['hinata', 'I am told that is good news. But two men are dead, {name}, and I cannot print that it was foggy.', 'weary']],
    always: [
      ['me', 'The harbor line went dark at four. The lower level of this building did not.', null, 'where'],
      ['hinata', 'Somebody has to be able to work.', 'neutral', 'where'],
      ['me', 'At four in the morning?', null, 'where'],
      ['hinata', 'You have such good eyes, examiner. Do look after them.', 'neutral', 'where'],
      ['akihito', 'There is a stamp for guilty, and there is a stamp for not guilty. There isn\'t one for nobody. I\'ve looked.', 'neutral'],
      ['akihito', 'I\'ll be in the reading room afterwards. There are sixty chairs.', 'warm', 'akihito+'],
      ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Darkness sentenced', lead: `Matthis Orr, for ten years the keeper of Varn Point, was today found guilty of the dark. The Court thanks the sea for its patience in this matter.`,
      more: 'A new keeper will be appointed as soon as there is a form for it.',
      side: [['Coal', 'One sack per household until further notice.'], ['Situations vacant', 'Keeper, Varn Point. Must not mind stairs.']] },
    notguilty: { head: 'Sea found responsible', lead: `Matthis Orr returned to his tower today. The Court finds that the night was dark, and that this is usual. Examiner {misname} signed the file.`,
      more: 'Captain Saal of the Marit has retired from the sea, at the request of the sea.',
      side: [['Coal', 'One sack per household until further notice.'], ['Harbor', 'The fog bell is exempt from all power cuts. It always was.']] },
    pending: { head: 'One sack', lead: `The coal ration is one sack per household. The coal ration has always been one sack per household.`,
      more: 'Residents who remember two sacks are mistaken, and may say so in writing.',
      side: [['Harbor', 'Closed until a file is closed.'], ['Lost', 'One glove, right. See last week.']] },
  },

  evening: {
    guilty: [
      { paper: 'guilty' },
      { scene: 'office', talk: [['', 'Fifteen coins, and a slip that says BONUS. It is the same envelope as last time. Somebody has turned it inside out.', null, 'guilty1'],
        ['', 'There is an envelope on the desk. Fifteen coins, and a slip that says BONUS.', null, '!guilty1']] },
      { scene: 'pointdark', talk: [['', 'From the harbor wall you can see the Point. You can see where it is, at least.'], ['', 'Nobody has gone up tonight. Nobody has been appointed.'], ['', 'Now the lamp is out.'],
        ['', 'I look at my own hands. They came clean without any trouble.', null, 'hands']] },
      { sound: 'horn', talk: [['', 'Around four there is a ship\'s horn, a long way off. It calls twice, and waits.'], ['', 'I stand there until I am sure that nothing is going to answer it.']] },
      { scene: 'office', talk: [['hinata', 'You look tired! It\'s the fog. It gets in everywhere.', 'smile'], ['hinata', 'Coffee?', 'smile']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { scene: 'point', talk: [['', 'There is somebody at the harbor wall already.'],
        ['saal', 'They took my ticket. Somebody had to have been wrong.', 'calm'],
        ['saal', 'I wanted to see it once from where it can be seen.', 'calm'],
        ['saal', 'You asked me what I saw. Nobody else asked. They only asked me what wasn\'t there.', 'calm', 'nobow'],
        ['', 'It goes away, and it comes back. Twelve seconds. Neither of us says anything for a good many of them.']] },
      { scene: 'office', talk: [['hinata', 'The harbor line costs forty sacks of coal a night, {name}. Do you know what forty sacks is?', 'neutral'], ['hinata', 'It is a school. With the children in it.', 'neutral'],
        ['hinata', 'I only ever want you to know what things cost. Coffee?', 'smile'], ['', 'The worst of it is that I looked it up. It is forty sacks. It is a school.']] },
    ],
    pending: [
      { paper: 'pending' },
      { scene: 'pointdark', talk: [['', 'A pending file has a keeper in it, so nobody else can be the keeper. The lamp can\'t be lit without one. There is a form for that. The form is pending, too.']] },
      { days: 2, label: 'Two days later' },
      { scene: 'stacks', talk: [['me', 'Orr, Matthis. I would like to see him.'], ['mizuki', 'It is warmer on the lower level than it used to be.', 'neutral'], ['me', 'Is he still in his cell?'],
        ['mizuki', 'You could bring a coat. There are two on your hook.', 'worried'], ['me', 'The key you left me. Is it for a cell?', null, 'pending1'], ['mizuki', 'It sticks a little. You have to lift the door.', 'uneasy', 'pending1']] },
      { scene: 'point', talk: [['', 'That night the lamp is burning.'], ['', 'Nobody has been appointed. I walk out to the Point, all of it, the hour and the dog.'],
        ['syuri', 'My eye is bad. But it is a very large lamp.', 'warm', 'notguilty1'], ['syuri', 'You had them write down that nobody read it to me. I thought, well. Then I can read a dial.', 'neutral', 'notguilty1 unread'], ['syuri', 'They took my permit already. They can\'t take it twice.', 'neutral', 'notguilty1 !unread'],
        ['', 'There is a sign on the door. DO NOT KNOCK. LAMP BURNING. The paint is old, and the thumbprint on it is new. It is ink.', null, '!notguilty1']] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is closed.',
  /* this day ends in the dark, with somebody typing under the floor */
  ending: 'outage',
  after: [
    ['', 'Four in the morning. A scheduled cut. The city goes out behind my window, one street at a time.'],
    ['', 'My lamp stays on.'],
    ['*', 'typing'],
    ['', 'Under the floor, somebody is typing.'],
    ['', 'It has a limp. Tack, tack, tack... tock. Just as she said.', null, 'limp'],
    ['', 'It is a good, quick hand, on a machine with something wrong with it.', null, '!limp'],
    ['', 'I push my chair back.'],
    ['*', 'stop'],
    ['', 'It stops.'],
  ],
});
