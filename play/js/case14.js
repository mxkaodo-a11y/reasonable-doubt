/* PART TWO, THE LAST CASE: THE NINTH EVENING. What happened is written at the top of js/case9.js.

   WHY SHE DID IT
     For nine evenings in January somebody had said good evening to her, and she had sent him back. She did what the book said. In February the whole
     city heard what had come of that, and everybody was horrified. At her. And then they all walked past her gate again, and nobody said good evening.
     So she wrote them all home. She wanted to see who would come and ask for whom, and for how long. If nobody asked, then it hadn't only been her.
     And somebody did ask. Two men, every evening at ten past six. She wrote it down. She couldn't let them in, either. They weren't on the list.
     She let Silas out because he asked her politely where his friend was. She sent him the knife because he had said good evening.
     The key has been in the lining of Haas's coat since the first evening. Anybody who had thought of him would have found it.

   The endings       `end_all`     everybody is written into the book again, and the gate opens
                     `end_name`    somebody asks her what she is called. Only if she trusts the player
                     `end_stay`    somebody has to sit there. The player does
                     `end_nobody`  there was never anybody in here, and nothing has happened */
CASES.push({
  title: 'The Ninth Evening', accused: 'The gatekeeper', day: 'last', date: 79, dock: 'gatedock', part: 2, last: true, silent: true, busy: [],
  before: ['cloth', 'named', 'guilty9', 'guilty10', 'notguilty11', 'pending12', 'notguilty13', 'end_open', 'p2_fumiwe'],
  morning: {
    prologue: { kind: 'yesterday', words: '20 March', steps: [
      { scene: 'roof', talk: [
        ['', 'It is the twentieth of March. I have been up here since five. One can see all of Varn. Nobody down there looks up.'],
        ['', 'Far out, on the Point, there is a light. It goes on, and off, and on again. I count along. It isn\'t the usual rhythm.'],
        ['', 'I can\'t read it. But somebody has been awake all night to do it.']] },
      { scene: 'office', talk: [
        ['', 'I sit down at my desk, and write down the evenings, one below the other. The twelfth. The thirteenth. Today is the ninth.'],
        ['', 'I know somebody who had nine evenings.'],
        ['', 'The coat is hanging behind my chair. I have hung my own things over it for nine days. I have been cold, and I have looked at it, and I have thought: I ought to give that to somebody.']] },
    ] },
    before: [['', 'There is a knock. All of them are standing outside. There aren\'t many.']],
    after: [
      ['akihito', 'Somebody has opened the cells. Somebody has sent a knife. Somebody presses that button. I have made a list of everybody who it could be, and I have crossed out the dead.', 'grave'],
      ['hinata', 'It is a very short list. It is you, and us, and a woman who sits at a window.', 'neutral'],
      ['toma', 'I said good evening to her yesterday. She dropped her pen.', 'calm'],
      ['', 'Ada and Ida have come up from the cells. They stand at the back. There is a good deal of room around them.'],
      ['ida', 'We would like to help. We know that it doesn\'t change anything.', 'neutral'],
      ['', 'I have kept all of my slips. On one of them, from the very beginning, it says "the gatekeeper". I had folded it up, and had laughed at myself.', null, 'gut9_gate'],
      ['', 'I have kept my slips. The one about the parcel says "the gatekeeper". I had thought: but she never leaves her window.', null, 'gut10_gate !gut9_gate'],
      ['me', 'I am going to charge her. Today. I want to have all of it on the table before ten past six.'],
      ['akihito', 'Why ten past six?', 'neutral'],
      ['me', 'Because that is when he used to ask.'],
    ],
  },
  brief: { what: 'For nine days somebody has kept us locked in. The same person has let a killer out of his cell, has sent him a knife, and has made a dead man speak. Six people are dead. She has never touched any of them.',
    who: [['gate', 'Accused. She keeps the book.'], ['silas', 'He doesn\'t talk about clients.'], ['haas', 'Examiner. He asked her for nine evenings, in January.'], ['hinata', 'He is on my side.'], ['akihito', 'So is he.'], ['toma', 'And so is he.']], ask: 'Why? And where is the key?' },
  docs: {
    A: { name: 'The invitation', w: 260, cls: 'notice', html: `<h3 class="red2">Your file</h3><p class="hand red2">will be returned to you.</p><p class="hand red2">12 March, five o'clock. Be on time.</p><p><small>Red ink. Every line has been drawn with a ruler. Everybody has got the same one.</small></p>` },
    B: { name: 'The label', w: 250, cls: 'receipt', html: `<h4>One parcel</h4><p class="hand red2">For Silas. Lower stairs.</p><p class="hand red2">To be opened by hand.</p><p><small>From the case of Takahashi.</small></p>` },
    C: { name: 'The book, 12 March', w: 280, cls: 'log', html: `<h3>Gone home</h3><p class="row hand red2">Ada Ida Lund, 17:00</p><p class="row hand red2">Akihito, 17:00. Fumi, 17:00</p><p class="row hand red2">Hinata, 17:00. Kei, 17:00</p><p class="row hand red2">Mizuki. Sayaka. Syuri. Takahashi</p><p class="row hand red2">Toma, 17:00. The examiner, 17:00</p><p><small>Somebody who was still here had to write that. She isn't in it.</small></p>` },
    D: { name: 'The book, January', w: 280, cls: 'log', html: `<h3>8 to 16 January</h3><p class="row hand red2"><b>18:10</b> Somebody. He has gone home.</p><p class="row hand red2"><b>18:10</b> Somebody. He has gone home.</p><p class="row hand red2"><b>18:10</b> Somebody. He said good evening.</p><p class="row hand red2">And so on. Nine lines.</p><p class="row hand red2"><b>17 January</b> It is very quiet.</p>` },
  },
  notes: {
    ink: { t: 'Red ink, and a ruler', x: 'In the lodge there are a ruler and a bottle of red ink. They fit the invitation, the label, and the register of the cells.', from: 'The lodge' },
    button: { t: 'Three buttons', x: 'There are three buttons under her counter: "Open", "Again", "Over". A wire goes up to the Judge\'s room. The speaker only ever speaks when she isn\'t in the court.', from: 'The lodge' },
    cellkey: { t: 'An oily key', x: 'On her board hangs the key of Silas\'s cell. It is the only one that has been oiled.', from: 'The lodge' },
    asked: { t: 'Two men', x: 'On the last page of her book: "18:10. Two men at the gate. They ask for all of them." It is there eight times, once for every evening.', from: 'The lodge' },
    coat: { t: 'In the lining', x: 'The key of the gate is in the coat of J. Haas. It has been there since the first evening. Nobody has thought of him.', from: 'My office' },
    noname: { t: 'She isn\'t in it', x: 'There is no line for the gatekeeper in her own book. In all those years nobody has ever written her in, or out.', from: 'The lodge' },
    nine: { t: 'Nine small lines', x: 'On the bench inside the gate somebody has scratched nine lines into the wood, in January. Next to them there are eight new ones, in red.', from: 'The gate' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'She has to be at the gate until six. That is the rule. And so nobody is going to be in the lodge behind it, if somebody keeps her talking.'], ['toma', 'I can do that. I can say good evening for a very long time.', 'smile']],
    with: {
      akihito: [['akihito', 'When this is over I am going to buy an umbrella. A whole one. I thought that I would tell somebody.', 'warm']],
      hinata: [['hinata', 'I found him, you know. On that bench. I had walked past him for three evenings, and I had waved.', 'weary']],
      toma: [['toma', 'I told her that I like her hat. It is a very good hat. It was easy.', 'smile']] },
    goals: [['A ink', 'Who has invited all of us?'], ['cellkey B', 'Who opened the cell, and who sent the knife?'], ['button', 'Who makes the Judge speak?'], ['C asked', 'Is nobody looking for us?'], ['D nine', 'Why nine evenings?'], ['coat', 'Where is the key of the gate?']],
    rooms: {
      gate: { n: 'The lodge', s: 'lodge', first: [['', 'A very small room. A chair, a counter, a clock. One can see everybody from here. I hadn\'t thought about that: that she sees all of us, twice a day, for a moment.']], things: [
        { id: 'book', t: 'The book', x: .36, y: .68, p: 'book', gives: 'C', talk: [['', 'The twelfth of March. I read all of our names. Six of them belong to people who are lying under sheets in the stacks.'], ['', 'They went home at five o\'clock. It is in the book.']] },
        { id: 'jan', t: 'The pages for January', x: .5, y: .7, p: 'paper', needs: 'C', no: [['', 'There are some loose pages. I want to read the book first.']], gives: 'D', talk: [['', 'Nine pages have been taken out, and read so often that they have gone soft. They aren\'t in the right order any more.']],
          game: { kind: 'order', q: 'Nine evenings. How did it go?', tip: 'Begin with the first evening.', items: ['"Somebody asked. He has gone home already."', '"Somebody again. He said good evening."', '"Somebody. He asked how I was."', '"Somebody. He was very cold."', '"He didn\'t come today. It is very quiet."'] },
          after: [['', '"He asked how I was."'], ['', 'I read that line several times. I don\'t think that anybody has ever asked her that before. Or since.']], with: { akihito: [['akihito', 'I walked past as well. I had my collar up. One doesn\'t see much like that. That is what it is for.', 'grave']] } },
        { id: 'last', t: 'The last page', x: .62, y: .66, p: 'paper', needs: 'D', no: [['', 'There is something on the very last page, too. One after the other.']], gives: 'asked', talk: [['', '"12 March, 18:10. Two men at the gate. They ask for all of them. I said: gone home."'], ['', '"13 March, 18:10. The same two. They don\'t believe it."'], ['', '"14 March, 18:10. They have brought a third one. She has brought tea."'], ['', 'It goes on like that. Every evening. I know who it is. I have to read it out loud to somebody, or I won\'t believe it.'], ['', 'Somebody has been asking for us the whole time.']], with: { toma: [['toma', 'They\'re out there? Now? They came back?', 'shock'], ['', 'Nobody had come back for him. Not for nine years. He reads the page again, with his finger.']], hinata: [['hinata', 'That is all that it would have taken. Two people who don\'t believe it.', 'weary']] } },
        { id: 'ink', t: 'A ruler and some ink', x: .24, y: .72, p: 'bottle', gives: 'ink', talk: [['', 'Red. I draw a line with it, on the back of my hand. I have seen that line on a parcel, and in the register of the cells, and on a very polite card.']] },
        { id: 'keys', t: 'The board with the keys', x: .83, y: .46, p: 'key', gives: 'cellkey', talk: [['', 'They hang there by size. One of them shines. It has been oiled, so that it doesn\'t make a noise. It is from the cells.'], ['', 'There is one hook at the top that is empty. It says "Gate" above it.']] },
        { id: 'buttons', t: 'Under the counter', x: .7, y: .84, p: 'buttons', gives: 'button', talk: [['', 'Three buttons. "Open." "Again." "Over." The middle one is the most worn.'], ['', 'I had wondered how he always knew when I had made a mistake.']] },
        { id: 'name', t: 'A small sign', x: .14, y: .5, p: 'slate', gives: 'noname', needs: 'C', no: [['', 'A little sign stands on the counter, facing inward. I will look at it when I have seen the book.']], talk: [['', '"You are talking to:", and then nothing. There is room for a name. Somebody has dusted it every day.'], ['', 'I look for her in the book. In the old one, and in the one before that. Thirty years of people. She isn\'t in any of them.']] }], people: {} },
      hall: { s: 'gate', n: 'The bench', things: [{ id: 'bench', t: 'Lines in the wood', x: .3, y: .74, p: 'knife', gives: 'nine', talk: [['', 'The bench is on the inside. He sat here. He scratched a line into it for every evening.'], ['', 'There are nine. Next to them there are eight new ones. Those are red, and have been drawn with a ruler.'], ['', 'She is counting, too.']] }],
        people: { gate: { x: .78, hi: [['gate', 'Name?', 'calm'], ['me', 'You know my name.'], ['gate', 'You\'ve gone home.', 'grin']], topics: [
          { q: '"Good evening."', talk: [['', 'I have been past here a hundred times. I have nodded. I have said "hm".'], ['me', 'Good evening.'], ['gate', '...', 'wild'], ['gate', 'Good evening.', 'empty'], ['', 'She straightens her pen. It was straight.']], flag: 'p2_goodevening', tie: { gate: [15, 0] } },
          { q: 'How are you?', needs: 'D', talk: [['', 'It is quite a while before she moves.'], ['gate', 'That isn\'t a question for the gate.', 'wild'], ['me', 'I am not asking the gate.'], ['gate', 'I\'m cold. I\'ve always been cold. There\'s a draft.', 'empty']], flag: 'p2_howareyou', tie: { gate: [15, 0] } },
          { q: 'What is your name?', needs: 'noname', when: 'gate+', talk: [['gate', 'It isn\'t in the book.', 'calm'], ['me', 'I know. I am asking you.'], ['', 'She looks behind her, to see whether there is somebody else.'], ['gate', 'I had one. When I was small. It\'s a long time since anybody has needed it.', 'empty'], ['', 'She doesn\'t say it. But she has thought of it. I can see it in her face, like a light in a house where nobody lives.']], flag: 'p2_askedname', tie: { gate: [10, 0] } },
          { q: 'Show her the small coat', when: 'trace13 !p2_askedname', talk: [
            ['', 'I put it on the counter. It is gray, and has brass buttons, and would fit somebody who is nine.'], ['gate', 'That\'s too small.', 'calm'], ['', 'And then she looks at it again.'],
            ['gate', 'There used to be somebody like that in here. At the window. They had told her to wait until somebody has been found.', 'empty'],
            ['me', 'Thirty years ago. I have read the letter.', null, 'trace11'], ['me', 'Somebody had measured her, on the stairs. And then they stopped.', null, 'trace10'], ['me', 'She drew a picture of herself. It is still there, in the hall, as high as my knee.', null, 'trace9'],
            ['gate', 'Did they ever find somebody?', 'empty'], ['', 'I don\'t know what to say to her. There is a name in the collar. She covers it with her hand, before I can read it out. She leaves the hand there.']], flag: 'p2_askedname', tie: { gate: [10, 0] } },
          { q: 'Open the gate', talk: [['gate', 'For whom?', 'grin'], ['', 'I look at her. I have got no answer that is in her book.']] }] } } },
      office: { things: [
        { id: 'card', t: 'My invitation', x: .36, y: .66, p: 'paper', gives: 'A', talk: [['', 'It was the same as everybody\'s. "Be on time." I had been on time. I had been rather pleased about it.']] },
        { id: 'label', t: 'What is left of a parcel', x: .54, y: .62, p: 'box', gives: 'B', talk: [['', 'The label that Takahashi carried down the stairs. I had put it into my drawer, because I didn\'t know what else to do with it.']] },
        { id: 'coat', t: 'The coat on the hook', x: .9, y: .42, p: 'none', gives: 'coat', needs: 'D', no: [['', 'The coat of J. Haas. I have hung my jacket over it, every evening. I ought to do something about it. Later.']], talk: [
          ['', 'I take away my jacket. I take away my scarf. There he is.'],
          ['', 'I know that lining. In January there were four words in it. I put my hand in.'],
          ['', 'It is cold, and it is heavy, and it is as long as my palm.'],
          ['', 'I don\'t take it out. I stand there, and I hold on to it, inside the coat, the way one holds somebody\'s hand.'],
          ['', 'Nine days. It has been hanging behind my chair for nine days. Mizuki was alive. Takahashi had thirteen biscuits. I had only needed to be cold, or curious, or sorry, for a single minute.'],
          ['', 'I think that she wants me to know that. I think that this is the whole case.']] }], people: {} },
      cells: { things: [], people: {
        silas: { x: .3, face: 'closed', hi: [['silas', 'You\'re fewer.', 'closed'], ['me', 'Yes.'], ['silas', 'That wasn\'t me. Not the last ones.', 'calm'], ['', 'I know. I am surprised that he wants me to.']], topics: [
          { q: 'Did she tell you that he was dead?', talk: [['silas', 'She said, "Your friend is upstairs." I asked how he was. She said, "He\'s always in."', 'closed'], ['', 'He laughs. It doesn\'t come out right. He notices. He has always had a very good ear.']] },
          { q: 'Would you do something for me?', talk: [['silas', 'I\'ve got a price.', 'smile'], ['me', 'I want you to tell the truth, in there. I can\'t pay.'], ['silas', 'Nobody\'s ever asked me for that one.', 'calm']], choose: [
            { t: 'Offer him the photograph', x: 'Two boys at a piano.', flag: 'p2_photo', tie: { silas: [20, 0] }, talk: [['', 'He takes it by the edges. He puts it into the inside pocket, on the left.'], ['silas', 'All right.', 'closed']] },
            { t: 'Remind him of Takahashi', x: 'He said sorry to you.', flag: 'p2_remind', tie: { silas: [5, 0] }, talk: [['silas', 'I know what he said.', 'closed'], ['', 'He turns to the wall. After a while he nods at it.']] }] }] },
        ida: { x: .74, hi: [['', 'They have a door each. They have left both of them open.']], topics: [
          { q: 'How are you?', talk: [['ida', 'We\'re going to prison. Both of us. They will need two beds.', 'neutral'], ['', 'She has pinned the card to her coat, like a medal.'], ['ida', 'I would rather be one person, and have her back. I wanted you to know that. I never thought that I would say it.', 'shock']] }] } } },
      canteen: { things: [{ id: 'table', t: 'The long table', x: .36, y: .62, p: 'tray', talk: [['', 'Hinata has laid it for fourteen. He noticed halfway through. He hasn\'t taken anything away.']] }],
        people: {
          hinata: { x: .68, face: 'weary', topics: [{ q: 'Are you ready?', talk: [['hinata', 'If it opens, I shall have to answer for all of it. The tapes. Nozomi. Haas. Toma. I have been thinking about what to wear.', 'weary']], choose: [
            { t: '"I will be there."', x: 'In the first row.', flag: 'p2_bethere', tie: { hinata: [10, 10] }, talk: [['hinata', 'You will tell the truth about me.', 'weary'], ['me', 'Yes.'], ['hinata', 'And then you will still be there?', 'shy'], ['me', 'Yes.'], ['', 'He puts down the cup. He has only washed it once.']] },
            { t: '"You will have to do that by yourself."', x: 'He will.', flag: 'p2_byself', tie: { hinata: [5, 0] }, talk: [['hinata', 'I know. I was hoping that you would say it. Everybody else has always been so nice.', 'weary']] }] }] },
          akihito: { x: .88, face: 'neutral', topics: [{ q: 'What will you do afterward?', talk: [['akihito', 'Lose cases. Slowly, with lunch.', 'neutral'], ['', 'He turns a page that he hasn\'t read.']], choose: [
            { t: '"You could ask me to lunch."', x: 'He could.', flag: 'p2_lunch', tie: { akihito: [10, 10] }, talk: [['akihito', 'I had that on my list. I had crossed it out.', 'shy'], ['me', 'Write it down again.'], ['', 'He really does. He shows it to me. "Lunch." It is underlined.']] },
            { t: '"You will win one, some day."', x: 'I am quite sure.', flag: 'p2_winone', tie: { akihito: [10, 0] }, talk: [['akihito', 'How exhausting.', 'warm']] }] }] },
          toma: { x: .5, face: 'calm', topics: [{ q: 'What is the first thing that you will do?', talk: [['toma', 'Be late. On purpose. For something small.', 'smile']], choose: [
            { t: '"Be late for me."', x: 'I can wait.', flag: 'p2_belate', tie: { toma: [10, 10] }, talk: [['toma', 'How late?', 'smile'], ['me', 'A quarter of an hour.'], ['toma', 'That\'s a lot! I\'ll try. I\'ll probably run.', 'smile']] },
            { t: '"Bring back your books."', x: 'Somebody should.', flag: 'p2_bringback', tie: { toma: [10, 0] }, talk: [['toma', 'All four. And I\'ll pay the fine. She\'d have liked that.', 'over']] }] }] } } },
    },
    bell: [['', 'It is four o\'clock. I ring the bell myself. The gatekeeper comes in, with the book under her arm, and wants to go to the last row.'], ['me', 'Not there, please.'], ['', 'I point to the dock. She looks at it for a while. Then she opens her book, and looks for herself on the page.'], ['gate', 'I\'m not here.', 'calm'], ['me', 'Then it won\'t take long.']],
  },
  open: [
    ['', 'We wait for the speaker. It stays quiet. It stays quiet for so long that Toma begins to laugh.'],
    ['', 'She is sitting in the dock. She can\'t press anything from there.'],
    ['hinata', 'This court is in session. I have always wanted to say it with my own voice.', 'neutral'],
    ['akihito', 'For Mizuki. For Takahashi. For Syuri, and for Sayaka, and for Kei. For Fumi. For an examiner, and for a registrar. I have nothing to read out today. That is the whole opening.', 'grave'],
    ['gatedock', 'They\'ve all gone home.', 'calm'],
    ['me', 'We are going to go through them one by one.'],
  ],
  witnesses: [
  { id: 'silas', plate: 'The lower stairs', goal: 'Who was his client?',
    finale: { kind: 'who', q: 'Somebody opened his cell, and sent him a knife in the post. Who?', of: 'hinata gate toma akihito', a: 'gate', no: 'No. That one doesn\'t own a ruler.', after: [['me', 'It was the gate. It was her, both times.']] },
    enter: [['silas', 'Silas. Nobody\'s called me as a witness before. It\'s generally the other chair.', 'calm'], ['', 'He isn\'t leaning on anything today.']],
    lines: [
      { id: 'open', t: 'My door {was simply open}.', face: 'smile', press: [['silas', 'That\'s a habit. Give me a minute.', 'closed']] },
      { id: 'post', t: 'And I {got some post}.', face: 'calm', press: [['me', 'Did you know who it was from?'], ['silas', 'It was very neat. I like that in a parcel.', 'calm']] },
      { id: 'client', t: 'I don\'t {talk about clients}.', face: 'closed', press: [['silas', 'It\'s the only rule I\'ve got. If I drop that I\'m just somebody who kills people.', 'closed'], ['', 'He hears it. It is out before he can do anything about it.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He puts his hand on his jacket, on the left, where something flat is.', null, 'p2_photo'], ['', 'I say nothing. He looks up at the bench. There is nobody there. He knows that by now.', null, '!p2_photo']] }, { talk: [['', 'I say nothing. In the dock she has begun to rule a line on her own sleeve.']] }],
    objections: [
      { id: 'open', line: 'open', with: ['cellkey'], show: 'B', talk: [['me', 'On her board there is one key that has been oiled. It is yours.'], ['silas', 'I said to her, "Good evening. I had a friend who works here." I was only being polite.', 'closed'], ['silas', 'She dropped her pen. Then she went and got the key.', 'closed']], becomes: { id: 'open', t: 'She {let me out}.', face: 'closed', press: [['silas', 'She told me which door to knock on. She even told me to comb my hair.', 'closed']] } },
      { id: 'post', line: 'post', with: ['B', 'ink'], show: 'B', rebut: { word: 'Name?', talk: [['gate', 'Lots of people use red.', 'grin']], answers: [['Lots of people do. Only one of them needs a ruler for a single line.', true], ['It is a popular color.'], ['Then I will ask everybody.']] },
        talk: [['me', 'The label, the invitation, and the register of the cells. It is all the same ink, and the same ruler.'], ['silas', 'I\'d said that he had insulted me. Only to have a chat. She writes everything down, that one. In the morning there\'s a parcel.', 'closed']], becomes: { id: 'post', t: 'She {looks after people}.', face: 'closed', press: [['silas', 'If they say good evening. I don\'t think that there\'s a lot more to it.', 'closed']] } },
    ],
    soft: [{ line: 'client', with: ['A', 'C', 'D', 'asked', 'coat', 'button', 'noname', 'nine', 'cellkey', 'B', 'ink'], talk: [['', 'I leave him that one. He will let go of it by himself.']] }],
    needs: ['open', 'post'], breaks: ['silas', 'shock'],
    broken: [['silas', 'All right. She never paid. So I suppose that she isn\'t a client.', 'closed'], ['silas', 'She never told me that he was dead, either. She let me go up there with my hair combed.', 'shock'], ['gatedock', 'He\'s always in. It\'s in the book.', 'grin'], ['silas', 'I killed a girl for that. She was writing about me. She\'d put "polite".', 'shock'], ['', 'He takes off his one glove. He puts it on the rail, and leaves it there.']],
    leave: [['silas', 'I don\'t want to be let out again. If anybody\'s asking.', 'closed']],
  },
  { id: 'gate', plate: 'The accused', goal: 'Why did she do it?',
    finale: [{ kind: 'duel', q: 'Nobody has ever contradicted her.', rounds: [
      { t: 'It\'s in the book.', face: 'grin', a: ['The book didn\'t freeze. He did.', 'I can\'t read your writing.', 'Books can be burned.'] },
      { t: 'I only did what it says.', face: 'grin', a: ['You are the one who writes it.', 'It doesn\'t say anything.', 'Then I will read it again.'] },
      { t: 'Nobody has asked me to open!', face: 'wild', a: ['Two men have. Eight times.', 'You should have guessed.', 'It was too cold for that.'] },
      { t: 'You all walked past him, too!', face: 'wild', a: ['Yes. We did. I did.', 'That was different.', 'I was in a hurry.'] }] },
      { kind: 'last', q: 'She has written all of it down. She has never said it.', lines: [['He had gone home!', 'grin'], ['It was in the book!', 'wild'], ['Nobody else asked, either!', 'empty']], final: ['He asked', 'for nine evenings', 'and we all walked past'] }],
    enter: [['gate', 'Name?', 'calm'], ['me', 'That is my question, today.'], ['gate', 'The gatekeeper. It\'s on the door.', 'calm'], ['', 'She has put the book in front of her on the rail, and both hands on top of it. Without the window around her she is quite small.']],
    lines: [
      { id: 'nobody', t: 'I have {never touched} anybody.', face: 'grin', press: [['me', 'That is true.'], ['gate', 'They did it all by themselves. I only kept the door shut.', 'grin'], ['', 'I look at the others. None of them can look at me.']] },
      { id: 'sat', t: 'I {sat with you}, every time. In the last row.', face: 'calm', press: [['gate', 'I came to every single one. I\'ve never been invited to anything before.', 'calm']] },
      { id: 'alone', t: 'And {nobody has asked} for you.', face: 'grin', press: [['gate', 'Nine evenings. I\'ve listened. I\'ve got a very good window.', 'grin'], ['', 'She says it a little too quickly.']] },
      { id: 'key', t: 'The key is {where it belongs}.', face: 'grin', press: [['me', 'Where is that?'], ['gate', 'Anybody could have had it. On the first evening. They only had to think of him.', 'wild']] },
    ],
    wait: [{ talk: [['', 'I say nothing. She looks at the clock.'], ['gate', 'It\'s nearly time.', 'calm'], ['me', 'For what?'], ['', 'She doesn\'t answer. She is listening to something.']] }, { talk: [['', 'I say nothing. She says "good evening", very quietly, to see what it is like. I don\'t think that it was meant for me.']] }],
    objections: [
      { id: 'sat', line: 'sat', with: ['button'], show: 'C', talk: [['me', 'You came late, every time. And you went out early. In between there was a voice from the ceiling.'], ['me', 'There are three buttons under your counter. The middle one is the most worn.'], ['gate', 'It was so quiet in there. Somebody has to say when it begins.', 'calm'], ['hinata', 'That is what I thought, too.', 'weary'], ['', 'They look at each other. I don\'t think that anybody has ever understood either of them so well, or wanted it less.']], becomes: { id: 'sat', t: 'Somebody {has to say} when it begins.', face: 'calm', press: [['gate', 'Otherwise people just stand around.', 'calm']] } },
      { id: 'alone', line: 'alone', with: ['asked'], show: 'C', talk: [['me', '"Ten past six. Two men at the gate. They ask for all of them." You have written it down yourself. Eight times.'], ['', 'Everybody has got up. Toma is holding on to the back of a chair.'], ['gate', 'They weren\'t on the list.', 'wild'], ['me', 'They came back every evening.'], ['gate', 'They don\'t give up! I told them, they\'ve gone home! They said, "Then we will ask again tomorrow."', 'wild'], ['', 'Her voice breaks at "tomorrow". Somebody else has said that sentence to her before.']], becomes: { id: 'alone', t: 'They {keep on asking}.', face: 'empty', press: [['gate', 'Nobody did that for him. I thought that nobody does.', 'empty']] } },
      { id: 'key', line: 'key', with: ['coat'], show: 'D', talk: [
        ['', 'I have brought the coat. I lay it over the rail in front of me. I put my hand into the lining, and take it out again.'],
        ['', 'It makes a noise when I put it down. It is a very large key.'],
        ['hinata', 'Where was that?', 'neutral'],
        ['me', 'Behind my chair.'],
        ['akihito', 'Since when?', 'grave'],
        ['me', 'Since the first evening.'],
        ['', 'Nobody says it. I can see every one of them count. They all get to six.']], becomes: { id: 'key', t: 'It was {in his coat}.', face: 'empty', press: [['gate', 'He left it here. Nobody ever came to fetch it. I thought, if one of them is sorry. Only one. Then they can go.', 'empty']] } },
    ],
    soft: [{ line: 'nobody', with: ['A', 'B', 'C', 'D', 'ink', 'cellkey', 'nine', 'noname', 'coat', 'asked', 'button'], talk: [['gate', 'Is there blood on it?', 'grin'], ['', 'There isn\'t. It is true. She has never touched anybody. That was also what we had said, in February.']] }],
    needs: ['sat', 'alone', 'key'], breaks: ['gate', 'wild'],
    broken: [
      ['gate', 'He said good evening to me. Every time. He was so cold, and he said good evening.', 'empty'],
      ['gate', 'I said that he had gone home. I did what it says. And then you all came in here, and you were horrified. At me!', 'wild'],
      ['gate', 'You had walked past him! All of you! I saw it! I see everybody! Him, and him, and you, three times, with your collar up!', 'wild'],
      ['', 'She isn\'t wrong. That is what is so terrible about it. I had "three times" in a note, in February. It had won me the case.'],
      ['gate', 'So I wrote you all home. I wanted to see who comes. I wanted to see that nobody comes. Then it wouldn\'t only have been me.', 'empty'],
      ['me', 'And they came.'],
      ['gate', 'And they came.', 'empty'],
      ['gate', 'On the first evening! At ten past six! I didn\'t know what to do. It isn\'t in the book, what one does then.', 'wild'],
      ['toma', 'You open the gate.', 'over'],
      ['gate', 'Nobody ever told me that.', 'empty'],
    ],
    leave: [['', 'It is half past five. She asks whether she may go back to her window. She says that she doesn\'t want to miss it.']],
  }],
  debate: { rule: 'absent', people: 'hinata gate toma ada ida akihito', q: 'What is in the book?',
    open: [['gate', 'It\'s never wrong. I can read it to you.', 'calm'], ['akihito', 'Then read it to us. All of it. And wherever it says "nobody", we are going to say who it was.', 'grave']],
    named: [['', 'I have said all of their names. It is the first time in nine days that somebody has said them one after the other.'], ['', 'She has stopped reading. Her finger is still on the line.'], ['gate', 'There were so many of them.', 'empty']],
    lines: [
      { id: 'n1', who: 'gate', t: 'In the stacks there was [nobody|Mizuki], and {nobody has asked} about it.', face: 'calm', press: [['toma', 'I did. I asked who would put the files back.', 'over']] },
      { id: 'n2', who: 'gate', t: '[Nobody|Takahashi] fell on {the stairs}.', face: 'calm', press: [['hinata', 'He was early for everything.', 'weary']] },
      { id: 'n3', who: 'gate', t: 'At the window sat [nobody|Syuri]. It is {in the book}.', face: 'grin', press: [['ida', 'She sewed us each a coat. Each.', 'neutral']] },
      { id: 'right', who: 'gate', t: 'And so the book {is never wrong}.', face: 'grin', press: [['gate', 'Where would there be room for that?', 'grin']] },
      { id: 'n4', who: 'gate', t: 'In the ward there were [nobody|Sayaka] and [nobody|Kei], and {they are resting}.', face: 'wild', press: [['hinata', 'No. Please. Not that word.', 'weary']] },
      { id: 'n5', who: 'gate', t: 'And [nobody|Fumi] has a card for {everybody}.', face: 'empty', press: [['ada', 'She had one for us.', 'shock']] },
      { id: 'wait', who: 'toma', t: 'At ten past six {they will ask again}.', face: 'smile', press: [['toma', 'They said so. "Then we will ask again tomorrow." It\'s tomorrow!', 'smile']] },
      { id: 'write', who: 'akihito', t: 'A book is only what {somebody writes} into it.', face: 'book', press: [['akihito', 'I have waited for nine years for somebody to correct one line. It took a minute and a half.', 'grave']] },
      { id: 'tired', who: 'ada', t: 'Can {two people} sign it?', face: 'worried', press: [['ada', 'We\'ve never signed anything twice.', 'worried']] },
      { id: 'lunch', who: 'hinata', t: 'I should have told them {at lunch}.', face: 'weary', press: [['hinata', 'I always thought that there was going to be a better moment.', 'weary']] },
      { id: 'both', who: 'ida', t: 'We {aren\'t nobody}.', face: 'neutral', press: [['ida', 'I can prove it. I have a card.', 'neutral']] },
    ],
    object: [{ id: 'wrong', line: 'right', with: ['D', 'C', 'noname'], show: 'D', rebut: { word: 'Name?', talk: [['gate', 'Show me. Show me one line that is wrong.', 'wild']], answers: [['"Seventeen hundred. The examiner has gone home." Good evening.', true], ['They are all a little crooked.'], ['It is the wrong shade of red.']] },
      talk: [['', 'She looks at the line. She looks at me. I stand quite still, so that she can compare us.'], ['gate', 'Good evening.', 'empty']] }],
    agree: [{ id: 'asking', line: 'wait', with: ['asked'], show: 'C', talk: [['me', 'They will be there in half an hour. And they aren\'t on your list. And they don\'t care.'], ['', 'Everybody looks at the clock. I have never seen so many people love a clock.']] }],
    end: [['', 'She closes the book. Then she opens it again, on an empty page, and turns it round, so that it is facing me. She puts the pen next to it.'], ['gate', 'You do it. I don\'t know how it goes.', 'empty']] },
  closing: {
    none: [['hinata', 'We know that it was her. We only can\'t say it.', 'weary']], some: [['hinata', 'It will do. It has always had to.', 'weary']],
    all: [['akihito', 'I have nothing to add. I find that I am not even tired.', 'neutral']],
    always: [['', 'It is time for the speaker. We all wait for it, one last time.'], ['hinata', 'Questioning is over.', 'weary'], ['', 'He says it himself. He doesn\'t cough.']],
  },
  recon: { cards: [
    { at: '8 January', scene: 'gate', who: 'haas', face: 'calm', t: '"Good evening. I would like to go home."' },
    { at: '16 January', scene: 'gate', who: 'gate', face: 'calm', t: 'Nine evenings, and everybody walks past.', gap: 1 },
    { at: 'March', scene: 'lodge', who: 'gate', face: 'calm', t: 'Somebody rules thirteen cards, in red.', gap: 1 },
    { at: '12 March', scene: 'office', t: 'A key is put into the lining of a coat.', gap: 1 },
    { at: '18:10', scene: 'gate', who: 'saal', face: 'uneasy', t: 'Two men ask for all of them.', gap: 1 },
    { at: '22:00', scene: 'cells', who: 'silas', face: 'calm', t: 'Somebody says good evening, and is let out.', gap: 1 },
    { at: '20 March', scene: 'office', t: 'Somebody puts a hand into the coat.' }],
    wrong: [{ scene: 'chamber', who: 'hinata', face: 'smile', t: 'Hinata presses the button again.' }, { scene: 'roof', who: 'toma', face: 'shock', t: 'The key is thrown off the roof.' }, { scene: 'gate', who: 'silas', face: 'smile', t: 'Silas pays her for a door.' }],
    end: [['', 'It is a small story. Somebody was polite, and nobody was listening. It happened twice.']] },
  papers: {
    all: { head: 'FOURTEEN PEOPLE FOUND IN COURT', lead: 'Two sailors and a cook have not believed a book. For nine evenings they had asked at the gate for their friends. "One simply asks again," Captain Saal said.', more: 'Eight are alive. The examiner, {misname}, read out the names of the others in the street. It took a long time. Nobody walked past.', side: [['Wanted', 'A librarian. Must be quiet. Must not be.'], ['Found', 'Four library books, nine years overdue. The fine has been paid.']] },
    nobody: { head: 'NOTHING HAS HAPPENED', lead: 'The Court of Closure was closed for nine days, for cleaning. The Notice has been assured that there was nobody in the building.', more: 'The examiner, {misname}, had been at home the whole time. Several people have moved away, and have not left an address.', side: [['For rent', 'Bakery, Cooper Street. Oven cold.'], ['For rent', 'Window, opposite.']] },
  },
  report: () => G.flags.end_nobody ? 'There was nobody here. Nothing has happened. The file is closed.' : G.flags.end_stay ? 'Good evening. Good evening. Good evening.' : 'They were here. I have written down all of their names. The file is open.', leans: true,
  after: [
    ['', 'I take the coat down from the hook. I put it on. It is warm. There is a good deal of room in it.', null, 'end_all'],
    ['', 'I take the coat down from the hook. I take it to her, where she is. It was always cold in there.', null, 'end_name'],
    ['', 'There is a hook in the lodge, too. I hang up the coat. Somebody is coming. I put down my pen, and I look up.', null, 'end_stay'],
    ['', 'There is a coat on the hook behind me. I look at it every evening. I ought to do something about it.', null, 'end_nobody'],
  ],
  endings: {
    end_all: { t: 'All Present', x: 'They are in the book.' }, end_name: { t: 'A Name', x: 'Somebody has asked her.' },
    end_stay: { t: 'Good Evening', x: 'Somebody is at the gate.' }, end_nobody: { t: 'Nobody', x: 'It is very quiet.' } },
  evening: {},
});
{ const c = CASES[CASES.length - 1], gate = { scene: 'gate', talk: [
  ['', 'It is nine minutes past six. We are all standing at the gate. The book is lying on the counter, open, and the key is lying on top of it.'],
  ['', 'I can hear steps outside. Two people, and a third one, with something that rattles on a tray.'],
  ['orraway', 'Good evening!'], ['captain', 'We have come to ask for our friends. Again.'],
  ['', 'Toma has put both hands over his mouth. Akihito has hold of his collar. Hinata is crying, and looks as if he hasn\'t noticed.'],
  ['gate', 'It has to be in the book. What shall I write?', 'empty'], ['', 'She looks at me. Everybody does. I pick up the pen.']],
  choose: [
    { t: 'All fourteen names', x: 'Every one of them. Also the six.', flag: 'end_all', talk: [
      ['', 'I write slowly. Mizuki. Takahashi. Syuri. Sayaka. Kei. Fumi. Then the rest of us. Below "Gone home" I put a line through the word "home", and then through the word "gone".'],
      ['', '"Here," I write. It is a short word. I press so hard that it goes through to the next page.'], ['gate', 'Then I have to open it.', 'wild'], ['me', 'Yes.'], ['', 'The lock is new. It turns quite easily. It would have turned quite easily all along.']] },
    { t: 'Ask her for her name', x: 'And write it down first.', when: 'p2_askedname', flag: 'end_name', talk: [
      ['me', 'I will begin with you. What are you called?'], ['', 'It is so quiet that one can hear the tea steaming on the other side.'], ['gate', 'Edda.', 'empty'], ['', 'She says it as if she were not sure how it is pronounced.'],
      ['', 'I write it at the very top. "Edda. Here." She reads it. She puts one finger on it, like somebody who wants to know whether the stove is hot.'], ['gate', 'Good evening, Edda.', 'empty'],
      ['', 'And then she takes the key, and opens the gate herself. All the way. She holds it open for every one of us. She says our names.'], ['', 'When the police come she is still standing there. She asks them if they would like to sign in.']] },
    { t: 'Everybody else. Not me', x: 'Somebody has to sit here. I would say good evening.', flag: 'end_stay', talk: [
      ['', 'I write them all down, one after the other. Then I sit down on her chair.'], ['akihito', 'What are you doing?', 'shock'], ['me', 'There will always be a gate here. I would like it to be somebody who looks up.'],
      ['', 'She stands in front of her own window. She has never seen it from that side. She doesn\'t know which way to go.'], ['me', 'Good evening. You can go home now.'], ['gate', 'Is it in the book?', 'empty'], ['me', 'It doesn\'t have to be.']] },
    { t: '"Nobody"', x: 'Nobody was here. Nothing has happened. Everybody can go home.', flag: 'end_nobody', talk: [
      ['', 'I think about what comes next. The police, and the trials. Hinata. The twins. The six sheets in the stacks. All the people who will read it, and be horrified, and walk on.'],
      ['', 'A closed file is a kindness. I have heard that somewhere.'], ['', 'I don\'t write anything. I close the book, and I give it back to her. It has been right all along.'], ['gate', 'There. You see?', 'grin'], ['', 'She opens a small door in the big one. We go out one by one, with our collars up. Nobody looks at anybody.']] },
  ] };
  const out = [
    { when: '!end_nobody', scene: 'outside', talk: [
      ['', 'It is raining. I had forgotten about rain. Everybody stands in it, with their faces up, like idiots.'],
      ['saal', 'You are late.', 'calm'], ['saal', 'We had the later tram. She said that you had gone home. Mr. Orr said that you hadn\'t. He said that he would have seen it.', 'calm'],
      ['orr', 'You\'d have waved.', 'wave'], ['orr', 'I told the lamp to ask for you as well. Every night. I don\'t know if anybody could read it.', 'uneasy'], ['me', 'I couldn\'t. But I saw it.'],
      ['chiyo', 'I have brought fourteen cups.', 'calm'], ['', 'She looks at us. She counts. She has always known exactly how many.'], ['chiyo', 'I see.', 'sad'], ['', 'She pours all fourteen, all the same. Nobody says anything about it. We drink them.']] },
    { when: 'end_nobody', scene: 'outside', talk: [
      ['saal', 'There you are! We were told that you had gone home.', 'calm'], ['me', 'We had.'], ['orr', 'Where are the others?', 'uneasy'], ['me', 'Which others?'],
      ['', 'He looks at me. He has very light eyes. They are used to looking at something for a long time, until it turns out to be a ship.'], ['orr', 'I\'ll keep the lamp on for them.', 'grief']] },
    { when: 'end_all', paper: 'all' }, { when: 'end_name', paper: 'all' }, { when: 'end_nobody', paper: 'nobody' },
    { when: '!end_nobody', days: 1, label: 'In spring' },
    { when: '!end_nobody', scene: 'court', talk: [
      ['', 'There is a trial. It takes eleven weeks. There is lunch, every day. Hinata stands in the dock, and answers every question, and doesn\'t smile once. Then somebody asks him if he would like some water, and he does.'],
      ['', 'Ada Lund and Ida Lund are sentenced. It says "both" in the verdict. They have asked for a copy each.'],
      ['', 'Silas won\'t say anything in his defense. He has asked for a cell with a piano. It is out of tune. He says that he can wait.'],
      ['', 'The gate is taken off its hinges. There is a door there now. It is always open, and there is a draft.', null, '!end_stay'],
      ['', 'The gate stays. But it is open from six to six, and if somebody comes at ten past, somebody looks up.', null, 'end_stay']] },
    { when: 'akihito* !end_nobody', scene: 'library', talk: [
      ['', 'The library has been open again since April. He comes at one o\'clock. He has an umbrella with him, a whole one, although the sun is shining.'], ['akihito', 'It is lunchtime.', 'shy'], ['me', 'It is ten to one.'], ['akihito', 'I walked quickly.', 'shy'],
      ['', 'He has won a case. He tells me about it as if it were something that had been spilled on him. In the middle of a sentence he takes my hand across the table, and goes on talking, and turns red, and doesn\'t let go.'], ['akihito', 'Stay?', 'warm'], ['me', 'Yes.'], ['', 'It is a better word than one would think.']] },
    { when: 'hinata* !end_nobody', scene: 'stairs', talk: [
      ['', 'One is allowed to visit him on Sundays, for an hour. I am there at five to.'], ['hinata', 'You came again.', 'shy'], ['me', 'I said that I would.'], ['hinata', 'People do say that. I said it all the time.', 'weary'],
      ['', 'There is a glass in between. He puts his hand against it. It isn\'t quite steady. I put mine on the other side.'], ['hinata', 'I told the truth today, twice. Nobody died of it. I wanted you to be the first to know.', 'shy'], ['', 'He hums on the way back to his cell. It is a little out of tune. He will be out in six years. I have bought a calendar.']] },
    { when: 'toma* !end_nobody', scene: 'tram', talk: [
      ['', 'We had said three o\'clock. At a quarter past three he isn\'t there yet. I am so proud of him.'], ['', 'At sixteen minutes past he comes running around the corner.'], ['toma', 'Am I late?', 'smile'], ['me', 'Very.'], ['toma', 'I was standing behind that wall the whole time! It was awful!', 'smile'],
      ['', 'The ribbon is crooked. I tied it this morning. We take the tram to the end of the line. There is a wall there, and a bench. He puts his head on my shoulder, and falls asleep at once, like somebody who doesn\'t have to listen for steps any more.']] },
    { when: '!akihito* !hinata* !toma* !end_nobody', scene: 'hatch', talk: [
      ['', 'Every year on the twelfth of March the canteen stays open longer. Chiyo makes the tea. Akihito makes the soup. Nobody has the heart to stop him.'], ['toma', 'Is it supposed to be gray?', 'shock'], ['akihito', 'It is supposed to be warm.', 'warm'],
      ['', 'The table is laid for fourteen. We put a biscuit on every plate, and half of one on his. "For later," it says. I have got friends. I hadn\'t seen it coming.']] },
    { when: 'end_nobody', scene: 'office', talk: [['', 'There is a new messenger. He is very punctual. There is a new archivist, and a doctor who sleeps well. I say good morning to all of them. I don\'t ask for their names.'], ['', 'At ten past six I walk past the gate. She doesn\'t look up, and I don\'t, either.'], ['', 'Somebody is sitting on the bench. I don\'t know who it is. I have my collar up.']] },
  ];
  c.evening = { guilty: [{ scene: 'court', talk: [['', 'Guilty. I stamp it, and I know that there is somebody missing in that file. There ought to be a list in it, with everybody who has walked past.']] }, gate, ...out],
    notguilty: [{ scene: 'court', talk: [['', 'Not guilty. There is a noise in the room, as if everybody were putting down something heavy at the same time.'], ['ada', 'She locked us IN!', 'shock'], ['me', 'Yes. And we could have gone home on any evening.']] }, gate, ...out],
    pending: [{ scene: 'court', talk: [['', 'Insufficient. I know what she has done. I don\'t know what the rest of us have. I would have to open all of the files again.'], ['akihito', 'Then we will do that.', 'neutral']] }, gate, ...out] };
}
