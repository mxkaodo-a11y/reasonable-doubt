/* CASE THREE: THE TWINS. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED
     Nine years ago a junior clerk copied forty registry cards before lunch and lost a comma.
     "Lund, Ada, Ida" became "Lund, Ada Ida". Since then the sisters have been one person: one permit, one slate,
     one of them awake at a time.
     14 November        A drying line snaps at the dye works and cuts Ada across the face. She is in bed for two weeks. Ida goes in
                        for her, without the scars, and nobody asks.
     29 January, 22:00  Ada goes to work at the dye works. The batch is green, and so are her hands. (Ida did the red one.)
     30 January, 01:40  Ida gets into the lower level with an iron bar, to open a drawer and put the comma back.
                02:05  She hears typing behind a wall. The porter, Wenk, hears her, and comes down the stairs.
                       The lamp has been off since the 23rd, so that nobody sees the light. Step three has been broken all month.
                02:10  He falls. Ida folds her coat under his head and stays until he is dead. The Archivist sees her, and lets her go.
                08:00  The coat says LUND. They fetch whoever is at home. Ida tells them everything, the typing too.
                09:15  A different confession is typed for her (crooked "e"), and she signs it.
                10:00  It is read out at the gate. Ada learns it on the tram and types the same one (straight "e"), 11:40.
   So the crooked paper is about the right sister, and the honest-looking one is the lie.

   New here:  a witness can be a `pair`. Every line then has a `who`.
              `adds`   pressing a line brings out another one
              `shows`  the Archivist never answers what was asked. The player shows the paper an answer belongs to.
              `free`   the Prosecutor would rather not argue about this one */
CASES.push({
  title: 'The Twins', accused: 'Lund, Ada Ida', day: 'third', date: 30, dock: 'nobody',
  before: ['notguilty1', 'upstairs', 'notguilty2', 'warm'],
  begins: 'as if you had let the baker and the keeper go',

  morning: {
    calendar: { from: 22, days: 8, label: 'And eight days after that' },
    prologue: { kind: 'stairs', words: 'The lower stairs, a little after two in the morning.' },
    before: [
      ['', 'There is a rope across the lower stairs this morning. I have never been told where they go.'],
      ['', 'Twelve seconds of light on my ceiling, every night. I have learned to sleep in pieces.', null, 'notguilty2'],
      ['', 'The Point is still dark. Nobody mentions it. We have all started mentioning other things.', null, 'guilty2'],
      ['', 'There is a light on the Point every night. The newspaper says that there isn\'t.', null, 'pending2'],
      ['', 'The key still fits nothing on this floor. It would be strange to try it on the lower ones today.', null, 'pending1'],
    ],
    after: [
      ['hinata', 'Good morning! I have a treat for you. A confession.', 'smile'],
      ['hinata', 'Two confessions!', 'laugh'],
      ['hinata', 'The night porter, Wenk. He was found at the foot of the stairs with his head broken. There was a coat under it, with a name in the collar. Lund.', 'smile'],
      ['hinata', 'So we fetched Lund at eight, and Lund confessed at nine. And at half past eleven Lund walked in and confessed again.', 'laugh'],
      ['me', 'That is two people.'],
      ['hinata', 'The registry has one.', 'neutral'],
      ['akihito', 'I\'ve been on the telephone to the registry since seven. They say that one of my clients isn\'t there. I can see her. She\'s sitting on my coat.', 'book'],
      ['akihito', 'Only one of them can be sentenced. They have both understood that. That\'s why they\'re both here.', 'book'],
      ['hinata', 'One crime, one name, one stamp. It very nearly closes itself, {name}.', 'smile'],
      ['hinata', 'You told me that you weren\'t happy here. I have thought about it all week. Is it the radiator?', 'weary', 'hinata_no'],
      ['akihito', 'There are three chairs in my office. One creaks. I\'ve given them the other two.', 'warm', 'akihito_chair'],
    ],
  },

  late: 'G',
  delivery: [
    ['mizuki', 'The repairs. Somebody ought to have them.', 'neutral'],
    ['me', 'Did you know him? The porter?'],
    ['mizuki', 'He used to whistle on the way down. One could always tell which step he was on.', 'neutral'],
    ['', 'The Archivist listens for a moment, with her head a little to one side, as if he were still on his way.'],
    ['mizuki', 'It has been raining on the green door. I went and stood next to it for a while.', 'smile', 'mizuki_door'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'Mr. Wenk, the night porter, was found dead at the foot of the lower stairs. There was a coat under his head, with the name Lund in it. But there are two Lunds, they are twins, and both of them have confessed.',
    who: [['ada', 'Accused. She has confessed.'], ['ida', 'Accused. She has confessed, too.'], { name: 'Gustav Wenk', x: 'The dead man. The night porter.' }, ['mizuki', 'The archivist. She works down there at night.']],
    ask: 'Who killed the porter?' },

  docs: {
    A: { name: 'Charge sheet', w: 266, x: .01, y: .02, t: [.02, .01], r: -1.2, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed">Lund, Ada Ida, dyer</dd><dt>Deceased</dt><dd class="typed">Gustav Wenk, night porter</dd></dl>
      <p class="typed"><span data-h="A.found">Found at 02:20 at the foot of the lower stairs.</span>
      <span data-h="A.bar">Struck once with an iron bar.</span></p>
      <p class="typed"><span data-h="A.coat">A coat was under his head. In the collar: LUND.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Confession of A. Lund', w: 252, x: .285, y: .03, t: [.05, .25], r: 1.3, cls: 'statement confession', html: `
      <h4 class="typed">Confession of A. Lund</h4>
      <p class="typed"><span data-h="B.down">At two o'clock I went down the lower stairs with an iron bar.</span></p>
      <p class="typed"><span data-h="B.lamp">The lamp was lit, and the porter saw my face.</span></p>
      <p class="typed"><span data-h="B.struck">I struck him once.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand">A. Lund<b class="smudge"></b></i><small>Signed, 11:40</small></p>` },
    C: { name: 'Confession of I. Lund', w: 252, x: .56, y: .02, t: [.46, .02], r: -.9, cls: 'statement confession', html: `
      <h4 class="typed crook">Confession of I. Lund</h4>
      <p class="typed crook"><span data-h="C.down">At two o'clock I went down the lower stairs with an iron bar.</span></p>
      <p class="typed crook"><span data-h="C.lamp">The lamp was lit, and the porter saw my face.</span></p>
      <p class="typed crook"><span data-h="C.struck">I struck him once.</span></p>
      <p class="sign" data-h="C.sign"><i class="hand">I. Lund</i><small>Signed, 09:15</small></p>` },
    D: { name: 'Doctor\'s note', w: 214, x: .07, y: .47, t: [.03, .57], r: 1.4, cls: 'medical slip', html: `
      <h3>City infirmary</h3><p><small>G. Wenk, about ten past two</small></p>
      <p class="hand"><span data-h="D.edge">One blow, back of the head. A straight edge, as wide as my hand.</span></p>
      <p class="hand"><span data-h="D.coat">Coat folded under the head. <u>Carefully.</u></span></p>
      <p class="sign"><i class="hand">Kei</i></p>` },
    E: { name: 'Dye works card', w: 178, x: .83, y: .04, t: [.62, .34], r: -2, cls: 'receipt dye', html: `
      <h4>Lund</h4><p>Varn Dye Works</p>
      <p class="hand"><span data-h="E.hurt">14 Nov, cut face<br>15 Nov, back</span></p>
      <p class="hand"><span data-h="E.red">28 Jan, days<br>batch 43, red</span></p>
      <p class="hand"><span data-h="E.shift">29 Jan, night<br>22:00 to 06:00</span></p>
      <p class="hand"><span data-h="E.batch">batch 44, green</span></p><b class="smudge"></b>` },
    F: { name: 'Registry card', w: 270, x: .325, y: .46, t: [.10, .60], r: -1.1, cls: 'medical card', photo: 'ida', html: `
      <h3>Registry of Varn</h3>
      <p class="hand name"><span data-h="F.name">Lund, Ada<i class="gap"></i> Ida</span></p>
      <p class="hand facts"><span data-h="F.count">Children: one</span><span data-h="F.marks">Marks: none</span></p>
      <p class="hand"><span data-h="F.copied">Copied from the old books,<br>nine years ago</span></p>
      <div class="stamp red">Registered</div>` },
    G: { name: 'Repairs, lower stairs', w: 284, x: .635, y: .44, t: [.38, .55], r: 1.4, cls: 'log repairs', html: `
      <h3>Court of Closure</h3><p>Repairs, lower stairs</p>
      <p class="row hand"><span data-h="G.step"><b>2 Jan</b> Step 3, edge broken</span></p>
      <p class="row hand"><span data-h="G.step"><b>9 Jan</b> Step 3, again</span></p>
      <p class="row hand"><span data-h="G.step"><b>16 Jan</b> Step 3. Please.</span></p>
      <p class="row hand"><span data-h="G.lamp"><b>23 Jan</b> Lamp off. Saves coal.</span></p>
      <p class="row hand"><span data-h="G.step"><b>23 Jan</b> Step 3. It's dark now.</span></p>
      <p class="other" data-h="G.later">Later.</p>` },
  },

  notes: {
    own:      { t: 'She typed it herself', x: 'Ada\'s confession: straight letters, two fingers, hard. No clerk types like that. Nobody at the court wrote this one for her.', from: 'B' },
    crookC:   { t: 'The crooked letter', x: 'Ida\'s confession: every "e" leans to the right. She signed it. She didn\'t write it.', from: 'C' },
    copy:     { t: 'Word for word', x: 'The same sentences in the same order. Ida\'s was signed at 09:15. Ada\'s was signed at 11:40.', from: 'B + C' },
    green:    { t: 'Green', x: 'There is a green smudge next to Ada\'s signature. The night batch at the dye works was green. It doesn\'t wash out.', from: 'B + E' },
    unlit:    { t: 'There was no lamp', x: 'Both confessions say that the lamp was lit. It has been off since the 23rd.', from: 'B + G' },
    bar:      { t: 'A straight edge', x: 'The doctor found a straight edge, as wide as a hand. An iron bar is round.', from: 'A + D' },
    step:     { t: 'Step three', x: 'A straight edge, as wide as a hand. Step three on the lower stairs has a broken edge.', from: 'D + G' },
    reported: { t: 'Reported four times', x: 'Step three was reported every week for a month. The regulations allow one week. Somebody wrote "Later" underneath.', from: 'G' },
    coat:     { t: 'Folded, carefully', x: 'Whoever left that coat folded it and put it under the head of a dying man. In January.', from: 'A + D' },
    two:      { t: 'Two places at once', x: 'Lund was at the dye works from ten until six. Lund\'s coat was at the foot of the stairs at two.', from: 'A + E' },
    comma:    { t: 'A lost comma', x: 'Between "Ada" and "Ida" there is a scratch, exactly as wide as a comma. The old books had two girls.', from: 'F' },
    marks:    { t: 'Marks: none', x: 'Lund was cut across the face in November, and was back at work the next morning. The registry knows of no marks. The photograph doesn\'t either.', from: 'E + F' },
    young:    { t: 'A young hand', x: 'The card was copied nine years ago, neatly, by somebody in a hurry. I have seen that handwriting. I can\'t think where.', from: 'F' },
  },

  magnify: {
    'A.found': 'Straight letters. "Found." It doesn\'t say by whom. A tired clerk, or a careful one.',
    'A.bar': '"Struck." That isn\'t the doctor\'s word. The registry types what it is told.',
    'A.coat': 'LUND, in red thread, very small stitches. Somebody was proud of that coat.',
    'B.down': 'own', 'B.lamp': 'own', 'B.struck': 'own',
    'B.sign': 'A green smudge beside the name. She has washed her hands, and it has made no difference.',
    'C.down': 'crookC', 'C.lamp': 'crookC', 'C.struck': 'crookC',
    'C.sign': 'Her own hand, so light that the pen hardly took. A red thumb has held the page.',
    'D.edge': 'Kei has drawn round his own hand, to be certain. You can see the pencil.',
    'D.coat': '"Carefully", underlined. Kei has put that into a medical note. He must have wanted somebody to ask.',
    'E.hurt': 'The foreman, in pencil. "Cut, three times. Drying line." And under it: "Back already. Tough girl."',
    'E.red': 'Pencil. Somebody called Lund did the red batch in the daytime.',
    'E.shift': 'Punched by a machine. Lund in, Lund out. The machine doesn\'t look up.',
    'E.batch': 'Under it, the foreman has written: "Doesn\'t wash out. Tell the new girls."',
    'F.name': 'comma',
    'F.count': '"One." The same ink as the rest. Whoever wrote it believed it.',
    'F.marks': 'The photograph agrees. It is a tired face, and there isn\'t a scratch on it.',
    'F.copied': 'young',
    'G.step': 'Step three, counted from the bottom. The writing gets smaller every week.',
    'G.lamp': 'The twenty-third. The morning after I had stamped the keeper\'s file.',
    'G.later': 'Another hand. Round and friendly, and very easy to read.',
  },
  compare: [
    ['B.sign', 'E.batch', 'green'], ['B.sign', 'E.shift', 'green'], ['C.sign', 'E.red', 'Red. The day batch. That tells me where she was the day before.'],
    ['B.*', 'C.*', 'copy'],
    ['B.lamp', 'G.lamp', 'unlit'], ['C.lamp', 'G.lamp', 'unlit'],
    ['A.bar', 'D.edge', 'bar'], ['B.struck', 'D.edge', 'bar'], ['C.struck', 'D.edge', 'bar'], ['B.down', 'D.edge', 'bar'], ['C.down', 'D.edge', 'bar'],
    ['D.edge', 'G.step', 'step'], ['A.bar', 'G.step', 'step'], ['A.found', 'G.step', 'step'],
    ['A.coat', 'D.coat', 'coat'], ['B.struck', 'D.coat', 'coat'], ['C.struck', 'D.coat', 'coat'], ['A.bar', 'D.coat', 'coat'],
    ['A.coat', 'E.shift', 'two'], ['A.found', 'E.shift', 'two'], ['C.down', 'E.shift', 'two'], ['B.down', 'E.shift', 'two'], ['E.shift', 'F.count', 'two'],
    ['E.hurt', 'F.marks', 'marks'], ['E.hurt', 'F.count', 'marks'],
  ],
  rules: [
    { id: 'name', t: 'The court tries one person for each name in the registry.',
      hit: { A: 'One name, one accused. The rule doesn\'t say what to do when two people stand up.', F: 'One name. The rule begins and ends with this card. I would like to have a closer look at the card.' }, none: 'That rule is about names in the registry.' },
    { id: 'stairs', t: 'Faults on a staircase are repaired within a week of being reported.',
      hit: { G: 'reported' }, none: 'That rule is for staircases.' },
    { id: 'confess', t: 'A confession carries the time, and is read back to the person who made it.',
      hit: { B: 'Signed, with the time. She has read it herself, several times, I should think.', C: 'Signed, with the time. There is no mark that anybody read it back to her.' }, none: 'That rule is for confessions.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['', 'I have started to count. The cough takes two seconds. It has taken two seconds every time.'],
    ['hinata', 'One crime and two confessions! I have never felt so spoiled.', 'laugh'],
    ['hinata', 'The registry knows one Lund, and so does this court. Whichever of you it is, would you kindly both stand up.', 'smile'],
    ['akihito', 'There are two of them. I can count that far.', 'book'],
    ['hinata', 'Not according to the card.', 'smile'],
  ],

  witnesses: [
  { id: 'lund', pair: ['ada', 'ida'], photo: 'ida', plate: 'Witness one',
    goal: 'Where was each of them that night?',
    finale: { kind: 'last', who: 'ada', q: 'She would like it so much to be true.', lines: [['I went down there!', 'smile'], ['I struck him! It says so!', 'worried'], ['It was me! It can be me!', 'worried']], final: ['You were at work', 'with both arms', 'in the green dye'] },
    enter: [
      ['ada', 'Lund.', 'smile'],
      ['ida', 'Lund.', 'neutral'],
      ['', 'One photograph, and two people. The face in the photograph has no scars. One of these has three, and her hands are green. The other one\'s hands are red.'],
      ['hinata', 'Would the witness please speak one at a time.', 'laugh'],
    ],
    lines: [
      { id: 'adown', who: 'ada', t: 'I {went down} the lower stairs.', face: 'smile',
        press: [['me', 'What did you see there?'], ['ada', 'The porter. As clearly as I see you.', 'worried']],
        adds: { id: 'alamp', who: 'ada', t: 'The lamp {was lit}.', face: 'worried', press: [['me', 'You are certain of that?'], ['ada', 'It says so. I say so. I mean that I say so.', 'worried']] } },
      { id: 'idown', who: 'ida', t: 'I {went down} the lower stairs.', face: 'neutral',
        press: [['me', 'What did you see there?'], ['ida', 'Nothing.', 'neutral'], ['ida', 'The porter, I mean. It says the porter.', 'neutral']],
        adds: { id: 'icount', who: 'ida', t: 'I {counted the steps}.', face: 'neutral', press: [['me', 'How many?'], ['ida', 'Nineteen. The third from the bottom moves.', 'neutral'], ['ada', 'I was going to say that.', 'worried'], ['', 'She was not going to say that.']] } },
      { id: 'astruck', who: 'ada', t: 'I {struck him}, once.', face: 'smile',
        press: [['me', 'With what?'], ['ada', 'With this.', 'smile'], ['', 'She puts an iron bar on the rail. She thinks about it, and puts a kitchen knife next to it.'], ['me', 'Which of them?'], ['ada', 'Which one was it?', 'smile'], ['akihito', 'I\'ll take those.', 'shock']],
        again: [['me', 'With what?'], ['ada', 'They\'ve been taken away now. With one of those.', 'worried']],
        ask: { note: 'own', q: 'Where she typed it', flag: 'learned', talk: [
          ['me', 'Nobody wrote this one for you. You typed it yourself.'], ['ada', 'At the tram office. It\'s a coin a page.', 'smile'],
          ['me', 'It is very like your sister\'s.'], ['ada', 'They read hers out at the gate. I have a good memory.', 'smile'], ['ida', 'She has a terrible memory.', 'neutral']] } },
      { id: 'istruck', who: 'ida', t: 'I {struck him}, once.', face: 'neutral',
        press: [['me', 'With which hand?'], ['ida', 'It says once.', 'neutral'], ['me', 'That is not a hand, Miss Lund.']] },
      { id: 'aasleep', who: 'ada', t: 'My sister {was asleep}.', face: 'smile',
        press: [['me', 'How do you know?'], ['ada', 'I sleep in the day, and she sleeps at night. We have one permit between us. It can\'t be in two places, so one of us is always in bed.', 'smile']],
        ask: { note: 'comma', q: 'About the comma', flag: 'sisters', talk: [
          ['me', 'There is a scratch on your registry card. Between "Ada" and "Ida".'], ['ada', 'There used to be a comma there.', 'smile'], ['ida', 'There used to be two of us.', 'neutral'],
          ['hinata', 'The registry is not on trial.', 'neutral']] } },
      { id: 'iwork', who: 'ida', t: 'My sister {was at work}.', face: 'neutral',
        press: [['me', 'At the dye works.'], ['ida', 'From ten until six. She was. I mean, I was. I was at work.', 'shock'], ['ada', 'She was asleep.', 'worried'], ['', 'It is the first thing they have disagreed about.']],
        ask: { note: 'marks', q: 'About the scars', flag: 'scars', talk: [
          ['me', 'Lund was cut across the face in November. Lund was back at work the next morning.'], ['ada', 'I was in bed for two weeks.', 'worried'], ['ida', 'So I went in.', 'neutral'],
          ['me', 'Without the scars.'], ['ida', 'Nobody asked where they had gone.', 'smile'], ['ada', 'Then I went back, and nobody asked where they had come from.', 'smile'],
          ['', 'Nine years as one person. I had thought that it must have been difficult.']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. They look at each other. They breathe in at the same moment.'], ['ada', 'She didn\'t do it.', 'smile'], ['ida', 'She didn\'t do it.', 'neutral'],
        ['', 'It is the only sentence today that neither of them has learned from a paper.']] },
      { talk: [['', 'I say nothing. They are better at waiting than I am. One of them has always been waiting for the other to come home.']] },
    ],
    objections: [
      { id: 'notada', line: 'adown', with: ['E', 'green'], show: 'E',
        rebut: { talk: [['hinata', 'That card says "Lund". It could be either of them. That is the beauty of it.', 'smile']],
          answers: [['Then ask the foreman.'], ['The batch was green. Look at her hands.', true], ['Ada looks like the hard-working one.']] },
        talk: [['me', 'Lund was on the night shift, from ten until six. The batch was green.'],
          ['me', 'It is on your hands, Miss Lund. It is on your confession too, right next to your name.'],
          ['ada', 'It doesn\'t wash out.', 'worried'], ['ida', 'I told you to wear the gloves.', 'neutral']],
        becomes: { id: 'adown', who: 'ada', t: 'I {was at work}.', face: 'worried', press: [['ada', 'I had both arms in the green. Up to here.', 'worried']] } },
      { id: 'notada', line: 'alamp', with: ['G', 'unlit'], show: 'G',
        rebut: { talk: [['hinata', 'A detail! People remember all sorts of lamps.', 'laugh']],
          answers: [['Then the lamp must have been on.'], ['Perhaps she had brought a lantern.'], ['She isn\'t remembering. Her sister\'s paper says exactly the same.', true]] },
        talk: [['me', 'The lamp on those stairs has been off since the twenty-third.'], ['me', 'You didn\'t see his face, Miss Lund. Nobody could have seen anything.'],
          ['ada', 'But it says that it was lit.', 'worried'], ['me', 'It does. That is how I know where you got it from.']],
        becomes: { id: 'alamp', who: 'ada', t: 'It {says} that it was lit.', face: 'worried', press: [['ada', 'I learned it the way it was. I didn\'t know that some of it was wrong.', 'worried']] } },
      { id: 'notada', line: 'astruck', with: ['B', 'C', 'copy'], show: 'B',
        rebut: { talk: [['hinata', 'But they are twins! They have said the same things all their lives.', 'laugh']],
          answers: [['At the same time, perhaps. This one is two hours late.', true], ['Not these two.'], ['Then they should take up singing.']] },
        talk: [['me', 'Your sister signed at a quarter past nine. You signed at twenty to twelve. The same words, in the same order.'],
          ['ada', 'We\'re twins.', 'smile'], ['me', 'Nobody is that much of a twin.']] },
    ],
    both: [
      { id: 'two', line: 'iwork', also: 'aasleep', flag: 'twolunds', papers: ['A', 'B', 'C', 'coat', 'E'], reasons: ['F', 'comma', 'marks'], whole: ['two'], show: ['A', 'F'],
        rebut: { talk: [['hinata', 'The registry has one Lund. I can only try what the registry has.', 'neutral']],
          answers: [['Then try her twice.'], ['The registry has one card. It used to have a comma on it.', true], ['Then the registry is lying.']] },
        talk: [['me', 'Lund was at the dye works from ten until six. Lund was at the foot of the stairs at two. Both of those are true.'],
          ['me', 'There are two of them. Somebody copied a card in a hurry.'], ['hinata', 'I should be very careful with that thought, examiner.', 'neutral'],
          ['akihito', 'I should write it on the wall.', 'shy']] },
    ],
    soft: [
      { line: 'adown', with: ['marks'], talk: [['me', 'The registry says that Lund has no scars.'], ['ada', 'Then I can\'t be Lund.', 'smile'], ['', 'She says it as if she had waited years for somebody to notice. It tells me that there are two of them. It doesn\'t tell me where either of them was.']] },
      { line: 'idown', with: ['G', 'unlit'], talk: [['ida', 'It was dark. I know that it was dark.', 'shock'], ['', 'Her hands have closed over each other before she has finished saying it. Her own paper says that the lamp was lit.']] },
      { line: 'idown', with: ['E', 'green'], talk: [['ida', 'That\'s our card. We only have the one.', 'neutral'], ['', 'The batch was green. She puts her hands behind her back. They are red, from the day before.']] },
      { line: 'istruck', with: ['D', 'bar', 'step'], talk: [['ida', 'A straight edge?', 'shock'], ['', 'She thinks about it, and then she looks at her sister, and stops thinking about it. Not here. Not with Ada next to her.']] },
      { line: 'astruck', with: ['D', 'bar', 'step'], talk: [['ada', 'A straight edge? I can get something with a straight edge.', 'smile'], ['', 'I believe her.']] },
      { line: 'iwork', with: ['E', 'green'], talk: [['ida', 'Yes. That\'s what I said.', 'neutral'], ['', 'It isn\'t much of an objection if she agrees with it.']] },
    ],
    needs: ['notada'], breaks: ['ada', 'shock'],
    broken: [
      ['ada', 'They read it out at the gate. I learned it on the tram. I was so afraid that I\'d get a word wrong.', 'worried'],
      ['ada', 'You only need one of us. You have only ever needed one of us. It can be me.', 'smile'],
      ['ida', 'Go home, Ada.', 'smile'],
      ['ada', 'She can\'t sleep without a light on. Did you know that? It isn\'t in the file.', 'worried'],
      ['', 'I have proved that one sister is innocent. It has taken me until now to see what that does to the other one.'],
    ],
    leave: [['ada', 'Can I stay? I\'d like to stand next to her.', 'smile'], ['hinata', 'What a charming pair of... what a charming witness.', 'smile']],
  },
  { id: 'mizuki', plate: 'Witness two',
    goal: 'What really hit the porter?',
    finale: { kind: 'word', q: 'He came down those stairs in the dark. What had somebody turned off, to save coal?', a: 'LAMP' },
    call: [
      ['akihito', 'I rang the stacks all morning. Nobody picks up. So I went down there, and I\'d like to call the Archivist.', 'book'],
      ['hinata', 'The stacks don\'t testify.', 'neutral'],
      ['akihito', 'Somebody found him. The charge sheet doesn\'t say who. I thought that was shy of it.', 'book'],
    ],
    enter: [
      ['mizuki', 'It is warmer up here than I remember.', 'neutral'],
      ['mizuki', 'Is that the left shoe? Then I am in the right place.', 'smile', 'mizuki+'],
      ['mizuki', 'I would rather not have been fetched.', 'worried', 'mizuki-'],
      ['', 'Nobody had asked.'],
    ],
    lesson: { t: 'Another question', x: ['The Archivist never lies, and never answers what was asked.', 'Grab an answer. Then <b>show</b> the paper or note that it really belongs to.'] },
    quiet: true,
    nothing: [['mizuki', 'That is a very nice paper.', 'neutral']],
    lines: [
      { id: 'cot', asked: 'Where were you at two o\'clock?', t: 'There is {a cot} down there.', face: 'neutral',
        press: [['me', 'I asked where you were.'], ['mizuki', 'It is not a good cot.', 'neutral'], ['', 'On the lower level, then. At two in the morning, and not asleep.']],
        ask: { note: 'young', q: 'Who copied the card', flag: 'forty', talk: [
          ['me', 'The Lunds\' card was copied out nine years ago. Do you know who did it?'], ['mizuki', 'A junior clerk, in the first week. They were given forty of them, and told to finish before lunch.', 'worried'],
          ['me', 'Is there a name?'], ['mizuki', 'It is a very good hand. One can hear it. It has hardly changed.', 'uneasy'], ['', 'I have stopped writing. I don\'t know when.']] } },
      { id: 'slow', asked: 'Did you hear a blow?', t: 'He always took the stairs {slowly}.', face: 'neutral',
        press: [['me', 'Did you hear him fall?'], ['mizuki', 'One reports a thing, and then one reports it again. In the end the reporting is all that one hears.', 'worried']] },
      { id: 'warm', asked: 'Did you see anybody?', t: 'It was {still warm}.', face: 'worried',
        press: [['me', 'What was?'], ['mizuki', 'People ought to keep their coats. It is the thirtieth of January.', 'neutral']] },
      { id: 'hand', asked: 'Who turned off the lamp?', t: 'It is {a friendly hand}.', face: 'neutral',
        press: [['me', 'Whose?'], ['mizuki', 'Round, and light. One can feel it on the paper. One is always glad of a note like that, until somebody reads it out.', 'neutral'], ['', 'The Prosecutor is looking at the ceiling.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. The Archivist says nothing too, and she is much better at it.'], ['mizuki', 'He said something. At the end. He said it twice.', 'uneasy'], ['', 'I wait for the rest. That was the rest.']] },
      { talk: [['', 'I say nothing. It isn\'t a contest, and I am losing it.']] },
    ],
    shows: [
      { id: 'step', line: 'slow', with: ['G', 'step', 'reported'], show: 'G',
        rebut: { talk: [['hinata', 'So the stairs did it? And the iron bar only came along for the walk?', 'laugh']],
          answers: [['Nobody takes an iron bar for a walk.'], ['Perhaps he was struck with the stairs.'], ['A bar is round. The doctor found a straight edge, as wide as a hand.', true]] },
        talk: [['me', 'Step three, counted from the bottom. The edge is broken. You reported it four times.'], ['mizuki', 'Five. The fifth time, there was nobody left to hand it to.', 'worried'],
          ['me', 'He wasn\'t struck. He came down in the dark, and he fell.'], ['hinata', 'A step. You are accusing a step.', 'neutral']] },
      { id: 'coatw', line: 'warm', with: ['A', 'D', 'coat'], show: 'D', free: true, flag: 'saw',
        talk: [['me', 'There was a coat under his head. Folded, carefully.'], ['mizuki', 'She took it off. Down there, in January.', 'neutral'], ['me', 'She?'], ['mizuki', 'It is a manner of speaking.', 'worried'], ['hinata', 'Strike that. The witness is a filing cabinet.', 'neutral']] },
      { id: 'lampw', line: 'hand', with: ['G', 'unlit'], show: 'G', free: true, flag: 'order',
        talk: [['me', '"Lamp off. Saves coal." And underneath it, "Later".'], ['mizuki', 'It was thought that somebody might see the light.', 'neutral', '!where'],
          ['mizuki', 'Somebody had remarked on it. In this room, last week.', 'uneasy', 'where'], ['', 'I had remarked on it. In this room, last week.', null, 'where'],
          ['', 'The Prosecutor doesn\'t object. It is the first time today.']] },
    ],
    needs: ['step'], breaks: ['mizuki', 'uneasy'],
    broken: [
      ['mizuki', 'I heard him. Sixteen, one after the other. And then three at once.', 'uneasy'],
      ['mizuki', 'He said, the lamp. He said it twice. Somebody ought to write that down.', 'uneasy'],
      ['mizuki', 'I am usually the one who writes things down.', 'worried'],
      ['', 'Her hands go up, as if somebody had shouted. The right glove is white, and black to the second knuckle.'],
      ['hinata', 'The stacks are open at all hours. There is nothing strange about a clerk at a desk.', 'neutral'],
    ],
    fork: {
      press: { t: 'Ask what the work was.', flag: 'exposed', talk: [['me', 'You were working, at two in the morning. On what?'], ['mizuki', 'Copies.', 'worried'], ['hinata', 'Thank you. That will be all. That will be quite all.', 'neutral'],
        ['', 'I have the feeling that I have just pointed at somebody in the dark.']] },
      wait: { t: 'Say nothing.', flag: 'trust', talk: [['', 'I look at her hand. Then I look at something else, for as long as I can.'], ['mizuki', 'There is a key on that machine that wants mending.', 'neutral'], ['mizuki', 'I keep leaving it.', 'uneasy'],
        ['', 'It is said to the room. It is meant for me.'], ['mizuki', 'You didn\'t ask about the cloth, either.', 'smile', 'mizuki_unasked']] },
    },
    leave: [['mizuki', 'One ought to hold on to the rail.', 'neutral'], ['hinata', 'Somebody will see you down.', 'smile']],
  },
  { id: 'ida', plate: 'Witness three',
    goal: 'Which words in her confession aren\'t hers?',
    finale: { kind: 'who', q: 'Somebody folded a coat, and put it under his head, and stayed. Who?', of: 'ada mizuki ida nobody', a: 'ida', no: 'No. It wasn\'t their coat.', after: [['me', 'You didn\'t lose your coat down there, Miss Lund. You gave it to him.']] },
    enter: [
      ['', 'They ask Ada to sit down. It takes two of them.'],
      ['ida', 'I\'d like to say it now. I know it by heart.', 'neutral'],
      ['hinata', 'What a refreshing witness.', 'smile'],
    ],
    lines: [
      { id: 'paper', t: 'It\'s {all in the paper}.', face: 'neutral',
        press: [['me', 'I would rather hear it from you.'], ['ida', 'They said that the paper would be better at it.', 'smile']],
        ask: { note: 'crookC', q: 'What she told them first', flag: 'real', talk: [
          ['me', 'Somebody else typed this. What did you tell them, before it was typed?'], ['ida', 'About the noise. Behind the wall. Somebody was typing, at two in the morning.', 'neutral'],
          ['ida', 'It limped. Tack, tack, tack... tock.', 'neutral', 'limp'], ['me', 'That isn\'t in here.'], ['ida', 'No. They said that it would only confuse people.', 'neutral'], ['hinata', 'It has confused me already!', 'laugh']] } },
      { id: 'lamp', t: 'The {lamp was lit}.', face: 'neutral',
        press: [['me', 'Where does it hang?'], ['ida', 'From the... it hangs from the ceiling.', 'shock'], ['', 'As lamps do. She has never seen it.']] },
      { id: 'struck', t: 'I {struck him}, once.', face: 'neutral',
        press: [['me', 'Show me how.'], ['ida', 'He had a flask with him. It rolled all the way down to me.', 'shock'], ['', 'That isn\'t in the paper. I should be careful with this one.']],
        again: [['me', 'You were standing over him.'], ['ida', 'I was sitting. I was sitting next to him.', 'shock'], ['', 'Someone in the gallery says "shame". It isn\'t meant for her.']], againCosts: true },
      { id: 'alone', t: 'I {was alone}.', face: 'neutral',
        press: [['me', 'The whole time?'], ['ida', 'Until he came. And then for a little while I wasn\'t. And then I was again.', 'smile']],
        ask: { note: 'coat', q: 'Why she left her coat', flag: 'coatleft', talk: [['me', 'It was January, and you left your coat.'], ['ida', 'He was the one lying down.', 'smile']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. She looks for her sister in the gallery, and finds her.'], ['ida', 'What happens to her, if it\'s me?', 'neutral'], ['', 'Nobody answers. She nods, as if somebody had.']] },
      { talk: [['', 'I say nothing. Somewhere under the floor it is quiet, too.']] },
    ],
    objections: [
      { id: 'lit', line: 'lamp', with: ['G', 'unlit'], show: 'G',
        rebut: { talk: [['hinata', 'We have done the lamp. One sister has been excused already, because of that lamp.', 'neutral']],
          answers: [['It is a very important lamp.'], ['Ida was there. She knows that it was dark. So who wrote this sentence?', true], ['Then excuse this one, too.']] },
        talk: [['me', 'The lamp has been off since the twenty-third. You went down in the dark, Miss Lund. You had to count.'],
          ['me', 'You know that this sentence is wrong. You signed it. You didn\'t write it.'], ['ida', 'They said that it didn\'t matter. They said it was only a lamp.', 'shock']],
        becomes: { id: 'lamp', t: 'It was {dark}.', face: 'neutral', press: [['ida', 'There was a line of light under a door. Then somebody put that out, too.', 'neutral']] } },
      { id: 'blow', line: 'struck', with: ['D', 'G', 'bar', 'step', 'reported'], show: 'D',
        rebut: { talk: [['hinata', 'Then she pushed him. It is all the same to poor Wenk.', 'smile']],
          answers: [['She isn\'t strong enough.'], ['And then folded her coat under his head?', true], ['Everybody gets pushed sometimes.']] },
        talk: [['me', 'The doctor found a straight edge, as wide as a hand. An iron bar is round.'], ['me', 'You didn\'t strike him, Miss Lund. Step three did.'], ['ida', 'I heard it.', 'shock']],
        becomes: { id: 'struck', t: 'I {heard him fall}.', face: 'shock', press: [['ida', 'It takes longer than you\'d think.', 'neutral']] } },
    ],
    needs: ['lit', 'blow'], breaks: ['ida', 'shock'],
    broken: [
      ['ida', 'I came for our card. I wanted to put the comma back.', 'neutral'],
      ['ida', 'The drawer was stuck. That is what the bar was for.', 'neutral'],
      ['ida', 'He called out. "Who\'s there?" And I didn\'t say. If I had said something, he\'d have stopped to listen.', 'shock'],
      ['ida', 'He said, the lamp. He said it twice. I stayed until he had finished.', 'smile'],
      ['adaway', 'I told you to say that you were asleep.'],
    ],
    leave: [['ida', 'Is it time for the stamp now?', 'smile'], ['hinata', 'Very nearly.', 'smile']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'pair', people: 'hinata ada ida mizuki akihito', q: 'Who killed the porter?',
    open: [['hinata', 'Two Lunds, one Defender, and a filing cabinet. Do speak up!', 'laugh'], ['mizuki', 'One does have a name.', 'neutral']],
    lines: [
      { id: 'canbe', who: 'ada', t: 'It can still {be me}.', face: 'smile', press: [['ada', 'I have time. I\'m not at work until ten.', 'smile']] },
      { id: 'asked', who: 'ida', t: 'He {asked for the lamp}.', face: 'neutral', press: [['ida', 'Twice. I said that it was coming.', 'shock']] },
      { id: 'never', who: 'hinata', t: 'But that lamp {has never worked}.', face: 'smile', press: [['hinata', 'It is an old building. A great deal of it is decorative.', 'smile']] },
      { id: 'rail', who: 'mizuki', t: 'One ought to {hold on to the rail}.', face: 'worried', press: [['mizuki', 'It has come off. It was reported in the autumn.', 'worried']] },
      { id: 'stairs', who: 'akihito', t: 'What if it was {the staircase}?', face: 'book', press: [['akihito', 'I know how it sounds. I have said sillier things in here, and been right.', 'book']] },
    ],
    object: [{ id: 'dlamp', line: 'never', with: ['G', 'unlit'], show: 'G',
      talk: [['me', 'It worked until the twenty-third. Then somebody turned it off, to save coal. It is in the repairs, in a very friendly hand.'], ['hinata', 'How well you read.', 'neutral']],
      becomes: { id: 'never', who: 'hinata', t: 'Then it {was turned off}. It happens.', face: 'neutral', press: [['hinata', 'One turns things off. One can\'t have everything on.', 'neutral']] } }],
    agree: [{ id: 'dstep', line: 'stairs', with: ['G', 'step', 'reported', 'bar', 'D'], show: 'G', free: true,
      talk: [['me', 'Step three. The edge is broken, and it is as wide as the wound. It had been reported four times.'], ['hinata', 'We can\'t sentence a staircase.', 'smile'], ['akihito', 'We have never tried.', 'book']] }],
    end: [['ida', 'Then it wasn\'t anybody.', 'neutral'], ['ada', 'Then it wasn\'t you.', 'smile'], ['', 'They say it to each other. The rest of us might as well not be here.']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '22:00', scene: 'dyeworks', who: 'ada', face: 'smile', t: 'Ada goes to work. The batch is green.' },
      { at: 'Before two', scene: 'stacks', who: 'ida', face: 'neutral', gap: true, t: 'Ida goes down to the old cards. She wants to put a comma back.' },
      { at: 'Two o\'clock', scene: 'stairs', t: 'The porter has heard something. He comes down to look.' },
      { at: '02:10', scene: 'stairs', who: 'mizuki', face: 'uneasy', gap: true, t: 'It is dark. The Archivist hears him fall over step three.' },
      { at: 'After that', scene: 'stairs', who: 'ida', face: 'shock', gap: true, t: 'Ida folds her coat under his head, and stays with him.' },
      { at: 'In the morning', scene: 'tram', who: 'ada', face: 'worried', t: 'They type Ida a confession. Ada learns it by heart.' },
    ],
    wrong: [
      { scene: 'stairs', who: 'ida', face: 'neutral', t: 'Ida strikes him once, with an iron bar.' },
      { scene: 'tram', who: 'ada', face: 'smile', t: 'Ada leaves work early, and goes down the stairs.' },
      { scene: 'stairs', t: 'The lamp is lit, and the porter sees a face.' },
    ],
    end: [['', 'It is a long night, and nobody in it has struck anybody.'], ['', 'There is one name on the file. I put it down so that both of them can see it.']],
  },

  closing: {
    none: [['hinata', 'Two confessions, and not one awkward question. You do spoil me.', 'laugh']],
    some: [['hinata', 'Well! We know rather less than we did this morning. I call that balance.', 'smile']],
    all:  [['hinata', 'A step.', 'weary'], ['hinata', 'Somebody will ask why the lamp was out. And then they will ask who put it out. And after that, {name}, nobody in this city sleeps at all.', 'weary']],
    always: [
      ['hinata', 'You remarked on the light on those stairs, last week. So I had it turned off. I thought that you would be pleased.', 'neutral', 'where'],
      ['', 'It is said kindly. I think it is even meant kindly.', null, 'where'],
      ['akihito', 'There is one name on that file, and there are two people under it. Whatever you put on it, you put on both of them.', 'neutral'],
      ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Lund found guilty', lead: `Ada Ida Lund, a dyer, was today found guilty of the death of Mr. Gustav Wenk, night porter. The Court is satisfied that it was her.`,
      more: 'The accused was heard to say "I" twice.',
      side: [['Stairs', 'The lower stairs are closed to persons who fall.'], ['Situations vacant', 'Night porter. Must not whistle.']] },
    notguilty: { head: 'Porter dies of staircase', lead: `The Court finds that the staircase acted alone. Ada Ida Lund, a dyer, was released today, and left the building twice. Examiner {misname} signed the file.`,
      more: 'The staircase has been spoken to.',
      side: [['Lighting', 'The lamp on the lower stairs is lit. It was never out.'], ['Situations vacant', 'Night porter. Must not whistle.']] },
    pending: { head: 'Stairs to be avoided', lead: `Residents are advised to remain on the floor that they are on until further notice.`,
      more: 'Those who are between two floors should decide.',
      side: [['Coal', 'Half a sack. See last week, when it was one sack, and always had been.'], ['Found', 'Two gloves. They turn out to be a pair.']] },
  },

  /* `sheet` puts one paper on the table. `choose` puts a decision after the talk. */
  evening: {
    guilty: [
      { scene: 'cells', talk: [['', 'The sentence is for one person. The registry was quite clear about that. The guard has one pair of handcuffs, and would like to go home.'],
          ['ada', 'It\'s me.', 'smile'], ['ida', 'It\'s me.', 'neutral'], ['', 'He looks at them, and then he looks at me. "Which one is it?"']],
        choose: [
          { t: 'Ada', x: 'She says that she can do it.', flag: 'sentada', talk: [['ada', 'Good.', 'smile'], ['', 'She holds out her hands before he has found the key. She has been practicing.'], ['ida', 'No. No, that isn\'t... that isn\'t what happened.', 'shock']] },
          { t: 'Ida', x: 'She was there.', flag: 'sentida', talk: [['ida', 'Yes.', 'neutral'], ['ada', 'She needs a light. At night. Somebody has to write that down.', 'worried'], ['', 'There is no line for it on the form. The guard writes it on his hand.']] },
          { t: 'Refuse to choose', x: 'That is not mine to say.', flag: 'turns', talk: [['hinata', 'Oh, but then I have an idea!', 'laugh'], ['hinata', 'They can take turns. One week each. The registry will see one Lund in a cell and one Lund at work, exactly as it should be.', 'smile'], ['', 'Everybody agrees that it is a very good idea.']] }] },
      { paper: 'guilty' },
      { scene: 'office', talk: [['', 'An envelope. Fifteen coins, and a slip that says BONUS. Somebody has counted them twice.']] },
      { scene: 'dyeworks', talk: [
        ['ida', 'There is a Lund on nights, and a Lund on days. I do both of them now. Nobody has noticed.', 'neutral', 'sentada'], ['ida', 'I drew the scars on, with a pencil. Then I saw that nobody was looking, and I kept them on anyway.', 'neutral', 'sentada scars'], ['ida', 'I leave the light on for her. I know that it doesn\'t work like that.', 'smile', 'sentada'],
        ['ada', 'They let her have a light. I asked for eleven things. They said yes to the light.', 'smile', 'sentida'], ['ada', 'I don\'t know what to do with the nights. They were always mine to work.', 'worried', 'sentida'],
        ['ada', 'She went in on Monday, and I came out. We pass each other on the stairs.', 'smile', 'turns'], ['ada', 'It is four seconds, if we are both slow.', 'smile', 'turns'], ['', 'I know which stairs she means.', null, 'turns']] },
      { when: 'exposed', scene: 'stacks', talk: [['mizuki', 'There is a drawer down here that closes by itself.', 'neutral'], ['', 'Her right hand is bandaged. It is holding a pencil all the same.']] },
      { scene: 'office', talk: [['hinata', 'You look as if you had carried them there yourself.', 'smile'], ['hinata', 'The step has been repaired, by the way. It turned out to be quite simple.', 'neutral']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { when: 'comma', sheet: 'F', talk: [['', 'The registry card is still on my desk. The scratch is exactly as wide as a comma.'], ['', 'I have a pen. The ink is very nearly the right color.']],
        choose: [
          { t: 'Put the comma back', x: 'Nobody would ever know.', flag: 'mended', fill: ',', talk: [['', 'It is the first document I have ever falsified.'], ['', 'It is also the first one that is right.']] },
          { t: 'Leave it as it is', x: 'I examine papers. I don\'t write them.', flag: 'left', talk: [['', 'I put the card back into the file, the way I found it. It is a perfectly good card. It has only got one mistake in it.']] }] },
      { scene: 'tram', talk: [['', 'On Sunday I see them in Cooper Street. Both of them, on the same side of the road, at the same time of day.'],
        ['ada', 'We have never been anywhere together. We didn\'t know where to go.', 'smile'], ['ida', 'So we\'re going everywhere.', 'smile'],
        ['', 'They have a slate each. They keep taking them out, to look at the names.', null, 'mended'], ['', 'They share one ticket. One of them gets off a stop early, before the inspector gets on.', null, '!mended']] },
      { when: 'exposed', scene: 'stacks', talk: [['mizuki', 'There is a drawer down here that closes by itself.', 'neutral'], ['', 'Her right hand is bandaged. It is holding a pencil all the same.']] },
      { when: 'trust', scene: 'stacks', talk: [['mizuki', 'They have lit the lamp again. I am told that one can see a great deal from down here now. I don\'t think that was considered.', 'worried']] },
      { scene: 'office', talk: [['hinata', 'I have had the step repaired. You could simply have asked me, you know.', 'smile'], ['hinata', 'Two Lunds! Do you know how many of us there will be, if everybody goes and looks at their card?', 'neutral'],
        ['', 'I watch the door until it has closed. When I look again, there is somebody else in it.'], ['akihito', 'You read it.', 'neutral'], ['akihito', 'Good night, examiner.', 'warm'], ['', 'It is the first time that the Defender has called me anything.']] },
    ],
    pending: [
      { paper: 'pending' },
      { days: 2, label: 'Two days later' },
      { scene: 'stacks', talk: [['me', 'Lund. Pending. Where are they?'], ['mizuki', 'One is under L, and one is under A. There is one under I, which was a mistake, or a comma.', 'neutral'], ['me', 'I mean in the cells.'],
        ['mizuki', 'They count the cells at six, and they count the gate at six. It isn\'t the same person who counts.', 'worried'], ['', 'Her right hand is bandaged. "A drawer," she says, before I have asked.', null, 'exposed']] },
      { scene: 'cells', talk: [['', 'There is one cell for Lund. There is nobody in it.'], ['', 'The cell list says: one Lund, present. The gate list says: one Lund, gone out. Both of them are signed. Both of them are true.'],
        ['', 'It is the kind of door that sticks. You have to lift it. I try my key in it, and it turns.', null, 'pending1'], ['', 'There is a green thumbprint on the lock. Next to it there is a red one.']] },
      { scene: 'office', talk: [['hinata', 'One of our pending files has walked out. Twice!', 'laugh'], ['hinata', 'I do hope that nobody has lent them a key.', 'neutral', 'pending1'], ['hinata', 'Coffee?', 'smile']] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is closed.',
  /* this day ends with a sheet of paper under the door */
  ending: 'forty',
  after: [
    ['', 'When I look up, there is another sheet in the room. Somebody has pushed it under my door.'],
    ['*', 'sheet'],
    ['', 'It is only one letter. Every one of them leans to the right.'],
    ['', 'I count them. I don\'t know why I count them.'],
    ['', 'Forty.'],
    ['', 'Forty cards, before lunch, in a very good hand.', null, 'forty'],
    ['', 'My hands have gone cold, and I don\'t know why that is, either.'],
  ],
});
