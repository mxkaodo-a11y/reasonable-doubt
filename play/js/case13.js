/* PART TWO, FIFTH CASE: TWO CARDS.

   WHAT REALLY HAPPENED
     For a year      Every morning Ada and Ida ask Takahashi to take a letter to the registry: that they are two people. He only carries what he is
                     given, and it has no stamp on it. He says sorry. They have never forgiven him.
     14 March        Fumi stands up in court for Akihito, for Toma, and for the memory of Takahashi. She knows every law there is, by heart.
                     They stand in the last row and listen. She has known it all this time, and nobody has ever looked it up for them.
     17 March        Ida is accused of something that she hasn't done. Nobody stands up with a book.
     18 March 21:30  Fumi asks them to come to the library. She has something for them. She is in a hurry, and says only: "It is about your name."
                     They think that it is about the next case. 22:00 they push the big shelf over, together. Neither could have done it alone.
                     In her hand there are two library cards. One says Ada Lund, and the other one Ida Lund.
     Akihito finds her at seven, and the ribbon that Toma left there the day before. He thinks that it was Toma. So he says that it was him. */
CASES.push({
  title: 'Two Cards', accused: 'Akihito', day: 'fifth', date: 78, dock: 'akidock', part: 2, free: 2, busy: ['akihito', 'toma'], mute: ['akihito'], def: 'toma-calm', seats: { akihito: 'dock', toma: 'def' },
  before: ['cloth', 'named', 'guilty9', 'guilty10', 'notguilty11', 'pending12', 'end_open', 'p2_fumiwe'],
  morning: {
    prologue: { kind: 'yesterday', words: '19 March', steps: [
      { scene: 'hall', talk: [
        ['', 'It is the nineteenth of March. Nobody sleeps alone any more. Nobody sleeps, either.'],
        ['fumi', '(I have found something. I need one more evening for it. Then I would like to show it to you.)', 'smile'],
        ['', 'That was yesterday, after supper. She had ink on her nose. She was happy. I remember that because it was so unusual.']] },
      { scene: 'library', talk: [
        ['', 'At seven in the morning I hear a book fall. I had thought that one couldn\'t hear that.'],
        ['', 'The large shelf in the library is lying on its face. It is as tall as two men. There are books all the way to the door.'],
        ['', 'Akihito is kneeling next to it. He is taking away the books one by one, and putting them on a pile, in the right order.'],
        ['me', 'Akihito.'],
        ['akihito', 'She would want them in order.', 'grave'],
        ['', 'There is a hand, under "Law, A to F". It is quite cold. It is closed around something.']],
        choose: [
          { t: 'Help him with the books', x: 'In the right order.', flag: 'p2_books', tie: { akihito: [10, 10] }, talk: [['', 'We do it together. G to K. L to P. At some point he stops, and holds on to my wrist, with both hands, and doesn\'t let go of either.']] },
          { t: 'Take him away from there', x: 'It is enough.', flag: 'p2_away', tie: { akihito: [5, 5] }, talk: [['', 'He gets up when I tell him to. He has never done that before.']] }] },
    ] },
    before: [['', 'Half past eight. There are eight of us left. One is in the cellar, behind a great deal of wood. One sits at the gate, and rules lines.']],
    after: [
      ['akihito', 'It was me.', 'grave'],
      ['', 'He says it standing up, in the middle of my office.'],
      ['hinata', 'No, it wasn\'t.', 'weary'],
      ['akihito', 'It is my reading room. I have the key. I was there last night, and I pushed it. I should like to be charged.', 'grave'],
      ['toma', 'Aki?', 'shock'],
      ['', 'He doesn\'t look at his brother. He looks at everything in the room that isn\'t his brother. I have known him for ten weeks. That is how he lies.'],
      ['ada', 'Well, if he says so.', 'worried'],
      ['ida', 'He says so.', 'neutral'],
      ['toma', 'Then I am going to defend him. I have been on the other side. I know how it goes.', 'calm'],
    ],
  },
  brief: { what: 'During the night the large shelf in the library fell over, and killed Fumi. Akihito found her in the morning. He says that he did it himself, and he doesn\'t want to say anything else.',
    who: [['akihito', 'Accused. He has confessed.'], ['fumi', 'The librarian. She had found something.'], ['toma', 'His brother. He is defending him.'], ['ada', 'She and Ida sleep next door.'], ['ida', 'Her sister.']], ask: 'Can one person push over that shelf?' },
  docs: {
    A: { name: 'The lending book', w: 270, cls: 'log', html: `<h3>Library</h3><p class="row hand"><b>18 March</b></p><p class="row hand">19:10 Toma: 1 book (the fourth!)</p><p class="row hand">20:00 Akihito: gone to bed, finally</p><p class="row hand">21:30 A. and I. Lund: asked them to come. It is a surprise</p>` },
    B: { name: 'Plan of the shelf', w: 260, cls: 'notice', html: `<h3>Law, A to Z</h3><p>Oak. Nine feet. With books: <b>seven hundred pounds</b>.</p><p>"Two men are needed to move it."</p><p><small>To be screwed to the wall. Reported: 1 April, nine years ago. Not done yet.</small></p>` },
    C: { name: 'What Hinata wrote down', w: 250, cls: 'medical slip', html: `<h3>In place of a doctor</h3><p class="hand">She has been dead since about ten o'clock. I have sat next to enough people to know.</p><p class="hand">She was facing the shelf. She was smiling. H.</p>` },
    D: { name: 'Minutes, 14 March', w: 280, cls: 'statement', html: `<h4 class="typed">What the librarian said</h4><p class="typed">"Holding a man is not hurting him. I have looked it up. I have looked everything up."</p><p class="hand red2">and us?</p><p class="hand green2">and us?</p><p><small>Two different hands. They press very hard.</small></p>` },
  },
  notes: {
    hands: { t: 'Four hands', x: 'On the back of the shelf there are four hands in the dust, next to each other. Two of them are a little higher. Two people pushed, at the same time.', from: 'The library' },
    thread: { t: 'A green thread', x: 'There is a green thread on the corner of the shelf, and a red one right next to it.', from: 'The library' },
    cards: { t: 'What she was holding', x: 'In Fumi\'s hand there are two library cards. "Ada Lund." "Ida Lund." Two names, two numbers, two people. The ink was hardly dry.', from: 'The library' },
    ribbon2: { t: 'A ribbon in a book', x: 'Toma\'s old ribbon was lying on the floor. He uses it as a bookmark. Akihito must have seen it first.', from: 'The library' },
    lamp2: { t: 'He was asleep', x: 'Akihito slept in the stacks last night, at Mizuki\'s table. Hinata put a blanket over him at half past nine, and another one at eleven.', from: 'The stacks' },
    letters: { t: 'Three hundred letters', x: 'A box under the twins\' bunk. Three hundred and eleven letters to the registry, all saying the same: "We are two." None of them was ever sent.', from: 'The cells' },
    page: { t: 'Page nine', x: 'On Fumi\'s table there is a law book, open at page nine. "A person is whoever says so." She has drawn a small star next to it.', from: 'The library' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'The only man in this building who has never lied to me is lying to me. I would like to know who for.']],
    with: { hinata: [['hinata', 'He confessed in order to protect somebody. I used to love those. They were so quick.', 'weary']] },
    suspects: ['Who do I think it was?', 'akihito toma hinata ada silas'],
    goals: [['C', 'When did it happen?'], ['B hands', 'Can one person do that?'], ['thread A', 'Who was there last night?'], ['cards page', 'What had she found?'], ['ribbon2 lamp2', 'Why does Akihito say that it was him?'], ['D letters', 'Who could have hated her?']],
    rooms: {
      library: { things: [
        { id: 'shelf', t: 'The shelf', x: .46, y: .8, p: 'fallen', gives: 'hands', talk: [['', 'I climb behind it, to where the wall used to be. There is a hundred years of dust on the back.'], ['', 'And there are hands in it. I count them. I get to four.'], ['', 'The two on the left are a finger\'s width higher than the two on the right. They are exactly the same size.']], with: { hinata: [['hinata', 'Like somebody with a mirror.', 'weary']] } },
        { id: 'corner', t: 'The corner of the shelf', x: .7, y: .68, p: 'bow', gives: 'thread', needs: 'hands', no: [['', 'A splinter, with something on it. I want to see the rest of the shelf first.']], talk: [['', 'Two threads have been caught in the wood. I put them on my palm. One of them is green. The other one is red.']] },
        { id: 'hand', t: 'Her hand', x: .28, y: .72, p: 'paper', gives: 'cards', needs: 'hands', no: [['', 'She is holding something. I can\'t yet. In a minute.']], talk: [['', 'I have to open her fingers one by one. I say sorry for every one of them.'], ['', 'Two cards. I know her writing. It is so small that one leans in to hear it.'], ['', '"Ada Lund. Library card 1808. Ida Lund. Library card 1809."'], ['', 'Two names. Two numbers. On paper. With a stamp on them.'], ['', 'I have to sit down on "Law, M to R".']] },
        { id: 'table', t: 'Her table', x: .14, y: .58, p: 'book', gives: 'page', talk: [['', 'A book is open at page nine. It is the oldest one that we have.'], ['', '"A person is whoever says so." And then a good deal about cattle.'], ['', 'She has drawn a star next to it, with a very sharp pencil. That was it. That was what she had found.']] },
        { id: 'book', t: 'A red ribbon', x: .13, y: .84, p: 'bow', gives: 'ribbon2', talk: [['', 'It is faded, and has only one bow. He uses it as a bookmark. He had four books again.'], ['', 'If one comes in here in the morning, and sees a hand, and then sees that, one might think something. One might think it very quickly, if one has been waiting for nine years for it to happen again.']] },
        { id: 'lend', t: 'The lending book', x: .6, y: .46, p: 'book', gives: 'A', talk: [['', 'She has written down everything, and the weather. Yesterday: "No weather. We are inside."'], ['', 'The last line says: "Asked them to come. It is a surprise." There is a tiny exclamation mark. I hadn\'t known that she used them.']] },
        { id: 'plan', t: 'A plan on the wall', x: .82, y: .3, p: 'paper', gives: 'B', talk: [['', 'Seven hundred pounds. "Two men are needed to move it." It ought to have been screwed to the wall, nine years ago.'], ['', 'Somebody would have had to write a letter about it. Somebody did.']] }], people: { hinata: { x: .9, face: 'weary', hi: [['hinata', 'We don\'t have a doctor any more. So I have done it. I hope that somebody will do it better one day.', 'weary']], topics: [
          { q: 'When did it happen?', gives: 'C', talk: [['hinata', 'At about ten. I have written it down. I have tried to write small, in the margin. It is surprisingly difficult.', 'weary'], ['hinata', 'She was smiling. I thought that somebody ought to know that.', 'weary']] },
          { q: 'Was it an accident?', needs: 'hands', talk: [['hinata', 'I would have said so, in January. "A tragic accident. Case closed." I would have been home by supper.', 'neutral'], ['me', 'And now?'], ['hinata', 'Now I have counted the hands, too.', 'weary']] }] } } },
      stacks: { things: [{ id: 'bed', t: 'Two blankets', x: .36, y: .7, p: 'bed', gives: 'lamp2', talk: [['', 'He has been sleeping at her table. His glasses are here, and his book, and two blankets.'], ['hinata', 'I did that. One at half past nine, and one at eleven. He talks in his sleep. He says "objection", but very politely.', 'weary'], ['', 'So at ten o\'clock he was here. He can\'t even lie about when he was asleep.']] }],
        people: { akihito: { x: .8, face: 'grave', hi: [['akihito', 'I have confessed. You can go now.', 'grave']], topics: [
          { q: 'How did you do it?', talk: [['akihito', 'I pushed.', 'grave'], ['me', 'From which side?'], ['', 'It takes him too long.'], ['akihito', 'From the back.', 'grave'], ['me', 'With how many hands?'], ['akihito', 'What kind of question is that?', 'neutral']] },
          { q: 'Who are you protecting?', needs: 'ribbon2', talk: [['akihito', 'Nobody.', 'shock'], ['akihito', 'They took him in the middle of supper, last time. I had gone to get some salt.', 'grave'], ['', 'He has told me everything, and hasn\'t noticed.']], choose: [
            { t: '"I am going to get you out of this."', x: 'Both of you.', flag: 'p2_getout', tie: { akihito: [10, 10] }, talk: [['akihito', 'Please don\'t.', 'grave'], ['', 'He puts his hand against the bars, flat. I put mine against the other side. There aren\'t any bars. It is only the back of a chair. He has simply sat down behind it.']] },
            { t: '"You are a terrible liar."', x: 'It is a compliment.', flag: 'p2_liar', tie: { akihito: [10, 5] }, talk: [['akihito', 'I have been told.', 'neutral'], ['', 'The corner of his mouth moves. It is the first time since the soup.']] }] }] } } },
      cells: { things: [
        { id: 'box', t: 'A box under the bunk', x: .44, y: .76, p: 'box', gives: 'letters', needs: 'D', no: [['', 'The twins sleep here. It is their box. I would need a reason.']], talk: [['', 'Letters. All of them are addressed to the registry. I open one, and then another one.'], ['', '"We are two. We would like you to write it down. Ada Lund. Ida Lund."'], ['', 'There are three hundred and eleven. On every one of them somebody has written in pencil: "Needs a stamp. Sorry! T."'], ['', 'He had drawn a small face next to it. I think that he had meant well.']] }],
        people: {
          ada: { x: .24, face: 'smile', hi: [['ada', 'We were asleep. Both of us! At the same time!', 'smile']], topics: [
            { q: 'Did you hear anything?', talk: [['ada', 'Not a thing.', 'smile'], ['', 'It is a shelf with seven hundred pounds of law on it. I heard a single book fall, two floors away.']] },
            { q: 'Did you like Fumi?', talk: [['ada', 'She was very clever. She knew everything. She stood up for everybody.', 'smile'], ['ada', 'Nearly everybody.', 'worried']] }] },
          ida: { x: .72, topics: [
            { q: 'She had asked you to come', needs: 'A', talk: [['ida', 'We didn\'t go.', 'neutral'], ['me', 'Do you know what she wanted?'], ['ida', '"It is about your name." That\'s what she said. It\'s always about our name.', 'neutral'], ['', 'She is pulling at her sleeve. There is a thread hanging out of it. It is red.']] },
            { q: 'How is it for you, in here?', talk: [['ida', 'There are eight of us now. We are two of them. It\'s the most that we have ever been.', 'smile'], ['', 'I don\'t know what to say to that. I don\'t think that there is anything.']] }] } } },
      court: { things: [{ id: 'minutes', t: 'The minutes', x: .4, y: .66, p: 'paper', gives: 'D', talk: [['', 'I keep them here, on the rail. I had typed up what Fumi said, because I had liked it so much.'], ['', 'Somebody has written something below it. Twice, in two colors, with so much force that it has gone through the paper.'], ['', '"And us?" "And us?"']] }],
        people: { toma: { x: .74, face: 'calm', hi: [['toma', 'I\'m practicing. Does one stand up first, or does one say "objection" first?', 'calm']], topics: [
          { q: 'Both at once', talk: [['toma', 'Objection!', 'smile'], ['', 'He has jumped up. His chair falls over. He apologizes to it.'], ['toma', 'I want to be good at this. He waited for nine years. I can stand up for one afternoon.', 'calm']] },
          { q: 'Is this your ribbon?', needs: 'ribbon2', talk: [['toma', 'Yes! That\'s where I left it. I was up to page sixty.', 'smile'], ['', 'And then he understands. I can see it go across his face like a shadow across a field.'], ['toma', 'He thinks that it was me.', 'over']], choose: [
            { t: '"He wants to keep you."', x: 'That is all that it is.', flag: 'p2_keepyou', tie: { toma: [10, 10] }, talk: [['toma', 'He\'s an idiot. He\'s such an idiot. I\'m going to object to him so hard.', 'smile'], ['', 'He wipes his face with the ribbon. I lend him my sleeve for the rest.']] },
            { t: '"Show him that he is wrong."', x: 'In there.', flag: 'p2_showhim', tie: { toma: [10, 0] }, talk: [['toma', 'Can one do that? Show Aki that he\'s wrong?', 'shock'], ['me', 'It has never been tried.']] }] }] } } },
    },
    bell: [['', 'Toma has borrowed his brother\'s law book. He is carrying it with both arms, like a tray.'], ['hinata', 'For the record: I am going to lose today. I am looking forward to it.', 'smile']],
  },
  open: [
    ['judge', TAPES.open],
    ['', 'Seven people get up, and look at a speaker, and sit down again. We could simply stop doing that. Nobody wants to be the first.'],
    ['hinata', 'Fumi. Librarian. She told me once that I was humming in the wrong key. She had waited for four years before she said it.', 'weary'],
    ['toma', 'The defense pleads... Aki, what do we plead?', 'over'],
    ['akihito', 'Guilty.', 'grave'],
    ['toma', 'The defense pleads NOT guilty. I\'m sorry. Objection. I haven\'t finished yet.', 'smile'],
  ],
  witnesses: [
  { id: 'akihito', plate: 'The accused', goal: 'Who is he lying for?', quiet: true,
    finale: { kind: 'who', q: 'He saw a ribbon on the floor, and then he confessed. Who is he protecting?', of: 'hinata toma ada silas', a: 'toma', no: 'No. He wouldn\'t lie for that one. Not this badly.', after: [['me', 'You saw his ribbon, and you thought that it had happened again.']] },
    enter: [['akihito', 'Akihito. I am the accused. It is unpleasantly drafty over here.', 'grave'], ['', 'He puts his hands on the rail, next to each other. They are ink-stained, and thin. I don\'t think that they have ever pushed anything larger than a door.']],
    lines: [
      { id: 'push', t: 'I {pushed it over}. Alone.', face: 'grave', press: [['me', 'Why?'], ['akihito', 'She renewed my books too often. It was a provocation.', 'neutral'], ['', 'It is the worst motive that I have ever written down.']] },
      { id: 'ten', t: 'At ten o\'clock I {was in there}.', face: 'grave', press: [['akihito', 'I couldn\'t sleep.', 'grave']] },
      { id: 'leave', t: 'Nobody else {has anything to do} with it.', face: 'grave', press: [['me', 'Who do you mean?'], ['akihito', 'Nobody. That is what the word means.', 'neutral'], ['', 'He looks at the defense when he says it. It is less than a second.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He says nothing. He is better at it than anybody that I know. I let him win.']] }, { talk: [['', 'I say nothing. Toma holds up the law book, upside down, and points at nothing in particular.'], ['akihito', 'Turn it round, Toma.', 'neutral']] }],
    objections: [
      { id: 'push', line: 'push', with: ['hands', 'B'], show: 'B', rebut: { word: 'Wait', talk: [['hinata', 'It wasn\'t screwed to the wall. Perhaps it only needed a little help.', 'neutral']], answers: [['Seven hundred pounds need more than a little. And there are four hands on the back of it.', true], ['He is stronger than he looks.'], ['It was a very old shelf.']] },
        talk: [['me', 'Two men are needed to move it. There are four hands in the dust. How many do you have?'], ['akihito', 'I was very angry.', 'shock']], becomes: { id: 'push', t: 'I {must have}. Somehow.', face: 'shock', press: [['akihito', 'People can do astonishing things.', 'shock']] } },
      { id: 'ten', line: 'ten', with: ['lamp2', 'C'], show: 'C', rebut: { word: 'Wait', talk: [['hinata', 'I wrote "about ten". I am not a doctor. I may be wrong by an hour.', 'weary']], answers: [['You covered him up at half past nine, and again at eleven. He was asleep for all of it.', true], ['Then we should ask a doctor.'], ['You are never wrong.']] },
        talk: [['me', 'At ten o\'clock you were asleep at Mizuki\'s table. Hinata gave you a blanket. Two of them.'], ['akihito', 'I wondered where the second one had come from.', 'shock'], ['hinata', 'You said "objection" to it.', 'smile']], becomes: { id: 'ten', t: 'I {may have slept} a little.', face: 'shy', press: [['akihito', 'It was a very warm blanket.', 'shy']] } },
    ],
    soft: [{ line: 'leave', with: ['ribbon2', 'thread', 'cards', 'A'], talk: [['', 'Not yet. First he has to run out of his own lies.']] }],
    needs: ['push', 'ten'], breaks: ['akihito', 'shock'],
    broken: [
      ['toma', 'It was my BOOKMARK, Aki!', 'shock'],
      ['akihito', 'Your what?', 'shock'],
      ['toma', 'I was up to page sixty! I left it there on purpose! I was with Hinata until midnight, we were washing up!', 'over'],
      ['', 'I watch him believe it. It goes very slowly, from the top down. When it has reached his knees he holds on to the rail.'],
      ['akihito', 'I thought that if I was quick enough this time...', 'grave'],
      ['toma', 'You were quick. You were so quick. Please never do it again.', 'smile'],
      ['akihito', 'No. I am sorry. I seem to have wasted everybody\'s morning.', 'shy'],
    ],
    leave: [['', 'Toma helps him down from the stand. He is carrying a seven-pound law book in his other arm, and he doesn\'t let go of either.']],
  },
  { id: 'lund', pair: ['ada', 'ida'], photo: 'ida', plate: 'Witnesses two and three', goal: 'What happened at ten o\'clock?',
    finale: [{ kind: 'duel', q: 'They have practiced this all their lives.', rounds: [
      { who: 'ada', t: 'Nobody has seen us!', face: 'worried', a: ['The dust has. Your hands are still in it.', 'I saw you.', 'Somebody always sees something.'] },
      { who: 'ida', t: 'She never did anything for us.', face: 'neutral', a: ['She had asked you to come. It was a surprise.', 'She never did anything for me, either.', 'She was very busy.'] },
      { who: 'ada', t: 'We are only one person! It says so!', face: 'shock', a: ['The registry says so. I can count to two.', 'Then one of you can go home.', 'That is what I have written down.'] }] },
      { kind: 'word', q: 'One person can\'t move that shelf. How did they do it?', a: 'TOGETHER', after: [['me', 'You did it together. You have always done everything together.']] }],
    enter: [['ada', 'Ada Lund!', 'smile'], ['ida', 'Ida Lund.', 'neutral'], ['', 'They stand so close that there is no space between their sleeves. One of them is green, and the other one is red.']],
    lines: [
      { id: 'slept', who: 'ada', t: 'We were {asleep}!', face: 'smile', press: [['ada', 'Like stones!', 'smile'], ['ida', 'At the same time.', 'neutral']] },
      { id: 'never', who: 'ida', t: 'We {never went} to the library.', face: 'neutral', press: [['ida', 'We haven\'t got a card.', 'neutral'], ['', 'It is the truth. It is such a terrible truth that I have to look at my papers for a while.']] },
      { id: 'fell', who: 'ada', t: 'It must have {fallen by itself}.', face: 'worried', press: [['ada', 'Things do! Machines do!', 'worried']] },
    ],
    wait: [{ talk: [['', 'I say nothing. They both breathe in at the same time, and out again.']] }, { talk: [['', 'I say nothing. Ida takes her sister\'s hand. I can\'t tell which of them is holding on.']] }],
    objections: [
      { id: 'never', line: 'never', with: ['A', 'thread'], show: 'A', rebut: { word: 'But', talk: [['ada', 'She asked us! That doesn\'t mean that we went!', 'worried']], answers: [['You left something on the corner of the shelf. One green thread, and one red one.', true], ['It would have been rude not to.'], ['She wrote it down.']] },
        talk: [['me', 'She had asked you to come. "It is a surprise." And you went.'], ['ida', 'She said that it was about our name.', 'neutral'], ['ida', 'The last time that somebody said that to us, they took away one of the beds.', 'neutral']], becomes: { id: 'never', who: 'ida', t: 'We {only wanted to ask} her something.', face: 'neutral', press: [['me', 'What?'], ['ida', 'And us.', 'shock']] } },
      { id: 'fell', line: 'fell', with: ['hands', 'B'], show: 'B', rebut: { word: 'But', talk: [['ada', 'It\'s old! It wasn\'t even screwed on!', 'worried']], answers: [['It has stood there for a hundred years. Then four hands pushed it, all of the same size.', true], ['It was tired.'], ['You should have reported it.']] },
        talk: [['me', 'Two hands, and two hands. They are the same size. The ones on the left are a little higher.'], ['', 'They look at each other. Ada is a finger\'s width taller. Nobody has ever written that down, either.']], becomes: { id: 'fell', who: 'ada', t: 'It was {so easy}, with two.', face: 'shock', press: [['ada', 'I didn\'t think that it would go. I thought that it would only make a noise.', 'shock']] } },
      { id: 'slept', line: 'slept', with: ['letters', 'D'], show: 'D', rebut: { word: 'But', talk: [['ida', 'That isn\'t evidence. That is a question.', 'neutral']], answers: [['It is. You asked it three hundred and eleven times.', true], ['It has gone through the paper.'], ['It is in two colors.']] },
        talk: [['me', '"And us?" You wrote that under what Fumi had said. Once in green, and once in red.'], ['ada', 'She stood up for him! For Takahashi! He had our letter in his hand every single morning!', 'shock'], ['ida', 'He said sorry. He always said sorry. He never once took it.', 'shock']], becomes: { id: 'slept', who: 'ada', t: 'We {couldn\'t sleep}, after that.', face: 'shock', press: [['ada', 'She had it all in her head. All the laws. She could have looked it up for us, any day. We were right there.', 'shock']] } },
    ],
    needs: ['never', 'fell', 'slept'], breaks: ['ada', 'shock'],
    broken: [
      ['ada', 'She helped everybody! She helped the one who never helped us!', 'shock'],
      ['ida', 'She stood there and smiled. She had her hand behind her back. She said, "I have something for you." They always have something for us.', 'shock'],
      ['', 'I have put it off for as long as I could.'],
      ['me', 'This is what she had behind her back.'],
      ['', 'I lay the two cards on the rail, next to each other.'],
      ['ada', '"Ada Lund."', 'shock'],
      ['ida', '"Ida Lund."', 'shock'],
      ['', 'They read them again. Then they change places, and read them the other way round.'],
      ['me', 'Page nine. "A person is whoever says so." She had been looking for it since you were accused. She found it yesterday. They are stamped. They are valid everywhere in Varn.'],
      ['', 'There isn\'t a sound. Ida picks up her card, and holds it against her chest. Ada can\'t. Her hands are shaking too much.'],
      ['ida', 'We are two.', 'shock'],
      ['ada', 'We are two. We are two people. And we both did it.', 'shock'],
    ],
    leave: [['', 'I still have the slip of paper in my pocket. It says "Ada". I had thought of everybody\'s strength, and of who was angry. I had only forgotten to write the other name next to it.', null, 'gut13_ada'], ['', 'I still have the slip of paper in my pocket. It says "Toma". Akihito had thought so, too. We are never going to tell him.', null, 'gut13_toma'], ['', 'They walk back to their places. For the first time since I have known them there is a little space between them.']],
  }],
  debate: { rule: 'mirror', people: 'hinata ada ida toma akihito', q: 'Is it one crime, or two?',
    open: [['hinata', 'I have to ask it. I am sorry. The registry knows only one of them. Is that one person who did it, or two?', 'weary'], ['', 'They answer at the same time. Everything that they say is the other way round.']],
    lines: [
      { id: 'one', who: 'hinata', t: 'On paper they are {one person}.', face: 'neutral', press: [['hinata', 'I know. I know! It is what it says.', 'weary']] },
      { id: 'me', who: 'ada', t: 'You only need one of us. {It can be me}.', face: 'smile', press: [['ada', 'I\'ve said that before. I was good at it.', 'worried']] },
      { id: 'no', who: 'ida', t: 'No. {It was both of us}.', face: 'shock', press: [['ida', 'I want it to say both. I want it to say both, just once.', 'shock']] },
      { id: 'hate', who: 'toma', t: 'Why didn\'t you {ask her}?', face: 'over', press: [['toma', 'She would have done it! You only had to ask! She\'d have been so happy!', 'over']] },
      { id: 'never', who: 'akihito', t: 'They {did ask}. They asked everybody but her.', face: 'grave', press: [['akihito', 'And she noticed by herself. She was only a few days too late. I have the same problem.', 'grave']] },
    ],
    object: [{ id: 'paper', line: 'one', with: ['cards', 'page'], show: 'A', talk: [['me', 'Not any more. Cards 1808 and 1809. It is the last thing that she did.'], ['hinata', 'Then the prosecution accuses two people.', 'weary'], ['', 'I have never seen anybody look so grateful for an accusation.']] }],
    agree: [{ id: 'both', line: 'no', with: ['hands', 'thread'], show: 'B', talk: [['me', 'Four hands. Two colors. It says both.'], ['ada', 'Ida...', 'worried'], ['ida', 'I don\'t want you to do that for me any more.', 'neutral']] }],
    end: [['toma', 'I rest my... What does one rest?', 'over'], ['akihito', 'The case. One rests the case. You did very well.', 'warm']] },
  closing: {
    none: [['hinata', 'Then all we have is a confession. I used to think that that was enough.', 'weary']], some: [['hinata', 'We have half of it. They would know what that feels like.', 'weary']],
    all: [['', 'Akihito is free. He stands in the middle of the room, and doesn\'t know which side he belongs to. Toma pulls out a chair for him.']],
    always: [['judge', TAPES.end], ['', 'This time I had stayed next to the door. I saw the gatekeeper get up. I saw her go out. I counted to eleven. Then the speaker came on.'], ['', 'I didn\'t say anything. Tomorrow is the ninth evening. I have only just counted them.']],
  },
  recon: { cards: [
    { at: '14 March', scene: 'library', who: 'fumi', face: 'calm', t: 'Somebody stands up with a book, for everybody.' },
    { at: '17 March', scene: 'court', who: 'ida', face: 'neutral', t: 'Somebody is accused, and nobody stands up.', gap: 1 },
    { at: '21:30', scene: 'library', who: 'fumi', face: 'smile', t: 'She writes two cards, and asks them to come.', gap: 1 },
    { at: '22:00', scene: 'library', who: 'ada', face: 'shock', t: 'Four hands push, and it is quite easy.', gap: 1 },
    { at: '7:00', scene: 'library', who: 'akihito', face: 'shock', t: 'He sees a ribbon, and is very quick.', gap: 1 },
    { at: '8:30', scene: 'office', who: 'akihito', face: 'grave', t: 'He says that it was him.' }],
    wrong: [{ scene: 'library', who: 'toma', face: 'over', t: 'Toma wants his fourth book back.' }, { scene: 'library', who: 'silas', face: 'smile', t: 'Silas unscrews the shelf from the wall.' }, { scene: 'stacks', who: 'hinata', face: 'neutral', t: 'Hinata wakes Akihito up at ten.' }],
    end: [['', 'She had wanted to show it to me first. "I need one more evening," she had said. I had said that there was no hurry.']] },
  evening: {
    guilty: [{ scene: 'hall', talk: [['', 'There is only one file, and it has his name on it. I stamp what is on my desk.'], ['akihito', 'You know that it wasn\'t me.', 'shock'], ['me', 'Yes.'], ['', 'I have no explanation. I have had nine days of this. He looks at me for a long time. Then he goes and sits down in the cell by himself, because somebody has to do things properly.'], ['toma', 'I\'m going to stay with him.', 'over']] }],
    notguilty: [{ scene: 'hall', talk: [['', 'Not guilty. I stamp it so hard that the table jumps.'], ['akihito', 'You will break it.', 'neutral'], ['me', 'I hope so.'], ['', 'Ada and Ida go down to the cells without being asked. I hear two doors. One after the other. They have taken one each.']] }],
    pending: [{ scene: 'hall', talk: [['', 'It is the wrong name on the right file. I can\'t stamp that in any direction.'], ['akihito', 'That is the most honest thing that I have ever seen you do.', 'neutral'], ['', 'Ada and Ida go down to the cells without being asked. I hear two doors. They have taken one each.']] }],
  },
  report: 'A person is whoever says so. I have written down two names. I would have liked to tell her that it worked. The file is closed.', leans: true,
  after: [['', 'The coat is still hanging on the hook behind me. I have hung mine over it for weeks. It is a good hook.'], ['', 'I have been thinking about nine evenings.']],
});
Object.values(CASES[CASES.length - 1].evening).forEach(e => e.push({ scene: 'library', talk: [['', 'We put the books back. Seven hundred pounds, in the right order. It takes us until midnight.'], ['', 'On the last shelf there is a gap, as wide as a hand. Nobody knows what belongs there. We leave it open.', null], ['', '"I won\'t forget this," she had said to me. I had thought that it was going to be the other way round.', null, 'p2_fumiwe'], ['', '"That meant a lot," she had said. She had laughed. It was almost a sound.', null, 'p2_fumiloud']] }));
