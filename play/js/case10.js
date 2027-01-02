/* PART TWO, SECOND CASE: THE PARCEL.

   WHAT REALLY HAPPENED
     13 March        In court Takahashi calls Silas names, for Mizuki. Silas doesn't forget it.
     14 March  6:30  The gatekeeper puts a parcel into the messenger's basket: "For Silas. To be opened by hand." There is a paper knife in it.
               7:05  Takahashi comes down the lower stairs with it. Silas is out, and waiting. Akihito is there to check the cells.
               7:06  Silas opens the parcel, with one hand behind his back. He says: "She didn't even turn round."
               7:07  Takahashi hits him. Then again. Akihito holds Silas by both wrists, from behind, and doesn't say that it should stop.
                     Toma comes down the steps and sees the knife in the sleeve. He shouts. Akihito looks up, and his right hand lets go.
               7:08  Silas stabs Takahashi. He had carried the knife down the stairs himself. He had never once asked what was in a parcel. */
CASES.push({
  title: 'The Parcel', accused: 'Silas', day: 'second', date: 73, dock: 'gunman', part: 2, free: 3, busy: ['akihito', 'toma', 'fumi'], mute: ['akihito'],
  before: ['cloth', 'named', 'guilty9', 'end_open'],
  morning: {
    prologue: { kind: 'yesterday', words: '14 March', steps: [
      { scene: 'hall', talk: [
        ['', 'Nobody has missed us. In the morning there are voices on the other side of the gate, and then there aren\'t.'],
        ['takahashi', 'Good morning! There\'s post.', 'smile'],
        ['me', 'From where?'],
        ['takahashi', 'It was in the basket. It\'s only from inside. But it\'s post!', 'smile'],
        ['', 'He has four blankets, a book, and a small parcel. He is nearly himself. It is the first time since yesterday.']],
        choose: [
          { t: 'Tell him to be careful', x: 'Silas has been looking at him.', flag: 'p2_careful', tie: { takahashi: [5, 0] }, talk: [['takahashi', 'I called him a piano. I think that he\'s forgotten about it.', 'worried']] },
          { t: 'Tell him that he was brave', x: 'In court, yesterday.', flag: 'p2_brave', tie: { takahashi: [10, 5] }, talk: [['takahashi', 'Was I? I thought that I was only loud.', 'smile'], ['', 'He runs the last bit of the corridor, so that it will be early.']] },
          { t: 'Ask what is in the parcel', x: 'Nobody ever asks him to ask.', flag: 'p2_asked', tie: { takahashi: [0, 0] }, talk: [['takahashi', 'It doesn\'t say. I never ask. It\'s not for me to ask!', 'smile'], ['', 'I have heard that sentence before. It was about some tea.']] }] },
      { scene: 'stairs', talk: [
        ['', 'It is eight minutes past seven. I hear somebody shout one word, down there. And then a noise like a bag that is put down.'],
        ['', 'I run. The third step has been mended.'],
        ['', 'Takahashi is sitting against the wall. He is holding his stomach with both hands, very carefully, as if it belonged to somebody else.'],
        ['takahashi', 'I\'m all right. I\'m only... Is the book for Fumi still dry?', 'shock'],
        ['me', 'It is dry.'],
        ['takahashi', 'Oh, good.', 'smile'],
        ['', 'He isn\'t late. He has never once been late.'],
        ['', 'He still has my glove in his pocket. I had thought that I had lost it. I leave it where it is.', null, 'takahashi_heart']] },
    ] },
    before: [['', 'Half past eight. Kei has washed his hands for a very long time.'], ['kei', 'There was nothing that I could do. I did all of it anyway.', 'hollow']],
    after: [
      ['hinata', 'He was my first case. Did you know that? Nine months ago. He had delivered a letter to the wrong door, and he had already cried. I let him off. It is the only time that I ever did.', 'weary'],
      ['', 'He isn\'t smiling. He doesn\'t look as if he remembers how it is done.'],
      ['hinata', 'Silas says that he was defending himself. He has a broken nose. There are two witnesses, and neither of them will talk to me.', 'neutral'],
      ['me', 'Who?'],
      ['hinata', 'Akihito, and his brother.', 'weary'],
      ['', 'Akihito is sitting on the stairs. I say good morning to him. He looks at his hands.'],
      ['', 'He doesn\'t say one word. Not then, and not for the rest of the day.'],
    ],
  },
  brief: { what: 'This morning Takahashi took a parcel down to the cells. There was a fight, and Silas stabbed him. Silas says that it was self-defense. Akihito was holding Silas by both hands when it happened.',
    who: [['silas', 'Accused. He has a broken nose.'], ['takahashi', 'The messenger. He had brought a parcel.'], ['akihito', 'He held Silas. He doesn\'t speak.'], ['toma', 'His brother. He was on the stairs.'], ['fumi', 'She has asked for five minutes.']], ask: 'Where did the knife come from?' },
  docs: {
    A: { name: 'The label', w: 260, cls: 'receipt', html: `<h4>One parcel</h4><p class="hand red2">For Silas. Lower stairs.</p><p class="hand red2">To be opened by hand.</p><p><small>Red ink. The lines are drawn with a ruler. There is no sender.</small></p>` },
    B: { name: 'His round', w: 250, cls: 'log', html: `<h3>14 March</h3><p class="row hand"><b>6:30</b> Basket, entrance hall</p><p class="row hand"><b>6:50</b> Robing: 4 blankets</p><p class="row hand"><b>7:05</b> Silas: 1 parcel</p><p class="row hand"><b>7:15</b> Fumi: 1 book (don't be late!)</p><p class="row hand"><b>7:30</b> Biscuit</p>` },
    C: { name: 'Kei\'s note', w: 250, cls: 'medical slip', photo: 'kei', html: `<h3>City infirmary</h3><p><small>Takahashi, 14 March</small></p><p class="hand">One wound. A short blade, held low. K.</p><p class="hand">His own hands: two fingers broken, from hitting. He was right-handed, and he had never done it before. K.</p>` },
    D: { name: 'Law, page 212', w: 280, cls: 'notice', html: `<h3>On holding</h3><p>"Whoever holds another, so that no one be hurt, has no part in what is done by the one who is held."</p><p>"Silence is not consent. Silence is silence."</p><p><small>There is a bookmark in it. It is a library card.</small></p>` },
  },
  notes: {
    wrapping: { t: 'Torn with one hand', x: 'The parcel was already open when the fight began. The paper lies under the spots of blood, and not on top of them.', from: 'The lower stairs' },
    knife: { t: 'A paper knife', x: 'The knife has the seal of the court on it. There are three of them in the building, for opening letters. It fits into the box of the parcel exactly.', from: 'The lower stairs' },
    wrists: { t: 'One wrist', x: 'Silas has the marks of four fingers on his left wrist, and a thumb. There is nothing on the right one. That hand was free.', from: 'The sickroom' },
    ribbon: { t: 'A red ribbon', x: 'Toma\'s ribbon lay at the bottom of the stairs, behind the door. He only loses it when he runs.', from: 'The lower stairs' },
    said: { t: 'What he said first', x: 'Before anybody had hit anybody, Silas told Takahashi: "She didn\'t even turn round."', from: 'The cells' },
    biscuit: { t: 'For later', x: 'In his pocket there was half a biscuit, wrapped up. It says "for later" on it, and the day after tomorrow.', from: 'The sickroom' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'Four people were at the bottom of those stairs. One is dead, one is lying, and two don\'t say anything.'], ['', 'I am not sure yet who is who.']],
    with: { hinata: [['hinata', 'I would like to do this one properly. I owe him a proper one.', 'weary']] },
    suspects: ['Who has sent that parcel?', 'hinata toma kei gate silas'],
    goals: [['C wrists', 'What happened in that minute?'], ['wrapping knife', 'Where did the knife come from?'], ['A B', 'Who brought it down there?'], ['said', 'How did the fight begin?'], ['ribbon', 'Who else was there?'], ['D', 'What does the law say about somebody who holds a man?']],
    rooms: {
      stairs: { things: [
        { id: 'wrap', t: 'Brown paper', x: .36, y: .74, p: 'box', gives: 'wrapping', talk: [['', 'The parcel. It isn\'t cut open, it is torn, by somebody who only used one hand.'], ['', 'There are spots of blood on the floor, from a nose. They are on the paper as well. So the paper was lying here first.'], ['', 'There is a small box in it, lined with cotton wool. It has the shape of something long.']] },
        { id: 'label', t: 'The label', x: .54, y: .8, p: 'paper', gives: 'A', talk: [['', '"For Silas. Lower stairs. To be opened by hand." In red ink. Somebody has used a ruler, for one line.'], ['', 'I have seen that red before. Everybody in this building has.']], with: { hinata: [['hinata', 'No sender. He would never have noticed. He only ever read who it was for.', 'weary']] } },
        { id: 'knife', t: 'The knife', x: .7, y: .68, p: 'knife', gives: 'knife', needs: 'wrapping', no: [['', 'A knife. It is smaller than I thought. I want to know first how it got here.']], talk: [['', 'It has the seal of the court on the handle. One opens letters with it.'], ['', 'I put it into the little box. It fits. The cotton wool closes around it like a hand.']] },
        { id: 'bow', t: 'Something red', x: .17, y: .78, p: 'bow', gives: 'ribbon', talk: [['', 'A ribbon, behind the door at the bottom. It still has one of its two bows.'], ['', 'He ties it without a mirror. It never comes off, unless he runs.']] }] },
      cells: { things: [{ id: 'plank', t: 'A plank', x: .52, y: .66, p: 'box', when: 'guilty9', talk: [['', 'Akihito nailed it across this door last night. Somebody has taken the nails out again, and laid them next to each other, by size.']] },
        { id: 'bunk', t: 'His blanket', x: .52, y: .72, p: 'bed', when: '!guilty9', talk: [['', 'Folded, with the corners on top of each other. He got up early today. He was waiting for something.']] }],
        people: { silas: { x: .78, face: 'closed', hi: [['silas', 'It was him or me. You can see my nose.', 'closed']], topics: [
          { q: 'Tell me how it began', gives: 'said', talk: [['silas', 'He comes down here with his post. I say something to him. He hits me.', 'calm'], ['me', 'What did you say to him?'], ['silas', 'I said that she didn\'t even turn round.', 'calm'], ['', 'He watches me while he says it. He wants to know whether it works on me, too.']] },
          { q: 'You waited for him', needs: 'wrapping', talk: [['silas', 'I like to get a letter.', 'smile']] },
          { q: 'Why him?', talk: [['silas', 'He called me out of tune. In front of everybody.', 'calm'], ['', 'I look for the joke in his face. There isn\'t one.']] }] } } },
      ward: { things: [
        { id: 'pocket', t: 'His pockets', x: .3, y: .7, p: 'tray', gives: 'biscuit', talk: [['', 'String. A list of rooms. Half a biscuit in a piece of paper.', null, 'p2_half'], ['', 'String. A list of rooms. A biscuit in a piece of paper, and I know that there wasn\'t one for him.', null, '!p2_half'], ['', 'It says "for later", and then a date. It is the day after tomorrow. He had thought that we would be here longer than the rest of us did.']] },
        { id: 'round', t: 'His list for today', x: .5, y: .62, p: 'paper', gives: 'B', talk: [['', '"7:05, Silas, one parcel." He has ticked it. He has done it before he went down, so that he wouldn\'t forget.'], ['', 'The next one isn\'t ticked. "Fumi, one book. Don\'t be late!"']] }],
        people: { kei: { x: .82, face: 'hollow', hi: [['kei', 'Two days, two people. I had forgotten what that is like. No. I hadn\'t.', 'hollow']], topics: [
          { q: 'What did you see on Takahashi?', gives: 'C', talk: [['kei', 'One wound. He had broken two fingers on that man\'s face. He had the thumb inside his fist. Nobody had ever shown him.', 'hollow']] },
          { q: 'And on Silas?', gives: 'wrists', talk: [['kei', 'A nose. And marks on his left wrist, from being held. Four fingers and a thumb.', 'neutral'], ['me', 'And on the right one?'], ['kei', 'Nothing.', 'neutral'], ['kei', 'You think that is odd. So do I. I have written it into the margin.', 'neutral']] },
          { q: 'When did you last sleep?', talk: [['kei', 'I don\'t. It is a system.', 'neutral'], ['', 'His hands are very steady. It is the rest of him that isn\'t.']], choose: [
            { t: 'Make him sit down', x: 'Somebody has to.', flag: 'p2_keisit', tie: { kei: [10, 0] }, talk: [['', 'He sits for four minutes. He counts them.'], ['kei', 'She makes me do that, too. Sayaka. She holds the door shut until I have eaten something.', 'flustered']] },
            { t: 'Ask about Sayaka', x: 'He has flour on his collar.', flag: 'p2_keiflour', tie: { kei: [5, 0], sayaka: [5, 0] }, talk: [['kei', 'I don\'t know what you mean.', 'flustered'], ['', 'He brushes it off, in the wrong place.']] }] }] } } },
      library: { things: [{ id: 'law', t: 'A very large book', x: .34, y: .62, p: 'book', needs: 'ribbon', no: [['', 'A law book, open. Fumi has put her hand on the page. She isn\'t ready to show me yet. I should find out first who was there.']], gives: 'D', talk: [['', 'Page two hundred and twelve. "On holding." Somebody has put a library card there, as a bookmark.'], ['', 'I didn\'t know that we had a law about it. Nobody has ever used it.']] }],
        people: {
          fumi: { x: .84, hi: [['', 'She is sitting between the two brothers and the door. She is not a large person. It doesn\'t look as if anybody would get past her.']], topics: [
            { q: 'Can I talk to them?', talk: [['fumi', '(You can talk. They won\'t. Akihito hasn\'t, since it happened.)', 'calm'], ['fumi', '(I have read two thousand books about the law. I had nothing else to read. I thought that it might be good for something.)', 'calm']] },
            { q: 'What do you want to do?', talk: [['fumi', 'I would like to speak today.', 'shock'], ['', 'Out loud. Toma turns his head. I think that the books do, too.']], choose: [
              { t: '"Then you will."', x: 'I can make room.', flag: 'p2_speak', tie: { fumi: [10, 5] }, talk: [['fumi', '(Thank you. I shall need some water.)', 'smile']] },
              { t: '"It will be loud in there."', x: 'It will.', flag: 'p2_loud', tie: { fumi: [5, 0] }, talk: [['fumi', '(I know. I have been quiet near loud people all my life. One learns where to stand.)', 'calm']] }] }] },
          toma: { x: .6, face: 'over', hi: [['', 'He is holding half of a bow in his fist. He holds it the way one holds a rail.']], topics: [
            { q: 'Is this yours?', needs: 'ribbon', talk: [['toma', 'I must have lost it yesterday. I\'m sorry. I\'m always losing it.', 'over'], ['', 'He had it on at breakfast.']] },
            { q: 'How is your brother?', talk: [['toma', 'He isn\'t angry. When he is angry, he talks.', 'over'], ['', 'Akihito is looking at his hands. He turns them over, and looks at the other side.']], choose: [
              { t: 'Sit down next to Akihito', x: 'And don\'t say anything either.', flag: 'p2_silent', tie: { akihito: [10, 10], toma: [5, 0] }, talk: [['', 'I sit there for a quarter of an hour. Our shoulders touch. He doesn\'t move away.']] },
              { t: 'Tie the ribbon for Toma', x: 'He can\'t do it with his hands like that.', flag: 'p2_tie', tie: { toma: [10, 10] }, talk: [['', 'I have never tied a bow for anybody. It comes out crooked.'], ['toma', 'It feels right.', 'smile'], ['', 'It is. It is exactly as crooked as his.']] }] }] } } },
    },
    bell: [['', 'The brothers come in together. Toma has his hand on Akihito\'s sleeve, as if one of them were blind.'], ['hinata', 'There is no Prosecutor today. I will sit there, because there is a chair. But somebody else will have to be clever.', 'weary'], ['fumi', '(I have brought my own book.)', 'calm']],
  },
  open: [
    ['judge', TAPES.open],
    ['', 'This time I was looking at the last row when it began. The gatekeeper\'s chair was empty.'],
    ['hinata', 'Takahashi. Messenger. Twenty-two. He was early for everything.', 'weary'],
    ['', 'It is Akihito\'s turn. He stands up. He opens his mouth. Then he sits down again.'],
    ['', 'Toma stands next to him. He isn\'t allowed to, and nobody says so.'],
    ['fumi', 'The defense would like me to speak for it. If nobody minds.', 'calm'],
    ['', 'We all lean forward. Then we notice that we didn\'t have to.'],
  ],
  witnesses: [
  { id: 'silas', plate: 'The accused', goal: 'Was it really self-defense?',
    finale: { kind: 'duel', q: 'He has an answer for everything. So do you.', rounds: [
      { t: 'He hit me first!', face: 'closed', a: ['You had already opened the parcel.', 'He only hit you twice.', 'It doesn\'t look too bad.'] },
      { t: 'They were holding my hands!', face: 'calm', a: ['One of them was free.', 'Not very tightly.', 'He is a lawyer. He is allowed to.'] },
      { t: 'I only wanted to frighten him!', face: 'smile', a: ['Then you would have let him see the knife.', 'He was frightened already.', 'You frighten everybody.'] },
      { t: 'He insulted me!', face: 'shock', a: ['He was twenty-two, and he called you a piano.', 'You should have complained about it.', 'I didn\'t hear anything.'] }], after: [['me', 'You had opened the parcel before he touched you. You were waiting for him with a knife in your sleeve.']] },
    enter: [['silas', 'You know my name. I\'d like it noted that I\'m the one who\'s bleeding.', 'closed'], ['', 'He has a bandage across his nose. Kei has put it on straight. He would put it on straight for anybody.']],
    lines: [
      { id: 'self', t: 'It was {self-defense}.', face: 'closed', press: [['me', 'He had a parcel in his hands.'], ['silas', 'And then he had fists.', 'calm']] },
      { id: 'found', t: 'The knife was {lying there}.', face: 'calm', press: [['me', 'On the stairs?'], ['silas', 'You\'d be surprised what people leave lying about in here.', 'smile']] },
      { id: 'hands', t: 'And he {held my hands}. Both of them.', face: 'calm', press: [['silas', 'That one. The lawyer. From behind. Ask him why he didn\'t say stop. He could see it all very well. He just stood there, and looked.', 'smile'], ['', 'Everybody turns to Akihito. He looks straight ahead.'], ['toma', 'Leave him alone!', 'over']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He touches his nose.'], ['silas', 'He hit like a postman. I\'ll give him that. He always rang twice.', 'smile'], ['', 'Nobody laughs. Hinata has closed his eyes.']] }, { talk: [['', 'I say nothing. Fumi turns a page for me, very quietly, and points at a line.']] }],
    objections: [
      { id: 'self', line: 'self', with: ['wrapping', 'said'], show: 'C', talk: [['me', 'The paper was already on the floor when your nose began to bleed. You had opened the parcel first.'], ['me', 'And you had told him that she didn\'t even turn round. Before anybody had hit anybody.'], ['silas', 'That\'s only conversation.', 'calm']], becomes: { id: 'self', t: 'I was {waiting for him}.', face: 'calm', press: [['silas', 'He called me out of tune. I wanted to hear him say it without an audience.', 'calm']] } },
      { id: 'found', line: 'found', with: ['A', 'knife', 'B'], show: 'A', rebut: { word: 'Wait', talk: [['hinata', 'A label isn\'t a knife. It could have been a cake.', 'neutral']], answers: [['It fits into the box. The cotton wool still has its shape.', true], ['Nobody sends him cakes.'], ['Takahashi would have noticed.']] },
        talk: [['me', 'It came in the parcel. Somebody sent you a knife, and wrote "to be opened by hand" on it.'], ['me', 'And Takahashi brought it to you. He ticked it off.'], ['', 'I hear somebody breathe in, behind me. I think that it is all of them.'], ['silas', 'He said, "Here you are, please."', 'closed']], becomes: { id: 'found', t: 'Somebody {looks after me}.', face: 'smile', press: [['me', 'Who?'], ['silas', 'I don\'t talk about clients.', 'smile']] } },
      { id: 'hands', line: 'hands', with: ['wrists', 'C'], show: 'C', rebut: { word: 'No', talk: [['silas', 'He held me. Look at my wrist! You can count his fingers.', 'calm']], answers: [['On that one. What about the other one?', true], ['They are very tidy fingers.'], ['Then he should have held you longer.']] },
        talk: [['me', 'There are marks on your left wrist. There is nothing on the right one. He had let go of it.'], ['silas', 'Then ask him why.', 'smile'], ['', 'I do. Akihito shakes his head, very slowly. It isn\'t a no. He just can\'t find the word.']], becomes: { id: 'hands', t: 'He {let go}. Nobody asked him to.', face: 'smile', press: [['silas', 'Maybe he wanted to see it, too.', 'smile'], ['toma', 'That isn\'t true!', 'shock']] } },
    ],
    needs: ['self', 'found', 'hands'], breaks: ['silas', 'closed'],
    broken: [
      ['silas', 'Fine. I knew what was in it. I had it up my sleeve by the time he was angry.', 'closed'],
      ['silas', 'You insult a man\'s ear, you insult his work. Nobody does that.', 'calm'],
      ['', 'He says it quite reasonably. I think that this is the most frightening thing about him. He thinks that it is a reason.'],
      ['hinata', 'He was twenty-two.', 'weary'],
      ['silas', 'I was nineteen.', 'calm'], ['', 'Nobody asks him when that was.'],
    ],
    leave: [['silas', 'He did apologize, you know. When I had done it. He said "Oh, sorry."', 'closed'], ['', 'It is a full minute before anybody can do anything.']],
  },
  { id: 'toma', plate: 'Witness two', goal: 'What is he so sorry for?',
    finale: { kind: 'word', q: 'Toma saw something in a sleeve. What did he shout?', a: 'KNIFE', after: [['me', 'You shouted "knife". And your brother looked up.']] },
    enter: [['toma', 'Toma. I\'m sorry. I haven\'t done anything yet, I\'m only sorry already.', 'over'], ['', 'He has to let go of Akihito\'s sleeve to come up here. It takes him two tries.']],
    lines: [
      { id: 'up', t: 'I was {still upstairs}.', face: 'over', press: [['toma', 'I heard it. I heard it from upstairs.', 'over'], ['', 'He has never been able to lie. They convicted him before he had the chance to learn it.']] },
      { id: 'aki', t: 'My brother {did nothing wrong}.', face: 'calm', press: [['toma', 'He was holding on so that nobody gets hurt. That\'s what he does. He holds on to things. For nine years, if he has to.', 'calm']] },
      { id: 'fault', t: 'It was {my fault}.', face: 'over', press: [['me', 'What was?'], ['toma', 'I don\'t know. All of it. It usually is.', 'over']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He twists half a ribbon around his finger until the tip goes white.']] }, { talk: [['', 'I say nothing. Down there Akihito has stood up. He doesn\'t seem to know it.']] }],
    objections: [
      { id: 'up', line: 'up', with: ['ribbon'], show: 'A', talk: [['me', 'Your ribbon was at the bottom of the stairs, behind the door. You only lose it when you run.'], ['toma', 'I thought that I could get there in time. I used to be so fast.', 'shock']], becomes: { id: 'up', t: 'I was {on the last step}.', face: 'shock', press: [['toma', 'I could see his sleeve. Nobody else could.', 'shock']] } },
      { id: 'fault', line: 'fault', with: ['D', 'wrists'], show: 'D', rebut: { word: 'But', talk: [['toma', 'But if I hadn\'t shouted, he wouldn\'t have looked up!', 'shock']], answers: [['And if you had said nothing, you would have to live with that instead.', true], ['You could have shouted more quietly.'], ['It was a very short word.']] },
        talk: [['me', 'You warned them. Your brother turned round, because it was your voice. He has been listening for it for nine years.'], ['me', 'There is a law about this. Nobody has ever used it. Page two hundred and twelve.'], ['fumi', '"Whoever holds another, so that no one be hurt, has no part in what is done by the one who is held."', 'calm']], becomes: { id: 'fault', t: 'It was {nobody\'s fault} up there?', face: 'over', press: [['me', 'It was the fault of the man with the knife. And of whoever sent it.']] } },
    ],
    soft: [{ line: 'aki', with: ['D', 'wrists', 'C', 'knife', 'said', 'ribbon', 'A', 'B', 'wrapping', 'biscuit'], talk: [['', 'No. I agree with him. I won\'t object to that.']] }],
    needs: ['up', 'fault'], breaks: ['toma', 'shock'],
    broken: [
      ['toma', 'I shouted. Aki looked up at me. Only for a second. He looked so worried.', 'shock'],
      ['toma', 'And his hand opened.', 'over'],
      ['', 'In the first row Akihito puts his face into both of those hands.'],
      ['toma', 'He thinks that it was him. I think that it was me. We didn\'t know how to tell you that it can\'t be both.', 'over'],
    ],
    leave: [['toma', 'He was so nice to me, Takahashi. He asked me if I wanted my stairs back.', 'over']],
  }],
  debate: { rule: 'temper', people: 'hinata silas toma fumi kei akihito', q: 'Is Akihito to blame?',
    open: [['silas', 'You all want it to be me. But there were two of us holding that boy\'s life, and one let go.', 'smile'], ['fumi', 'May I?', 'calm'], ['', 'She stands up. She has a very large book, and she doesn\'t open it.']],
    lines: [
      { id: 'helped', who: 'silas', t: 'He {helped me}. He held still, and he watched.', face: 'smile', press: [['silas', 'Thirty seconds. He could have said one word.', 'smile']] },
      { id: 'dots', who: 'akihito', t: '{. . .}', face: 'grave', press: [['', 'I wait. He looks at me. There is a whole sentence in it, and I can\'t read it.'], ['toma', 'He says that he should have said stop. He has been saying it since this morning. You just can\'t hear it.', 'over']] },
      { id: 'holding', who: 'fumi', t: 'Holding a man {isn\'t hurting} him.', face: 'calm', press: [['fumi', 'I have looked it up. I have looked everything up. I had thirty-eight years.', 'calm']] },
      { id: 'angry', who: 'hinata', t: 'If he was silent, then {he agreed}. That is how we have always done it.', face: 'weary', press: [['hinata', 'I don\'t like it, either. I am telling you what it says on the wall in my room.', 'weary']] },
      { id: 'tired', who: 'kei', t: 'People {freeze}. I see it every night.', face: 'hollow', press: [['kei', 'One\'s hands do something, and one watches them. It isn\'t a decision.', 'hollow'], ['', 'He looks at his own.']] },
      { id: 'brother', who: 'toma', t: 'If he goes to a cell, {I\'m going too}.', face: 'over', press: [['toma', 'I know where everything is down there.', 'over']] },
    ],
    object: [{ id: 'silence', line: 'angry', with: ['D'], show: 'D', rebut: { word: 'Wait', talk: [['hinata', 'It has been the custom of this court for thirty years.', 'weary']], answers: [['It has also been the custom to have a dead man read it out.', true], ['Customs are nice.'], ['Thirty years isn\'t long.']] },
      talk: [['me', 'The same page. "Silence is not consent. Silence is silence."'], ['fumi', 'Somebody wrote that down for him. Two hundred years ago. They must have known somebody like him.', 'smile']] }],
    agree: [{ id: 'hold', line: 'holding', with: ['wrists', 'D'], show: 'D', rebut: { word: 'No', talk: [['silas', 'Words. You weren\'t there, little book lady.', 'smile']], answers: [['No. But your wrist was.', true], ['She was in the library.'], ['She reads very fast.']] },
      talk: [['me', 'He held on to you hard enough to leave four fingers and a thumb. That isn\'t a man who is helping.'], ['fumi', 'He was the only one in that corridor who tried to stop anything. He merely began at the wrong end.', 'calm'], ['', 'It is the longest speech that she has made in her life. She sits down. Her hands are shaking, and she puts the book on top of them.']] }],
    end: [['', 'Akihito looks at her, and then at me. He moves his lips. I think that it is a "thank you". It doesn\'t make any sound.']] },
  closing: {
    none: [['hinata', 'We owe him more than that.', 'weary']], some: [['hinata', 'It isn\'t enough. It never was.', 'weary']],
    all: [['fumi', 'I have nothing further. I have never said that before. It feels very grand.', 'calm']],
    always: [['judge', TAPES.end], ['', 'One of us sends him knives. One of us opens his door. And then that one of us comes and sits down with the others.']],
  },
  recon: { cards: [
    { at: '6:30', scene: 'hall', who: 'takahashi', face: 'smile', t: 'There is post in the basket.' },
    { at: '7:05', scene: 'stairs', who: 'takahashi', face: 'neutral', t: 'He brings a parcel, and doesn\'t ask.', gap: 1 },
    { at: '7:06', scene: 'stairs', who: 'silas', face: 'calm', t: 'The parcel is opened with one hand.', gap: 1 },
    { at: '7:07', scene: 'stairs', who: 'akihito', face: 'shock', t: 'Somebody holds on, and says nothing.', gap: 1 },
    { at: '7:08', scene: 'stairs', who: 'toma', face: 'shock', t: 'Somebody shouts, and a hand opens.', gap: 1 },
    { at: '7:15', scene: 'library', who: 'fumi', face: 'calm', t: 'A book doesn\'t come. It is never late.' }],
    wrong: [{ scene: 'stairs', who: 'silas', face: 'shock', t: 'He finds a knife on the third step.' }, { scene: 'cells', who: 'akihito', face: 'grave', t: 'He tells Silas what to do.' }, { scene: 'hatch', who: 'takahashi', face: 'smile', t: 'He opens the parcel, to have a look.' }],
    end: [['', 'He carried it down there himself. I hope that he never understood that. I think that he did.']] },
  evening: {
    guilty: [{ scene: 'cells', talk: [['', 'We take the door off a cupboard, and the beams out of the canteen. By evening there is so much wood in front of that cell that one can\'t see the lock any more.'], ['silas', 'I can hear you all through this, you know. It\'s a very good room.', 'calm']] }],
    notguilty: [{ scene: 'cells', talk: [['', 'Nobody believes me when I say it. Silas laughs, and then he notices that I have stamped it.'], ['silas', 'I think that I\'ll stay down here all the same. I don\'t like the way the big one looks at me.', 'closed'], ['', 'The big one is Toma. He is holding a plank.']] }],
    pending: [{ scene: 'cells', talk: [['', 'I don\'t know who sent the parcel. I won\'t close half of it. We put a beam in front of his door, and then another one.'], ['silas', 'You want the one with the red ink. I\'d want that, too.', 'calm']] }],
  },
  report: 'He was early for everything. He never asked what was in it. I should have asked for him. The file is closed.', leans: true,
  after: [['', 'There is a parcel on my desk. It is a book for Fumi. It is still dry.'], ['', 'I take it up to her myself. I run the last bit.']],
});
/* after the trial, Fumi. What she says depends on what one has said to her */
{ const talk = { scene: 'library', talk: [['fumi', '(You let me finish. People don\'t, usually. They think that I have stopped.)', 'calm']], choose: [
  { t: '"We couldn\'t have done it without you."', x: 'It is true.', flag: 'p2_fumiwe', tie: { fumi: [15, 5] }, talk: [['', 'She takes off her glasses, and cleans them, and puts them on again. They weren\'t dirty.'], ['fumi', '...I won\'t forget this.', 'smile']] },
  { t: '"You were very loud."', x: 'With respect.', flag: 'p2_fumiloud', tie: { fumi: [10, 10] }, talk: [['fumi', 'Was I?', 'shock'], ['', 'She laughs. It is almost a sound.'], ['fumi', '...That meant a lot.', 'smile']] },
  { t: 'Only nod', x: 'She would understand.', flag: 'p2_fuminod', tie: { fumi: [5, 0] }, talk: [['', 'She nods, too. Then she opens the book to the page with the card in it, and leaves it open.']] }] };
  Object.values(CASES[CASES.length - 1].evening).forEach(e => e.push(talk, { scene: 'library', talk: [['', 'On the way out I see that there is light in the last row. Ada and Ida are standing there. They have been listening.'], ['ida', 'She knows all the laws.', 'neutral'], ['ada', 'All of them. By heart.', 'worried'], ['', 'They say it very quietly. I think that they are impressed.']] })); }
