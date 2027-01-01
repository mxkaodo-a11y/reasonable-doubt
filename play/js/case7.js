/* CASE SEVEN: THE COURT ITSELF. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED
     Fifteen years ago   The war comes over the bridge. Hinata is fourteen. His mother hums, so that they know where she is.
     Nine years ago      The coal, the forty names, and the fire. See js/case6.js.
     Eight years ago     The order to the canteen. See js/case4.js.
     Seven years ago     The Judge has a cough, and is tired of saying the same three sentences every day. The clerk, Hinata, records them. Three tapes:
                         "Open", "Again", "Over". At the end of the third he forgets to switch the machine off, and one can hear him humming.
     Six years ago       27 February: the last order. "The court goes on until I say otherwise."
                         3 March, a Sunday: the Judge dies in his chair, of a cold, over the list for Monday.
                         4 March: Kei is told to write that he is resting. There are three cases, and two hundred people are standing up.
                         Hinata presses the button, so that they can sit down. He was going to tell them at lunch.
                         6 March: Syuri sews the curtain shut. At the bottom, twice.
     Every day since     Chiyo sends up a cup of tea at ten. It comes back full.

   The way out         An order stands until the one who gave it says otherwise. On the third tape the Judge says: "Questioning is over."

   New here:  the Judge is a witness, and only ever says TAPES
              `seats`    the Prosecutor is in the dock, and nobody is in his place
              `gifts`    whoever has been treated well comes by in the morning, and has brought something
              `sums`     flags that are worked out when the stamp comes down
              `endings`  four of them. A step of an evening sets the `flag`, and the last page says its name */
const KEY7 = { when: 'keyready', scene: 'stairs', talk: [['', 'It is late. On my way out I pass the lower stairs. There is a line of light at the bottom, under a door, and somebody is typing.'], ['', 'It limps.']],
  choose: [
    { t: 'Go down', x: 'Nineteen steps. The third one has been mended.', flag: 'crookedkey', talk: [['', 'I don\'t try to be quiet. The left shoe has never been able to.']] },
    { t: 'Go home', x: 'It has been a long day.', flag: 'wenthome', talk: [['', 'I stand there for a moment longer. Then I go up again, and out, and shut the door behind me so that it doesn\'t bang.']] }] };
const KEYEND7 = [
  { when: 'crookedkey', scene: 'stacks', talk: [
    ['mizuki', 'You are the one with the left shoe.', 'smile'],
    ['', 'There is a second chair at the table. It has no dust on it. I think that she has been wiping it for some time.'],
    ['mizuki', 'There are four hundred and six. I have kept a carbon of every one of them, as it was before it was made tidy.', 'neutral'],
    ['mizuki', 'I thought that one might type them again. As they were.', 'smile'],
    ['mizuki', 'Would you turn round, please? Only for a moment.', 'neutral']] },
  { when: 'crookedkey', scene: 'key', talk: [
    ['', 'I look at the wall. Behind me there is the sound of a knot, and then of some cloth being folded, and put down on a table.'],
    ['mizukiback', 'You may look, now. I would like to.'],
    ['', 'We begin with the baker. She reads, and I type. "The bakery was dark. I saw one candle." Every "e" leans to the right.'],
    ['me', 'I could bend it straight.'], ['mizukiback', 'No. Now it means that it is true.']] },
  { when: 'crookedkey', flag: 'end_key', paper: 'key' },
  { when: 'crookedkey !guilty4', scene: 'doorstep', talk: [['takahashi', 'I\'ve got four hundred and six letters. By hand! It\'s the best day of my life.', 'smile'], ['', 'He has polished his shoes for it.']] },
  { when: 'crookedkey', scene: 'atelier', talk: [['syuri', 'Somebody has written to me. I can read nearly all of it.', 'warm'], ['syuri', '"I... saw... a... candle."', 'quiet'], ['syuri', 'That\'s mine! I said that!', 'warm']] },
  { when: 'crookedkey', scene: 'cells', talk: [['', 'Nobody has given an order. But the guards have had a letter as well. They read it twice, and then they look at the keys in their hands, as if they had only just noticed what those are for.']] },
];
const GOAT7 = when => [
  { when, flag: 'end_goat', paper: 'goat' },
  { when, scene: 'office', talk: [
    ['', 'Six in the morning. The radiator knocks twice, like somebody who would rather not come in.'],
    ['', 'Somebody is sitting at my desk. They are very young. They have laid their pencils in a row.'],
    ['hinata', 'There you are. Sit, sit! I am Hinata, I prosecute. I brought coffee.', 'smile'],
    ['', 'They are looking at the hook. There is a coat on it. It is a good deal too large for them. "Whose is that?"'],
    ['hinata', 'The last examiner\'s. Left in such a hurry!', 'laugh'],
    ['akihito', 'Does this one read?', 'grave'],
    ['', 'I am standing behind the door. Nobody has looked there. I haven\'t been on any list since yesterday.'],
    ['', 'I have left something in the lining. I had all night to think about what it was going to be.']],
    choose: [
      { t: '"Read the file first."', x: 'Four words.', flag: 'left_read', talk: [['', 'They have put a hand into the pocket, to see what is in there. Their fingers stop.']] },
      { t: '"Look at the e."', x: 'Four words, if one counts it.', flag: 'left_e', talk: [['', 'They have put a hand into the pocket, to see what is in there. Their fingers stop.']] },
      { t: '"I am still here."', x: 'Four words.', flag: 'left_here', talk: [['', 'They have put a hand into the pocket, to see what is in there. Then they turn round, and look at the door.']] }] },
];

CASES.push({
  title: 'The Court Itself', accused: 'The Court', day: 'last', date: 62, dock: 'hinata', seats: { hinata: 'dock' }, last: true,
  before: ['notguilty1', 'upstairs', 'unread', 'cloth', 'margin', 'notguilty2', 'warm', 'notguilty3', 'mended', 'trust', 'notguilty4', 'named', 'curtain', 'askedjudge', 'leftcard', 'notguilty5', 'robe', 'coatsent', 'notguilty6', 'stood', 'kei_notebook'],
  begins: 'as if you had let everybody go',

  /* worked out when the stamp comes down */
  sums: {
    /* at least two of the three have told the truth */
    proof: () => Object.keys(G.broke).length >= 2,
    /* somebody who has seen the crooked letter in every case, and has kept quiet about her each time */
    keyready: () => !!G.flags.trust && !!G.flags.spared7 && [['crookB', 'crookD', 'same'], ['crookF'], ['crookC', 'copy'], ['crookS', 'crookG'], ['struck'], ['crookT', 'begins'], ['crook7']].every(l => l.some(n => G.flags[n])),
  },

  morning: {
    calendar: { from: 54, days: 7, label: 'A week later' },
    prologue: { kind: 'yesterday', steps: [
      { scene: 'verdict', talk: [
        ['', 'I did go up, that night. The courtroom was dark, except for the small light above the speaker.'],
        ['', 'The Prosecutor was sitting in the front row of the gallery, with his hat on his knees.'],
        ['hinata', 'Oh! I was only listening.', 'shy'],
        ['', 'He didn\'t seem to be surprised. He moved over.'],
        ['judge', TAPES.open],
        ['hinata', 'It is the first word. Can you hear it? It is wearing out.', 'weary'],
        ['', 'I sat there with him until the tape had come to an end.']],
        choose: [
          { t: 'Ask him how long', x: 'I think that I know.', flag: 'howlong', talk: [['hinata', 'It will be six years on the third.', 'weary'], ['', 'He said it as one says how old a child is.']] },
          { t: 'Put a hand on his shoulder', x: 'It is late.', flag: 'handon', talk: [['', 'He was very cold. He didn\'t move away. "Thank you," he said, but he said it to the speaker.']] },
          { t: 'Go home', x: 'There is nothing that I could say.', flag: 'leftthere', talk: [['hinata', 'Good night, {name}. Do mind the step.', 'smile']] }] },
      { days: { from: 61, days: 1, label: 'The third of March' } }] },
    before: [
      ['', 'I haven\'t slept. I have written something. It is one sentence long, and it has taken me a week.'],
      ['', 'There were three loaves on my step. One of them had a face on it. I think that it was meant to be me.', null, 'notguilty1'],
      ['', 'The lamp on the Point was lit this morning, in broad daylight. It went out, and on again, and out. I believe that somebody was waving.', null, 'notguilty2'],
      ['', 'Three books have been returned to the reading room. Akihito has told me twice.', null, 'notguilty6'],
      ['', 'Akihito has said good morning to me. It was the first thing that he has said to me since then.', null, 'guilty6'],
    ],
    after: [
      ['akihito', '"The Court of Closure has gone on for six years without anybody in it."', 'shock'],
      ['akihito', 'You can\'t try a court. Where would you do it?', 'book'],
      ['me', 'Here. There isn\'t another one.'],
      ['akihito', 'I have wanted to say that for nine years. I have only ever done the defense. I don\'t know where one stands.', 'grave'],
      ['hinata', 'You will need somebody for the dock.', 'neutral'],
      ['', 'None of us had heard him come in. He has brought three cups.'],
      ['hinata', 'One can\'t put a court into it. It wouldn\'t fit. I could stand there, if that is of any use.', 'smile'],
      ['hinata', '{Checks} checks, {name}. Do read it properly. I would so dislike it if you lost because of something careless.', 'weary'],
    ],
  },

  gifts: [
    { when: 'syuri+', note: 'sewn', talk: [['syuri', 'I have looked for the bill. I can read my own bills, now. It says, "At the bottom, twice."', 'warm'], ['syuri', 'I asked how anybody was going to get out. I ought to have asked who was in there.', 'sad']] },
    { when: 'kei_notebook', note: 'resting', talk: [['kei', 'You have January. I have brought you a March.', 'neutral'], ['kei', 'Six years ago I was told to write down a word that wasn\'t true. It is the only one in nineteen notebooks. I have underlined it.', 'worried']] },
    { when: 'named', note: 'fulltea', talk: [['chiyo', 'It comes back full, you know. Every day. I thought that he just didn\'t like it.', 'sad'], ['chiyo', 'I\'ve been making it a bit stronger.', 'calm']] },
    { when: 'takahashi+ !guilty4', note: 'threetapes', talk: [['takahashi', 'I carried those! Three little boxes. They said "Open", "Again" and "Over". I thought that they were for a door.', 'smile']] },
    { when: 'akihito+', note: 'samecough', talk: [['akihito', 'I have been in that room for eight years. I went home last night and coughed, in front of a clock. I can\'t do the same one twice.', 'book'], ['akihito', 'My neighbor has complained.', 'neutral']] },
  ],

  late: 'G', byhand: 'none',
  delivery: [
    ['hinata', 'It is only me. There is one that you haven\'t got.', 'smile'],
    ['', 'He takes it out of the inside of his robe. It has been folded so often that it has become quite soft.'],
    ['hinata', 'I ought not to help you, I suppose. But one does want it to be complete.', 'weary'],
    ['', 'He puts it down, and makes sure that it is straight.'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'For six years there hasn\'t been anybody behind the Judge\'s curtain. All the verdicts came from a machine. Today the accused is the court itself.',
    who: [['akihito', 'He prosecutes, for the first time in his life.'], ['hinata', 'He stands in the dock, because a court can\'t.'], ['mizuki', 'The archivist. She has typed everything.']],
    ask: 'How did it come to this, and can it stop?' },

  docs: {
    A: { name: 'Charge sheet', w: 268, x: .01, y: .02, t: [.02, .01], r: -1.2, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed crook">The Court of Closure</dd></dl>
      <p class="typed crook"><span data-h="A.what">Has gone on for six years without anybody in it.</span></p>
      <p class="typed crook"><span data-h="A.who">In the matters of Vask, Holm, Reeve, Wenk, Lund, Nozomi, Haas, Toma, and everybody else.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Clerk\'s minutes', w: 292, x: .285, y: .03, t: [.05, .24], r: 1, cls: 'log repairs minutes', html: `
      <h3>Court of Closure</h3><p>Minutes. The Judge opens</p>
      <p class="row hand"><span data-h="B.len"><b>14 Jan</b> in session, 9 seconds</span></p>
      <p class="row hand"><span data-h="B.len"><b>22 Jan</b> in session, 9 seconds</span></p>
      <p class="row hand"><span data-h="B.len"><b>30 Jan</b> in session, 9 seconds</span></p>
      <p class="row hand"><span data-h="B.cough"><b>Every time</b> one cough, 2 seconds</span></p>
      <p class="row hand"><span data-h="B.other"><b>Else</b> "again", "over"</span></p>` },
    C: { name: 'Canteen slip', w: 182, x: .83, y: .03, t: [.60, .02], r: -2.1, cls: 'receipt weather', html: `
      <h4>Canteen</h4><p>For upstairs</p>
      <p class="hand"><span data-h="C.tea">Every day at 10:00<br>1 tea</span></p>
      <p class="hand"><span data-h="C.full">Comes back full</span></p>
      <p class="hand"><span data-h="C.since">(six years)</span></p>` },
    D: { name: 'Doctor\'s note', w: 244, x: .06, y: .48, t: [.03, .57], r: 1.4, cls: 'medical slip', html: `
      <h3>City infirmary</h3><p><small><span data-h="D.date">4 March, six years ago</span></small></p>
      <p class="hand"><span data-h="D.rest">The patient upstairs is <u>resting</u>.</span></p>
      <p class="hand"><span data-h="D.need">He does not need anything any more.</span></p>
      <p class="sign"><i class="hand">Kei</i></p>` },
    E: { name: 'Syuri\'s bill', w: 240, x: .585, y: .02, t: [.42, .30], r: -1, cls: 'receipt sewing', html: `
      <h4>Syuri</h4><p>Hems, buttons, curtains</p>
      <p class="hand"><span data-h="E.curtain">1 curtain, black. Sewn shut</span></p>
      <p class="hand"><span data-h="E.bottom">At the bottom, twice</span></p>
      <p class="hand"><span data-h="E.date">6 March, six years ago</span></p>` },
    F: { name: 'Bill for a machine', w: 262, x: .335, y: .50, t: [.10, .62], r: -1.1, cls: 'notice radio', html: `
      <h3>Varn Radio &amp; Repair</h3><p class="sub">Seven years ago, in April</p>
      <p class="hand"><span data-h="F.machine">1 machine, with a speaker</span></p>
      <p class="hand"><span data-h="F.labels">3 tapes: "Open", "Again", "Over"</span></p>
      <p class="hand"><span data-h="F.by">Recorded in the courtroom, by H.</span></p>` },
    G: { name: 'The last order', w: 262, x: .635, y: .48, t: [.38, .55], r: 1.6, cls: 'statement hatchcard', html: `
      <h4 class="typed crook">To the court</h4>
      <p class="typed crook"><span data-h="G.order">The court goes on until I say otherwise.</span></p>
      <p class="typed crook"><span data-h="G.date">From upstairs. 27 February, six years ago.</span></p><b class="wax" data-h="G.seal"></b>` },
  },

  notes: {
    samecough:  { t: 'The same cough', x: 'Two seconds, every time, and always after the first sentence. No two coughs are alike. This one is.', from: 'B' },
    nofourth:   { t: 'Three sentences', x: 'Everything that the Judge has said this year is on one of three tapes. He has never said a fourth sentence to anybody.', from: 'B + F' },
    threetapes: { t: '"Open", "Again", "Over"', x: 'A machine with a speaker, and three tapes. One for the beginning, one for a no, and one for the end.', from: 'F' },
    recorded:   { t: 'By H.', x: 'The tapes were recorded in this courtroom, seven years ago, by somebody whose name begins with an H. He was the clerk then.', from: 'F' },
    fulltea:    { t: 'It comes back full', x: 'Every day at ten somebody carries a cup of tea upstairs, and at eleven somebody carries it down again. Nobody has touched it for six years.', from: 'C' },
    resting:    { t: 'Resting', x: '"He does not need anything any more." The doctor has underlined "resting". He underlines what isn\'t true.', from: 'D' },
    sewn:       { t: 'At the bottom, twice', x: 'The Judge\'s curtain was sewn shut. Nobody can look in. And nobody seems to have been worried about how he was going to get out.', from: 'E' },
    sixyears:   { t: 'The same week', x: 'On the fourth of March the doctor was upstairs. On the sixth the curtain was sewn shut. That was six years ago, tomorrow and on Friday.', from: 'D + E' },
    standing7:  { t: 'Until I say otherwise', x: 'An order stands until the one who gave it takes it back. He sealed this one on the 27th of February. On the fourth of March he was "resting". He had five days.', from: 'D + G' },
    overtape:   { t: 'He has said so', x: 'The court goes on until the Judge says otherwise. On the third tape he says: "Questioning is over." It is his voice. Nobody has written down when he has to have said it.', from: 'F + G' },
    crook7:     { t: 'The crooked letter', x: 'I wrote the charge, and somebody downstairs has typed it. Every "e" leans to the right. It is the first time that it has been used for something true.', from: 'A' },
  },

  magnify: {
    'A.what': 'crook7', 'A.who': 'crook7',
    'B.len': 'Nine seconds. The clerk has stopped writing out the number, after a while, and has only put a little sign that means "the same".',
    'B.cough': 'samecough',
    'B.other': 'Two words. In six years nobody has needed to write down a third.',
    'C.tea': 'Pencil, in a round and tidy hand. "For upstairs." She has never been told for whom.',
    'C.full': 'fulltea',
    'C.since': 'She has put it in brackets, as one does with something that isn\'t one\'s business.',
    'D.date': 'A Monday.',
    'D.rest': 'resting', 'D.need': 'resting',
    'E.curtain': 'sewn', 'E.bottom': 'sewn',
    'E.date': 'It says "paid", in another hand. It is round and friendly, and very easy to read.',
    'F.machine': 'There is a guarantee. It ran out five years ago.',
    'F.labels': 'threetapes', 'F.by': 'recorded',
    'G.order': 'It has been folded, and unfolded, and folded. One can hardly read the "until".',
    'G.date': 'Every "e" leans. She will have been twenty-one.',
    'G.seal': 'The Judge\'s seal. The hand that pressed it down has been shaking a little.',
  },
  compare: [
    ['B.len', 'F.labels', 'nofourth'], ['B.other', 'F.labels', 'nofourth'], ['B.cough', 'F.machine', 'samecough'], ['B.len', 'F.machine', 'nofourth'],
    ['C.tea', 'D.need', 'fulltea'], ['C.full', 'D.need', 'fulltea'], ['C.full', 'D.rest', 'fulltea'], ['C.since', 'D.date', 'fulltea'],
    ['D.date', 'E.date', 'sixyears'], ['D.rest', 'E.curtain', 'sixyears'], ['D.rest', 'E.date', 'sixyears'],
    ['D.date', 'G.date', 'standing7'], ['D.need', 'G.order', 'standing7'], ['D.rest', 'G.order', 'standing7'],
    ['F.labels', 'G.order', 'overtape'], ['B.other', 'G.order', 'overtape'],
    ['A.what', 'D.date', 'Six years. It is all there. It has been lying in seven different drawers.'],
    ['A.what', 'G.date', 'The same machine. It has had a long day.'],
  ],
  rules: [
    { id: 'order7', t: 'An order stands until the person who gave it takes it back.',
      hit: { G: 'standing7' }, none: 'That rule is about orders.' },
    { id: 'present', t: 'A trial needs a judge who is present.',
      hit: { B: 'In order. It says "present", every time. Nobody has ever written down how one can tell.' }, none: 'That rule is about judges.' },
    { id: 'anybody', t: 'Anybody may be called as a witness.',
      hit: { B: 'Anybody. It doesn\'t say "except".' }, none: 'That rule is about witnesses. I read it twice, and then I look up at the bench.' },
  ],

  open: [
    ['', 'It is a quarter to ten. Two hundred people are standing up already. They always do.'],
    ['judge', TAPES.open],
    ['', 'Nine seconds. I have brought a watch.'],
    ['akihito', 'You can sit down. All of you. Please.', 'neutral'],
    ['', 'They look at the speaker, to see whether they may.'],
    ['hinata', 'I seem to be on the wrong side today.', 'smile'],
    ['', 'He has gone into the dock by himself. He has wiped the rail first.'],
    ['akihito', 'Somebody has to read out the charge. It is usually the Prosecutor.', 'book'],
    ['hinata', 'Oh, do let me.', 'smile'],
    ['hinata', '"The Court of Closure has gone on for six years without anybody in it."', 'neutral'],
    ['hinata', 'It is very well put. Whose is it?', 'weary'],
    ['me', 'Mine.'],
    ['', 'He folds the page in half, and in half again, and keeps it.'],
  ],

  witnesses: [
  { id: 'judge', plate: 'Witness one', quiet: true,
    goal: 'Can he say anything else?',
    finale: { kind: 'word', q: 'Three sentences, and always the same cough. What is behind that curtain?', a: 'MACHINE' },
    call: [
      ['me', 'I call the Judge.'],
      ['hinata', 'One doesn\'t call the Judge.', 'neutral'],
      ['akihito', 'It says "anybody". I looked for the exceptions. There is a line for them, and it is empty.', 'book'],
      ['', 'The speaker hums. We all look at it. I don\'t think that anybody has ever looked at it for so long.'],
    ],
    enter: [
      ['me', 'Good morning. Would you tell the court your name?'],
      ['judge', TAPES.open],
      ['', 'Somebody in the gallery laughs. Then they stop, very suddenly.'],
    ],
    lines: [
      { id: 'jopen', t: 'This court is in session. {(coughs)} Let the file be closed before the light goes.',
        press: [['me', 'Are you quite well?'], ['judge', TAPES.open], ['', 'The same words. The same cough. It is the same light, too, that has been about to go for six years.']] },
      { id: 'jagain', t: 'The court will not hear {that again}. (coughs) Proceed.',
        press: [['me', 'What was it that you have heard before?'], ['judge', TAPES.wrong], ['', 'I haven\'t the feeling that he is thinking about it.']] },
      { id: 'jover', t: 'Questioning is {over}. (coughs) The examiner will stamp the file.',
        press: [['me', 'Not yet.'], ['judge', TAPES.end], ['', 'It is a beautiful voice. It is a little hoarse. He must have been quite tired, that day.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. Neither does he. One can hear a small wheel going round.']] },
      { talk: [['', 'I say nothing. In the gallery somebody sits down. Then somebody else does. Nobody has told them to.']] },
    ],
    objections: [
      { id: 'cough7', line: 'jopen', with: ['B', 'samecough'], show: 'B',
        rebut: { talk: [['hinata', 'The Judge has a cold. It is a very old building.', 'neutral']],
          answers: [['Then he should see a doctor.'], ['For six years? It takes two seconds, every time. Not one of them has been longer.', true], ['We all have a cold.']] },
        talk: [['me', 'It is in the minutes. The same words, and one cough, always in the same place. It takes two seconds. I have counted it every time.'], ['', 'Somebody in the gallery coughs, to try it. Then somebody else does. There are two hundred of them, and no two are alike.']],
        becomes: { id: 'jopen', t: 'This court is {in session}. (coughs) Let the file be closed before the light goes.', press: [['judge', TAPES.open], ['', 'This time the whole gallery coughs with him. They have got quite good at it.']] } },
      { id: 'tapes7', line: 'jagain', also: 'jover', with: ['F', 'threetapes', 'nofourth', 'recorded'], show: 'F',
        rebut: { talk: [['hinata', 'The court has bought a machine. It has bought a stove, too.', 'smile']],
          answers: [['I would like to see the bill for the stove.'], ['It came with three tapes. In six years the Judge has said three sentences.', true], ['Then we should call the stove.']] },
        talk: [['me', '"Open". "Again". "Over". Three tapes, and a machine with a speaker. It has all been paid for.'],
          ['me', 'I asked him something, four weeks ago, that nobody had ever asked before. He told me that he wouldn\'t hear it again.', null, 'askedjudge'],
          ['me', 'He has never said a fourth sentence. Not to me, and not to anybody.', null, '!askedjudge'],
          ['hinata', 'They are very good sentences.', 'weary']] },
    ],
    needs: ['cough7', 'tapes7'], breaks: ['judge', ''],
    broken: [
      ['me', 'I would like to see the Judge.'],
      ['hinata', 'One can\'t. It has been sewn shut.', 'neutral'],
      ['syuriaway', 'I did the bottom twice. I can undo it in one go, if somebody holds the lamp.', null, 'syuri+'],
      ['', 'Syuri comes down the steps with a pair of scissors. Nobody stops her. It takes her four minutes. She winds up the thread, and puts it in her pocket.', null, 'syuri+'],
      ['', 'I have brought the knife that I opened the other file with. It takes me a quarter of an hour. It is a very good seam.', null, '!syuri+'],
      ['', 'It is quite light behind there.', 'curtain'],
      ['', 'There is a chair, with a robe on it, sitting up straight. There is a table, and a machine, and a tape that is going round.', 'curtain'],
      ['', 'Next to it there is a cup of tea. It is still warm.', 'curtain'],
      ['akihito', 'Where is he?', 'shock'],
      ['hinata', 'Up on the hill, behind the terminus. One can see the harbor from there.', 'weary'],
      ['hinata', 'It is six years today.', 'weary'],
      ['', 'Every morning, for six years, two hundred people have stood up for a chair. They have sat down again now, all of them, as if somebody had let go of them.'],
    ],
    leave: [['', 'The speaker hums. It would hum just the same if I had never asked.'], ['hinata', 'So patient, isn\'t he?', 'smile']],
  },
  { id: 'mizuki', plate: 'Witness two', quiet: true,
    goal: 'What has she been telling us, all this time?',
    finale: { kind: 'who', q: 'Somebody bent a key on purpose, so that one day somebody else would notice. Who?', of: 'nozomi hinata mizuki nobody', a: 'mizuki', no: 'No. One would have to sit at that machine every day.' },
    enter: [
      ['mizuki', 'Is that the left shoe? Then I am in the right place.', 'smile', 'mizuki+'],
      ['mizuki', 'It is warmer up here than it was in January.', 'neutral', '!mizuki+'],
      ['', 'She has come up by herself. She has asked for the way, twice, and thanked both of them.'],
    ],
    lesson: { t: 'Another question', x: ['A reminder. The Archivist never lies, and never answers what was asked.', 'Grab an answer. Then <b>show</b> the paper or note that it really belongs to.'] },
    nothing: [['mizuki', 'That is a very nice paper.', 'neutral']],
    lines: [
      { id: 'given', asked: 'Who wrote the statements?', t: 'One types {what one is given}.', face: 'neutral',
        press: [['me', 'And who has given it to you?'], ['mizuki', 'It was always on the desk in the morning. It always said "please".', 'uneasy']] },
      { id: 'mending', asked: 'Did you know what was in them?', t: 'There is a key that {wants mending}.', face: 'smile',
        press: [['me', 'You have never had it mended.'], ['mizuki', 'No. I keep leaving it.', 'smile']] },
      { id: 'stands7', asked: 'Why didn\'t you stop?', t: 'It is a matter of {who says so}.', face: 'worried',
        press: [['mizuki', 'If one has been told to begin, and nobody tells one to stop, then one is still at it. I think that it is like that for all of us.', 'worried']] },
      { id: 'door7', asked: 'Are you afraid?', t: 'I should like to see {the front door}.', face: 'smile',
        press: [['mizuki', 'I know what color it is. I would like to find out whether I was right.', 'smile', 'mizuki_door'], ['mizuki', 'They painted it in January. I was told that it is new.', 'neutral', '!mizuki_door']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. She turns her head a little, as if somebody were coming down the stairs. Then she remembers which floor she is on.']] },
      { talk: [['', 'I say nothing. She has put both hands on the rail, with the gloves off. Nobody in the gallery says anything about the ink.']] },
    ],
    shows: [
      { id: 'ekey', line: 'mending', with: ['A', 'crook7'], show: 'A', free: true,
        talk: [['me', 'It is in the baker\'s file, and in the lighthouse. It is in the confession, and in the canteen, and in Toma\'s verdict. It leans to the right in everything that wasn\'t true.'], ['mizuki', 'One couldn\'t say it. So one left it lying where somebody might fall over it.', 'uneasy'], ['mizuki', 'It has taken nine years. I had begun to think that nobody ever read them.', 'smile']] },
      { id: 'lastorder', line: 'stands7', with: ['G', 'standing7'], show: 'G', free: true,
        talk: [['me', '"The court goes on until I say otherwise." It is the last thing that he ever sealed.'], ['mizuki', 'And then he didn\'t say anything.', 'neutral'], ['hinata', 'I think that he had meant to. He had such a cold.', 'weary']] },
    ],
    needs: ['ekey', 'lastorder'], breaks: ['mizuki', 'uneasy'],
    broken: [
      ['mizuki', 'It was the only key that one could reach without anybody seeing.', 'uneasy'],
      ['mizuki', 'I have typed four hundred and six of them. I know all of the names. I would like to say them to somebody, some time. It would take a while.', 'worried'],
      ['', 'She has put up both hands to the knot at the back of her head. She leaves them there.'],
      ['mizuki', 'Not yet. When it is done.', 'smile'],
      ['', 'Two guards have come in, and are standing next to the door. They look as if they were only waiting for a word.'],
    ],
    fork: {
      press: { t: 'Ask her for the names.', flag: 'asknames', talk: [['me', 'Would you tell them to the court?'], ['mizuki', 'Yes.', 'uneasy'], ['', 'It takes her fifty minutes. She doesn\'t leave out anybody. Somebody in the gallery gets up, at one of them, and stays standing.'], ['', 'When she has finished, one of the guards is holding her coat for her.'], ['mizuki', 'I expected that. It is all right. I have said them.', 'neutral']] },
      wait: { t: 'Say that it was the machine.', flag: 'spared7', talk: [['me', 'These statements were typed by a machine with a bent key. I ask for the machine to be taken into custody.'], ['akihito', 'The machine has no objection. I have asked it.', 'book'], ['', 'The guards look at each other. Then they go downstairs. It is a very heavy machine. It will take them some time to find somebody who wants to carry it.'], ['mizuki', 'That was a very loud shoe.', 'smile']] },
    },
    leave: [['mizuki', 'I will find my own way. I have learned it.', 'neutral'], ['hinata', 'She has such a light hand.', 'weary']],
  },
  { id: 'hinata', plate: 'The accused', quiet: true,
    goal: 'Why has he never told anybody?',
    finale: { kind: 'last', q: 'He has said it to himself every morning.', lines: [['Somebody has to!', 'neutral'], ['They were all standing up!', 'weary'], ['What else should I have done?', 'weary']], final: ['You were twenty-three', 'and there was a button', 'and nobody told you to stop'] },
    enter: [
      ['', 'He walks across the room, and stands where the witnesses stand. He knows the way by now.'],
      ['hinata', 'Hinata. I prosecute. It seems that I also preside.', 'smile'],
      ['', 'He looks at the open curtain, and then he goes back and pulls the robe straight on the chair.'],
    ],
    lesson: { t: 'Both true', x: ['One last reminder. Two things can be true at the same time.', 'You can <b>object</b> to what is wrong. For the other kind choose <b>Both true</b>: the paper that says something else, and the reason why both are right.'] },
    lines: [
      { id: 'rests', t: 'The Judge {is resting}.', face: 'smile',
        press: [['hinata', 'I have it in writing. It is signed by a physician.', 'smile']] },
      { id: 'noharm', t: 'It has {never hurt anybody}.', face: 'neutral',
        press: [['hinata', 'They stand up, and they sit down, and they go home, and they sleep. You have seen them. You have been up on the roof.', 'neutral', 'seen_hinata_4'], ['hinata', 'They stand up, and they sit down, and they go home, and they sleep. That is all that I have ever wanted for anybody.', 'neutral', '!seen_hinata_4']] },
      { id: 'bridge', t: 'Varn {would tear itself apart}.', face: 'weary',
        press: [['hinata', 'I have seen it do it. I was fourteen. People who have been afraid for long enough will believe anything, {name}. I thought that it had better be something quiet.', 'weary'], ['', 'I look for the lie in it. I have had a good deal of practice. I can\'t find one.']] },
      { id: 'told7', t: 'I only {did as I was told}.', face: 'weary',
        press: [['me', 'So did I.'], ['hinata', 'Yes. I have always felt that we had a great deal in common.', 'smile']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He waits for me to go on. Then he waits for somebody to press something.']] },
      { talk: [['', 'I say nothing. He hums. Two bars of it. This time he doesn\'t stop when he hears himself.']] },
    ],
    objections: [
      { id: 'resting7', line: 'rests', with: ['D', 'C', 'resting', 'fulltea', 'sixyears', 'sewn'], show: 'D',
        rebut: { talk: [['hinata', '"Resting." It says so! One can\'t argue with a doctor.', 'laugh']],
          answers: [['He did look tired.'], ['His tea has come back full, every day, for six years.', true], ['I would like to rest, too.']] },
        talk: [['me', '"He does not need anything any more." That is how a doctor writes it, if he isn\'t allowed to.'], ['me', 'And at ten every morning somebody takes him a cup of tea.'], ['hinata', 'One can\'t just stop bringing a person their tea.', 'weary']],
        becomes: { id: 'rests', t: 'The Judge {died on a Sunday}.', face: 'weary', press: [['hinata', 'In his chair. He had been going over the list for Monday. He had got as far as the third one.', 'weary']] } },
      { id: 'hurt7', line: 'noharm', with: ['A', 'crook7'], show: 'A', free: true, flag: 'saidnames',
        talk: [['me', 'Mr. Vask. Holm, and Reeve. The porter.'], ['me', 'Nozomi. She was going to tell me something, with the door closed.'], ['me', 'J. Haas. Toma, for nine years.'], ['hinata', 'Yes.', 'weary'], ['', 'He isn\'t smiling. I keep waiting for it. I have never had to listen to him without it.']],
        becomes: { id: 'noharm', t: 'I {know all of their names}, too.', face: 'weary', press: [['hinata', 'I say them in the evenings, while I wash the cups. That is why I wash them twice.', 'weary']] } },
    ],
    both: [
      { id: 'both7', line: 'told7', papers: ['F', 'B', 'recorded', 'threetapes', 'nofourth'], reasons: ['G'], whole: ['standing7'], show: ['F', 'G'], free: true,
        talk: [['me', 'It is you who presses the button. It has been you, every morning, for six years. That is true.'], ['me', 'And you have only done as you were told. That is true as well. "The court goes on until I say otherwise."'], ['me', 'He never could.'],
          ['', 'He doesn\'t look at the paper. I think that he knows what it says.'], ['hinata', 'I listen for it, you know. Every time that I press it. Whether he is going to say something else.', 'weary']] },
    ],
    needs: ['resting7', 'both7'], breaks: ['hinata', 'weary'],
    broken: [
      ['hinata', 'There were three cases on the Monday. The gallery was full. Everybody was standing up, and waiting for him to say it.', 'weary'],
      ['hinata', 'So I pressed it. So that they could sit down.', 'weary'],
      ['hinata', 'I was going to tell them at lunch.', 'weary'],
      ['', 'Nobody says anything. Somewhere in the third row somebody is crying, and is trying to do it quietly.'],
      ['hinata', 'My mother hummed, when we came over the bridge. One couldn\'t see one\'s hand. She hummed, so that we would know where she was.', 'weary'],
      ['hinata', 'I thought that it was something like that.', 'weary'],
      ['hinata', 'I had nearly told you. On the roof. You were looking at the lights, and you looked so well.', 'shy', 'hinata*'],
      ['hinata', 'You put your hand on my shoulder. Nobody has done that since then.', 'shy', 'handon !hinata*'],
    ],
    fork: {
      press: { t: 'Ask who else has known.', flag: 'whoelse', talk: [['hinata', 'Nobody! One can\'t do that to people.', 'neutral'], ['', 'He is quite shocked. In six years it has never occurred to him that somebody might have helped him to carry it.']] },
      wait: { t: 'Take the robe from him.', flag: 'robe7', talk: [['', 'I take the robe off his shoulders. It is much heavier than I had thought. He moves his neck, like somebody who has put down two buckets.'], ['hinata', 'It wants airing.', 'weary']] },
    },
    leave: [['hinata', 'May I go back? I left my coffee over there.', 'smile'], ['akihito', 'Yes.', 'grave']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'scrum', people: 'hinata akihito syuri kei chiyo mizuki', q: 'What happens tomorrow?',
    /* he says why everything has to stay as it is, and somebody has an answer */
    scrum: { q: 'He has a reason for everything. Who has an answer?', rounds: [
      { t: 'They are asleep. One doesn\'t wake people who are asleep.', face: 'neutral', by: { who: 'mizuki', t: 'They don\'t sleep, you know. One can hear it.', face: 'neutral' } },
      { t: 'Nobody would know any more what is true.', face: 'neutral', by: { who: 'kei', t: 'I have nineteen notebooks. They are all true.', face: 'stern' } },
      { t: 'They like it when somebody tells them what to say.', face: 'weary', by: { who: 'syuri', t: 'I would like to be asked.', face: 'neutral' } },
      { t: 'And who would bring them their tea?', face: 'weary', by: { who: 'chiyo', t: 'I would still make the tea. I\'d ask first how they like it.', face: 'calm' } },
    ], after: [['hinata', 'Four against one. How very unlike this court.', 'weary'], ['akihito', 'Five.', 'grave'], ['', 'Six, I think. I say so. It is quite easy, once somebody else has started.']] },
    open: [['', 'Nobody has gone to lunch. Nobody has asked whether they may.'], ['akihito', 'There is a list for tomorrow. There are two cases on it. I would like to know what we are going to do at ten.', 'grave']],
    lines: [
      { id: 'never7', who: 'hinata', t: 'It stands. He {can\'t say otherwise} any more.', face: 'weary', press: [['hinata', 'I have thought about it a good deal. One would need the Judge.', 'weary']] },
      { id: 'always7', who: 'hinata', t: 'It has {always been like this}.', face: 'weary', press: [['me', 'Six years.'], ['hinata', 'Is that all? It feels so much longer, when one is the only one who counts.', 'weary']] },
      { id: 'mind7', who: 'akihito', t: 'A judge has to {be able to change their mind}.', face: 'book', press: [['akihito', 'It is the only thing that they are for.', 'book']] },
      { id: 'list7', who: 'mizuki', t: 'The list for tomorrow {hasn\'t been typed yet}.', face: 'neutral', press: [['mizuki', 'I have put the paper in. I haven\'t pressed anything.', 'smile']] },
    ],
    object: [{ id: 'dover', line: 'never7', with: ['F', 'overtape', 'threetapes'], show: 'F',
      talk: [['me', 'But he can. He has. It is on the third tape.'], ['me', '"Questioning is over." It is his own voice. The order doesn\'t say when he has to have said it.'], ['', 'I have never seen anybody look like that. It is as if I had told him that there had always been a second door.'], ['hinata', 'I have played it to them every evening.', 'weary'], ['hinata', 'I never once listened to it.', 'weary']],
      becomes: { id: 'never7', who: 'hinata', t: 'Then somebody {would have to press it}.', face: 'weary', press: [['hinata', 'And then not press anything else.', 'weary']] } }],
    agree: [{ id: 'dmind', line: 'mind7', with: ['B', 'samecough', 'nofourth'], show: 'B', free: true,
      talk: [['me', 'He hasn\'t changed a word in six years. Not for a baker, and not for a fog. He hasn\'t even changed the cough.'], ['akihito', 'Eight years I have stood here and tried to convince that thing.', 'shock'], ['kei', 'You did very well. Considering.', 'worried']] }],
    end: [['akihito', 'So it could stop.', 'grave'], ['hinata', 'They will be so frightened.', 'weary'], ['', 'He is right. I can hear the street from here. It is an ordinary afternoon, and they don\'t know yet.']],
    leave: [['hinata', 'It is a quarter to six. They will want to go home.', 'neutral']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: 'Seven years ago', scene: 'office', who: 'hinata', face: 'smile', t: 'The Judge has a cough. His clerk records three sentences.' },
      { at: '27 February', scene: 'verdict', gap: true, t: 'The Judge seals an order. It stands until he says otherwise.' },
      { at: '3 March', scene: 'secondcup', t: 'It is a Sunday. The Judge dies in his chair, of a cold.' },
      { at: '4 March', scene: 'bench', who: 'hinata', face: 'weary', gap: true, t: 'Two hundred people are standing up. Hinata presses the button.' },
      { at: '6 March', scene: 'atelier', who: 'syuri', face: 'calm', gap: true, t: 'Syuri sews a curtain shut. She does the bottom twice.' },
      { at: 'Every day', scene: 'hatch', who: 'chiyo', face: 'calm', t: 'Chiyo sends up a cup of tea. It comes back full.' },
    ],
    wrong: [
      { scene: 'ward', who: 'kei', face: 'stern', t: 'Kei writes down what the Judge has died of.' },
      { scene: 'terminus', who: 'hinata', face: 'smile', t: 'Hinata tells everybody, at lunch.' },
      { scene: 'verdict', t: 'The Judge takes the order back.' },
    ],
    end: [['', 'It is all there. It is very small. Nobody in it wanted anything but some quiet.'], ['', 'I take the stamp out of its box. For once I don\'t know who is going to read what I put.']],
  },

  closing: {
    none: [['hinata', 'You see? It holds. I was a little worried, to be honest.', 'smile']],
    some: [['hinata', 'You have pulled at a few threads. It is an old robe. It can bear it.', 'smile']],
    all:  [['hinata', 'I am so tired, {name}.', 'weary'], ['', 'It is the shortest speech that he has ever made in this room.']],
    always: [
      ['akihito', 'There are three stamps. I have had nine years, and I couldn\'t tell you which one I would take.', 'grave'],
      ['akihito', 'I will be at the bottom of the steps. Whichever it is.', 'warm', 'akihito+'],
      ['', 'We wait for the Judge to say that it is over. It takes us a moment to remember.']],
  },

  papers: {
    open: { head: 'We do not know', lead: `The Court of Closure closed today. There is no Judge, and there has been none for six years. This newspaper has printed otherwise on one thousand nine hundred evenings, and would like to say that it is sorry. The files were opened by Examiner {name}.`,
      more: 'Three hundred and eleven people have gone home. We do not know how many of them should have.',
      side: [['Coal', 'Enough for nine days. We have gone there, and counted it.'], ['Weather', 'Nobody can say.']] },
    kind: { head: 'Judge in better health', lead: `The Judge was heard this morning in a fresher voice, and is said to be feeling much better. The Court thanks Examiner {misname}, who has retired.`,
      more: 'Residents have slept well.',
      side: [['Coal', 'Two sacks per household. It has always been two.'], ['Situations vacant', 'Examiner. Good handwriting essential.']] },
    goat: { head: 'Examiner went home', lead: `Examiner {misname} has left the service of the Court, without leave and without a word. The Judge is in good health. There is nobody behind the curtain but the Judge.`,
      more: 'A new examiner has been found. The handwriting is excellent.',
      side: [['Found', 'One pair of scissors, or possibly a knife.'], ['Coal', 'Two sacks per household. It has always been two.']] },
    key: { head: 'Letters', lead: `In the last weeks four hundred and six households in Varn have found a letter on their step. It says what really happened. The Court knows nothing about it. All of the letters were typed on the same machine.`,
      more: 'This newspaper has had one, too. We are still reading it.',
      side: [['Repairs', 'The third step has been mended. Nobody knows who has done it.'], ['Stationery', 'Paper is sold out.']] },
  },

  evening: {
    guilty: [
      { when: 'proof', scene: 'verdict', talk: [
        ['', 'We do it at six, when he always does it. The gallery has stayed. He has found the third tape. He asks me whether he may.'],
        ['judge', TAPES.end],
        ['', 'He has taken his finger off the button. Nobody has ever let it run on. So now we hear a chair being moved, and somebody who is putting away some papers, and humming. Two bars of it, a little out of tune.'],
        ['hinata', 'I forgot to switch it off.', 'shy'],
        ['', 'It goes on for a while. He must have been in a very good mood, that day. Then the tape comes to its end, and goes round, and round.'],
        ['', 'An order stands until the one who gave it says otherwise. He has said so.']] },
      KEY7, ...KEYEND7,
      { when: 'proof !crookedkey', flag: 'end_open', paper: 'open' },
      { when: 'proof !crookedkey', talk: [['', 'They have spelled my name right. It is the first time.']] },
      { when: 'proof !crookedkey', scene: 'gate', talk: [['gate', 'There are three hundred and eleven of them. They aren\'t on any list.', 'wild'], ['me', 'You could ask them for their names.'], ['', 'She looks at them, and at the gate. Then she takes the book off its chain, and puts it on the ground, so that the gate can\'t fall shut.'], ['gate', 'Good evening.', 'grin'], ['gate', 'Good evening. Good evening. Good evening.', 'calm']] },
      { when: 'proof !crookedkey guilty1', scene: 'boarded', talk: [['sayaka', 'They\'ve nailed it shut! I\'ll need a hammer.', 'grin'], ['sayaka', 'Is it four yet?', 'smile']] },
      { when: 'proof !crookedkey !guilty1', scene: 'bakery', talk: [['sayaka', 'Nobody has gone to bed! They\'re all so hungry. It\'s wonderful!', 'grin'], ['sayaka', 'One of them threw a stone. I gave him a bun. He\'s still here.', 'smile']] },
      { when: 'proof !crookedkey', scene: 'ward', talk: [['', 'They are shouting in the street. Some of them are shouting at me. One of them had a stone, and a name. It was somebody whom I had let go.'], ['kei', 'Hold still.', 'stern'], ['', 'It takes six stitches.'], ['kei', 'It hurts if one has been lying on something for six years. That is how one can tell that it is still there.', 'worried']] },
      { when: 'proof !crookedkey', scene: 'roof', talk: [
        ['', 'Every light in Varn is on.'], ['hinata', 'Listen to them.', 'weary'],
        ['', 'They are frightened. One can hear it from up here. One can hear somebody singing, too, and somebody who is telling them to stop.'],
        ['hinata', 'Somebody ought to do something.', 'weary'], ['me', 'I think that they are.'],
        ['', 'He holds out both of his hands for the guards. There aren\'t any guards. He looks at his hands for a while, and then he puts them into his pockets.'],
        ['hinata', 'Will you stay up here a little? You needn\'t say anything. I would only like to know where you are.', 'shy', 'hinata*'], ['', 'I hum. It is two bars long. I am a little out of tune.', null, 'hinata*'],
        ['hinata', 'Coffee?', 'shy', '!hinata*']] },
      { when: 'proof !crookedkey akihito*', scene: 'supper', talk: [['akihito', 'I don\'t have a profession any more.', 'shock'], ['me', 'Neither do I.'], ['akihito', 'We could keep bees.', 'warm']] },
      ...GOAT7('!proof !crookedkey'),
    ],
    notguilty: [
      KEY7, ...KEYEND7,
      { when: '!crookedkey', scene: 'office', talk: [
        ['hinata', 'You are letting it go on.', 'weary'],
        ['', 'He sits down on the floor, next to the radiator, in his good robe. I think that he is crying. He does it very tidily.'],
        ['hinata', 'There is only one thing. The tape is wearing out. One can hear it in the first word. I have been so worried about it.', 'weary'],
        ['hinata', 'You have such a good voice, {name}. People believe it.', 'smile'],
        ['', 'He has written it out for me. It is three sentences long. There is a small machine on my desk, and the wheels are already going round.']],
        choose: [
          { t: 'Read out what he has written', x: 'It is a good text. It has been tried.', flag: 'recorded7', talk: [['me', 'This court is in session. Let the file be closed before the light goes.'], ['hinata', 'And perhaps a little cough?', 'shy'], ['', 'I cough.']] },
          { t: 'Say something of your own', x: 'There is room for three sentences.', flag: 'ownwords', talk: [['me', 'This court is in session. Please sit down. Somebody is listening.'], ['', 'It isn\'t true. I say it as if it were. He looks at me as if I had given him the whole city.']] }] },
      { when: '!crookedkey', flag: 'end_kind', paper: 'kind' },
      { when: '!crookedkey', scene: 'verdict', talk: [
        ['', 'I can hear them through the curtain. Two hundred people, standing up. Somebody has sewn it very well.'],
        ['', 'There is a click. Then I hear myself. I sound very calm.'],
        ['', 'They sit down. The whole room breathes out.'],
        ['', 'It is the kindest thing that I have ever done for anybody. I am almost certain of it.'],
        ['hinata', 'I\'ll have some tea sent up. He always had it at ten.', 'smile']] },
    ],
    pending: [
      KEY7, ...KEYEND7,
      ...GOAT7('!crookedkey'),
    ],
  },

  /* the last page, by the way it has ended */
  report: () => G.flags.end_key ? 'This is what really happened. We have kept a copy.' : G.flags.end_open ? 'I have read the file. I do not know what comes next.' : G.flags.end_kind ? 'This court is in session. This court is in session.' : 'The examiner has reviewed the file. The file is closed.',
  ending: 'end',
  after: [
    ['', 'It is very loud out there. I open the window, so that I can hear what they are saying.', null, 'end_open'],
    ['', 'It is quite dark behind the curtain. There is a cup of tea next to me. I look at it for a long time.', null, 'end_kind'],
    ['', 'On the other side of the door somebody is typing their first report. I listen to it. Then I hear them stop, and lift up the page, and hold it against the light.', null, 'end_goat'],
    ['', 'It is getting light. There are eleven left. She reads, and I type.', null, 'end_key'],
    ['', 'Tack, tack, tack... tock.', null, 'end_key'],
  ],
  endings: {
    end_open: { t: 'The Open File', x: 'Varn is awake.' },
    end_kind: { t: 'The Kindness', x: 'Varn is asleep.' },
    end_goat: { t: 'The Scapegoat', x: 'There is a coat on the hook.' },
    end_key:  { t: 'The Crooked Key', x: 'Somebody has been reading.' },
  },
});
