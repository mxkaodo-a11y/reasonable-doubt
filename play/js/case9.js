/* PART TWO, FIRST CASE: ONE WORD. See js/story.js for how lines are written, and js/walk.js for the building. The story of Part Two is Mikado's.

   WHAT REALLY HAPPENED, in all of Part Two
     January         J. Haas asks at the gate for nine evenings, and freezes to death. The book says that he has gone home. Everybody has walked past him.
     February        The case of the last examiner. The whole city hears that her book was wrong.
     Early March     The gatekeeper rules the invitations, in red ink: "Your file will be returned to you. 12 March, five o'clock."
                     She puts the key of the gate into the lining of Haas's coat, in the examiner's office. Anybody who thinks of him will find it.
     12 March 17:00  She writes everybody home, and shuts the gate. She wants to see who asks for whom, and for how long. It is going to be nine evenings.
                     Outside, Captain Saal and Matthis Orr have come with the later tram. They ask at the gate at ten past six. They ask every evening.

   AND IN THIS CASE
     12 March        Silas has been caught and tried. Mizuki writes his file by hand.
              21:00  He is locked in. 22:00 the gatekeeper unlocks him, and tells him where his oldest friend is: the Judge.
              22:20  He stands in front of an empty chair with a robe on it. Six years, and nobody has told him. The archivist typed the orders of a dead man.
              22:40  Takahashi brings her some tea. He hears a man say one word, and doesn't want to disturb. He leaves the cup on the third step.
                     The word is the Judge's name. She writes it down, because she writes everything down. Then he uses his tuning lever, once.
              22:50  He goes back to his cell, and pulls the door shut behind him. */
CASES.push({
  title: 'One Word', accused: 'Silas', day: 'first', date: 72, dock: 'gunman', part: 2, free: 2,
  before: ['cloth', 'named', 'notguilty1', 'notguilty2', 'notguilty3', 'notguilty4', 'notguilty5', 'notguilty6', 'guilty7', 'end_open', 'readout'],
  warning: ['Part Two is darker than Part One.', 'People that you know are going to be murdered, and the others have to live with it. In the fourth case somebody takes his own life. Nothing is shown, and nothing is described.', 'If that is too close to you today, leave it closed. Part One is complete without it. And if it is about you: please tell somebody you trust, or look for a number to call at findahelpline.com.', 'It also gives away how Part One ends.'],
  morning: {
    prologue: { kind: 'yesterday', words: '12 March', steps: [
      { scene: 'office', talk: [
        ['', 'It is the twelfth of March. For nine days the curtain upstairs has been open, and anybody can go and look at the chair.', null, 'end_open'],
        ['', 'It is the twelfth of March. The Judge has been in very good voice lately. I have a sore throat.', null, 'end_kind'],
        ['', 'It is the twelfth of March. They had already taken my name off the door. Then there was one more file, and nobody else to read it.', null, 'end_goat'],
        ['', 'It is the twelfth of March. Two hundred files lean to the right by now. There are two hundred and six to go.', null, 'end_key'],
        ['hinata', 'The piano tuner. They caught him on the night tram, with one glove. Three counts, and he was polite about all of them.', 'neutral'],
        ['mizuki', 'I will write it up by hand. The machine is evidence this week.', 'neutral'],
        ['', 'She writes as straight as a ruler. She doesn\'t need to look.'],
        ['mizuki', 'He asked me how long I have been down there. People don\'t, usually.', 'uneasy']] },
      { scene: 'hall', talk: [
        ['', 'At a quarter to five the hall is full. I know every face in it. I have had most of them in front of me.'],
        ['sayaka', 'I got a card! "Your file will be returned to you." I brought buns. I didn\'t know what one brings.', 'grin'],
        ['syuri', 'Somebody had to read mine to me. But I knew what it was. It had my letter on it.', 'warm'],
        ['toma', 'Five o\'clock, it said. I have been here since three.', 'smile'],
        ['ada', 'We\'ve got one card for both of us.', 'smile'], ['ida', 'Of course we have.', 'neutral'],
        ['kei', 'I have eleven patients, and one hour.', 'stern'],
        ['', 'Fumi has brought a book. Akihito stands next to his brother and says nothing, in a way that is nearly cheerful.'],
        ['', 'Captain Saal and Matthis Orr have written that they are coming with the later tram. Chiyo went home at five to five. She doesn\'t like a crowd.'],
        ['', 'I ask around who has sent the cards. Everybody thought that it was me.']] },
      { scene: 'gate', talk: [
        ['gate', 'Five o\'clock.', 'calm'],
        ['', 'It is a very large gate, and it makes hardly any noise.'],
        ['gate', 'Everybody has gone home.', 'calm'],
        ['me', 'We are standing right here.'],
        ['gate', 'Akihito, seventeen hundred. Fumi, seventeen hundred. Hinata, seventeen hundred. It\'s in the book.', 'grin'],
        ['takahashi', 'But I can hear you say my name, please.', 'worried'],
        ['gate', 'I can\'t open a gate for nobody. That would be silly.', 'grin'],
        ['', 'Four inches of iron. There are bars on the windows, since the war. The telephone only goes to other rooms in this building.'],
        ['hinata', 'I have a key for emergencies. It doesn\'t fit. Somebody has changed the lock. How thorough!', 'laugh'],
        ['hinata', 'It is a joke. It is quite a good one. Somebody will miss us by tomorrow.', 'laugh'],
        ['', 'Nobody has ever missed anybody in this building. We all know it. Nobody says so.']] },
      { scene: 'court', talk: [
        ['', 'And then, in the empty courtroom, the speaker comes on.'],
        ['judge', TAPES.open],
        ['', 'It is only a tape. But somebody has to press the button. I count the people around me twice, and they are all here.'],
        ['', 'Nearly all.']] },
      { scene: 'stairs', talk: [
        ['', 'We share out the blankets. Silas is in the cells. Everybody else looks for a corner.'],
        ['mizuki', 'I sleep down here anyway. For me it is an ordinary evening.', 'smile'],
        ['mizuki', 'You have the left shoe. I will know if it is you.', 'neutral']],
        choose: [
          { t: 'Stay up with Akihito', x: 'He has found a lamp, and a pot.', flag: 'p2_lamp', tie: { akihito: [10, 5] }, talk: [['akihito', 'It is soup. I apologize in advance.', 'neutral'], ['', 'We eat it. It is terrible. Neither of us goes to bed.']] },
          { t: 'Look for a way out with Hinata', x: 'He knows all of the doors.', flag: 'p2_doors', tie: { hinata: [10, 5] }, talk: [['hinata', 'Locked. Locked. That one is only painted on. I had forgotten about that.', 'smile'], ['', 'He hums. After the ninth door he stops humming.']] },
          { t: 'Carry blankets with Toma', x: 'He is being useful, quickly.', flag: 'p2_blankets', tie: { toma: [10, 5] }, talk: [['toma', 'I have been locked in before. The first night is the longest. After that one has a system.', 'calm'], ['', 'He gives me the thick one, and says that it is the thin one.']] },
          { t: 'Say good night to Takahashi', x: 'He is counting biscuits.', flag: 'p2_biscuits', tie: { takahashi: [15, 5] }, talk: [['takahashi', 'Thirteen! And we are fourteen. It\'s all right. I\'m not very hungry on purpose.', 'smile'], ['', 'He says that he is going to take Mizuki some tea, later. She forgets to eat when she writes.']] }] },
    ] },
    before: [
      ['', 'It is twenty to seven. Somebody is knocking on my door, with both hands.'],
      ['takahashi', 'It\'s Mizuki.', 'shock'],
      ['', 'He doesn\'t say please. That is how I know.'],
    ],
    after: [
      ['', 'She is sitting at her table in the stacks, with her head on her arm, like somebody who has worked too late. The pen is still in her hand.'],
      ['', 'Her cloth is over her eyes. She could have taken it off. She could have seen it coming. She used to say that the work goes better if one doesn\'t look.'],
      ['', 'In February she told me that she can hear my heart from the top of the stairs. I stand in front of her, and it is so loud, and she doesn\'t turn her head.', null, 'mizuki_heart'],
      ['kei', 'Once. From behind. She didn\'t turn round.', 'hollow'],
      ['hinata', 'There is a man in this building who does that for a living.', 'neutral'],
      ['akihito', 'And he was locked in a cell. I checked it myself this morning.', 'grave'],
      ['', 'I have sat in that second chair. She used to wipe it for me.', null, 'end_key'],
      ['', 'There is a second chair at her table. I have never asked her who it was for.', null, '!end_key'],
      ['me', 'Nobody touches anything. I want to look at it first. All of it.'],
    ],
  },
  brief: { what: 'The gate is shut, and fourteen people are locked in. During the first night Mizuki was killed at her desk, with one blow from behind. The only killer in the building was in a locked cell.',
    who: [['silas', 'Accused. He was in a locked cell.'], ['mizuki', 'The archivist. She was writing.'], ['takahashi', 'He found her, at six.'], ['gate', 'She keeps the keys, and the book.']], ask: 'How does somebody get out of a locked cell?' },
  docs: {
    A: { name: 'Her last page', w: 300, cls: 'statement', html: `<h4 class="hand">File 407: Silas, no surname</h4><p class="hand">Three counts. He has denied none of them. He was polite. He asked the archivist how long she has been</p><p class="hand">down there. Nobody asks that.</p><p><small>The last line has been torn off. There is no more ink on the page.</small></p>` },
    B: { name: 'Register of the cells', w: 270, cls: 'log', html: `<h3>Cells</h3><p>12 to 13 March</p><p class="row hand"><b>21:00</b> Silas. Locked.</p><p class="row hand"><b>06:00</b> Silas. Locked.</p><p class="row hand">Nothing to report in between.</p><p><small>Kept by the gate. Ruled in red.</small></p>` },
    C: { name: 'Kei\'s note', w: 250, cls: 'medical slip', photo: 'kei', html: `<h3>City infirmary</h3><p><small>Mizuki, 13 March</small></p><p class="hand">Between ten and eleven last night. One blow. Steel, narrow, the length of a hand. K.</p><p class="hand">She didn't turn round. K.</p><p class="hand"><small>I have known her for nine years. Kei</small></p>` },
    D: { name: 'Evidence list, Silas', w: 250, cls: 'receipt', html: `<h4>Shelf 4, lower stairs</h4><p class="hand">1 glove, black, left</p><p class="hand">1 envelope, empty</p><p class="hand">1 tuning lever, steel</p><p class="hand">Received: M., 12 March, 18:00</p><p><small>The accused calls it "my tool".</small></p>` },
  },
  notes: {
    edgar: { t: 'The last word', x: 'The last word that she wrote is "Edgar". It is the only one that leans. She writes down what she hears.', from: 'The stacks' },
    friends: { t: 'Two boys at a piano', x: 'A photograph in the Judge\'s room: two young men at a piano. On the back it says "Edgar and Silas".', from: 'The Judge\'s room' },
    lever: { t: 'Somebody has cleaned it', x: 'The tuning lever is back on shelf 4, on the wrong side of the envelope. It is the only thing there without any dust on it.', from: 'The lower stairs' },
    tea: { t: 'Cold tea', x: 'There is a cup on the third step. The label says: "Mizuki, 22:40. Please! T." Nobody has drunk from it.', from: 'The lower stairs' },
    lock: { t: 'Opened from the outside', x: 'The lock of the cell isn\'t broken. Somebody turned a key in it, from the corridor. There is fresh oil on it.', from: 'The cells' },
    stood: { t: 'Somebody has stood there', x: 'In the dust in front of the Judge\'s chair there are two footprints, side by side. Somebody stood there for a long time.', from: 'The Judge\'s room' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'There is no Archivist to bring me the wrong paper. I will have to go and get them myself.'], ['', 'I have worked in this building since January. I don\'t think that I have ever looked at it.'],
      ['', 'I take my jacket from the hook. The coat of J. Haas is still hanging there, behind it. It looks heavier than I remember. I ought to give it to somebody.', null, '!coatsent'],
      ['', 'I take my jacket from the hook. The coat of J. Haas is hanging there again, behind it. His sister has sent it back. "The next one will be cold, too," she wrote. It looks heavier than I remember.', null, 'coatsent']],
    with: {
      akihito: [['akihito', 'She renewed my books for me, when I couldn\'t face the desk. I never thanked her. I thought that there was time.', 'grave']],
      hinata: [['hinata', 'She knew my steps. She said that I hum. I am trying not to.', 'weary']],
      toma: [['toma', 'She heard me run down those stairs nine years ago. She said to me yesterday: "You are still early."', 'calm']],
      fumi: [['fumi', '(She wrote to me, you know. Nine years of overdue notices. They were very funny.)', 'calm']] },
    suspects: ['Who do I think it was?', 'silas hinata takahashi kei gate'],
    goals: [['C A', 'When did it happen, and what was she doing?'], ['edgar', 'What is the last thing that she heard?'], ['friends', 'Who would know that name?'], ['lever D', 'What was it done with?'], ['lock B', 'How does one get out of a locked cell?'], ['tea', 'Was anybody else down there?']],
    rooms: {
      stacks: { things: [
        { id: 'page', t: 'Her last page', x: .4, y: .58, p: 'paper', gives: 'A', talk: [['', 'File four hundred and seven. She was in the middle of it. Every letter stands as straight as a soldier.'], ['', 'The bottom of the page has been torn off. Somebody didn\'t want me to read the last line.']] },
        { id: 'pad', t: 'The pad below it', x: .56, y: .64, p: 'slate', needs: 'A', no: [['', 'A writing pad. The top sheet is empty. I should read what was written on it first.']], talk: [['', 'The top sheet is empty. But she has a heavy hand, and what one writes on a page goes through to the next one.'], ['', 'I take one of her pencils.']],
          game: { kind: 'rub', q: 'What was on the last line?', tip: 'Rub the pencil over the page.', under: '<span class="hand lean">Edgar</span>' }, after: [['', '"Edgar." One word, all by itself. It leans to the right. It is the only thing that she has ever written by hand that does.'], ['', 'She wrote down whatever she was given. Somebody gave her that.'], ['', 'There is nobody called Edgar in this building.']], gives: 'edgar',
          with: { hinata: [['hinata', 'I haven\'t heard that name for six years. I think that I am the only one who knew it. I thought that I was.', 'weary']], fumi: [['fumi', '(A reader can hear when a pen stops. She heard him before he said it. She went on writing.)', 'calm']] } },
        { id: 'chair', t: 'The second chair', x: .2, y: .72, p: 'chair', talk: [['', 'No dust on it. She must have wiped it every evening.'], ['', 'Nobody has moved it. Whoever came didn\'t sit down.']] }],
        people: { kei: { x: .82, face: 'hollow', hi: [['kei', 'Ask quickly. I would like to cover her.', 'hollow']], topics: [
          { q: 'When did it happen?', gives: 'C', talk: [['kei', 'Between ten and eleven. I have written it down. In the large hand, for once.', 'neutral'], ['me', 'Did she suffer?'], ['kei', 'No.', 'neutral'], ['', 'He has said that to a great many people. I think that this time it is true.']] },
          { q: 'How are you?', talk: [['kei', 'I have eleven patients on the other side of that gate. I have now lost one on this side.', 'hollow']], choose: [
            { t: 'Help him cover her', x: 'Nobody else has offered.', flag: 'p2_cover', tie: { kei: [15, 0] }, talk: [['', 'We take a corner each. He folds it back once, so that it doesn\'t touch the ink on her hand.'], ['kei', 'Thank you. Don\'t tell anybody that I said that.', 'flustered']] },
            { t: 'Let him work', x: 'It is how he copes.', flag: 'p2_work', tie: { kei: [5, 0] }, talk: [['kei', 'Good.', 'neutral'], ['', 'He sharpens a pencil that is already sharp.']] }] }] } } },
      stairs: { things: [
        { id: 'cup', t: 'A cup on the third step', x: .46, y: .7, p: 'cup', gives: 'tea', talk: [['', 'A cup of tea. It is full, and it is quite cold. There is a label on a piece of string.'], ['', '"Mizuki, 22:40. Please! T."'], ['', 'He puts the time on everything that he carries. He has never once been late.']], with: { akihito: [['akihito', 'That is his writing. He told me this morning that he had slept through.', 'grave']] } },
        { id: 'shelf', t: 'Shelf 4', x: .2, y: .6, p: 'shelf', gives: 'D', talk: [['', 'This is where the evidence goes before it is filed. There is a list, in her hand.'], ['', 'One glove, one envelope, one tuning lever. All three are there.']] },
        { id: 'tool', t: 'The tuning lever', x: .31, y: .5, p: 'key', needs: 'D', no: [['', 'A steel bar with a handle, for tuning pianos. It is lying on a shelf that I haven\'t looked at properly yet.']], gives: 'lever', talk: [['', 'The glove has dust on it, and so has the envelope. This hasn\'t. It has been washed, and dried, and put back on the wrong side.'], ['', 'Steel. Narrow. I measure it against my hand.']] }] },
      cells: { things: [
        { id: 'lock', t: 'The lock of his cell', x: .5, y: .5, p: 'lock', gives: 'lock', talk: [['', 'It isn\'t broken, and it isn\'t scratched. He didn\'t pick it. And there is no keyhole on the inside.'], ['', 'There is a drop of oil below it. It is fresh. Somebody doesn\'t like it when things squeak.']], with: { toma: [['toma', 'They never oiled mine. You could hear it two floors up. I used to know who it was by how long it squeaked.', 'calm']] } },
        { id: 'list', t: 'The register on the wall', x: .2, y: .44, p: 'book', gives: 'B', talk: [['', 'Two entries. Locked at nine, locked at six. Ruled in red, and very tidy.'], ['', 'It says what he was at nine, and what he was at six. It doesn\'t say anything about half past ten. It even says that it doesn\'t.']] }],
        people: { silas: { x: .8, face: 'smile', hi: [['silas', 'I\'d get up, but there\'s only the one stool.', 'smile']], topics: [
          { q: 'Where were you last night?', talk: [['silas', 'Here. Ask the lock.', 'smile'], ['me', 'I have.'], ['silas', 'And?', 'calm'], ['', 'He wants to know. It is the first thing that he has wanted to know from me.']] },
          { q: 'Did you know Mizuki?', talk: [['silas', 'The girl with the cloth. She typed up what the Judge wanted. For a good long while, I hear. Longer than he did.', 'calm'], ['', 'He isn\'t smiling any more. He notices it, and puts it back.']] },
          { q: 'Who is Edgar?', needs: 'edgar', talk: [['', 'It is quiet for about as long as it takes to close a piano.'], ['silas', 'Never heard of him.', 'closed'], ['', 'He answered everything else with his eyes open.']] }] } } },
      chamber: { first: [['', 'One can simply walk in, now. There is a robe on the chair. It still sits very straight.']], things: [
        { id: 'dust', t: 'The dust in front of the chair', x: .52, y: .8, p: 'steps', gives: 'stood', talk: [['', 'Hundreds of people have been through here in nine days. They all stop at the door, and look, and go away again.', null, 'end_open'], ['', 'Nobody comes up here. That is what makes it easy to read.', null, '!end_open'], ['', 'One of them didn\'t. Two prints, close together, right in front of the chair. Somebody has stood here for so long that the dust has settled around the shoes.']] },
        { id: 'photo', t: 'A photograph', x: .18, y: .56, p: 'photo', gives: 'friends', talk: [['', 'It was lying face down on the little table. There is no dust on the frame. It has been picked up, not long ago.'], ['', 'Two young men at a piano, laughing. One of them has very straight shoulders. The other one has a scar on his cheek.'], ['', 'I turn it over. "Edgar and Silas. He plays, I pass judgment."']], with: { hinata: [['hinata', 'He talked about somebody, once. He said, "I had a friend who could hear if anything was out of tune." I thought that it was a figure of speech.', 'weary']] } },
        { id: 'machine', t: 'The tape machine', x: .8, y: .62, p: 'box', talk: [['', 'The third tape isn\'t in it. The machine is still warm.'], ['', 'There is a wire that goes down through the floor. I had always thought that the button was in here.']] }] },
      canteen: { things: [{ id: 'buns', t: 'Thirteen biscuits', x: .3, y: .6, p: 'tray', talk: [['', 'Somebody has shared them out on a tray, and written a name next to every one. There isn\'t one for Takahashi.'], ['', 'There is one for Mizuki.']] }],
        people: { takahashi: { x: .74, face: 'worried', hi: [['takahashi', 'I\'m all right. I\'m only sitting because my knees are.', 'worried']], topics: [
          { q: 'You found her', talk: [['takahashi', 'At six. I knocked first. I knocked for quite a long time.', 'tired']] },
          { q: 'Did you sleep?', talk: [['takahashi', 'Yes! Very well. All night. In here.', 'worried'], ['', 'He says "please" to doors. He has never been any good at this.']] },
          { q: 'Say something kind', talk: [['me', 'You did everything right this morning.']], choose: [
            { t: 'Give him half of your biscuit', x: 'The one with your name on it.', flag: 'p2_half', tie: { takahashi: [15, 5] }, talk: [['takahashi', 'That\'s yours.', 'worried'], ['me', 'It is half mine.'], ['', 'He eats it very slowly. He cries a little while he does it, and apologizes to the biscuit.']] },
            { t: 'Ask him to look after the others', x: 'He is better when he has something to carry.', flag: 'p2_carry', tie: { takahashi: [10, 0] }, talk: [['takahashi', 'I can do that. I can do that! How many is it now?', 'smile'], ['', 'He hears it himself.']] }] }] } } },
    },
    bell: [['', 'They all come. There is nowhere else to go.'], ['hinata', 'We can\'t stamp a file for a city that thinks that we have gone home.', 'weary'], ['me', 'It isn\'t for the city.'], ['akihito', 'No. It is for her. Let us do it properly.', 'grave']],
  },
  open: [
    ['judge', TAPES.open],
    ['', 'Nobody moves. We have all heard the speaker, and we are all sitting here.'],
    ['hinata', 'I didn\'t touch it. I would like everybody to look at my hands, please.', 'weary'],
    ['', 'The gatekeeper comes in, and sits down in the last row. She is a little late. She has brought her book.'],
    ['akihito', 'Mizuki, archivist. Nine years in this building. She always gave me the right file by mistake. I have nothing else to say in opening.', 'grave'],
    ['gunman', 'I\'m sorry for your loss. I mean it. It\'s a good room, this. You can hear everything.', 'smile'],
  ],
  witnesses: [
  { id: 'takahashi', plate: 'Witness one', goal: 'What did he hear on the stairs?',
    finale: { kind: 'word', q: 'He stood in front of her door with a cup of tea, and he didn\'t go in. What was he being?', a: 'POLITE', after: [['me', 'You were being polite, Takahashi. That is all that it was.']] },
    enter: [['takahashi', 'Takahashi. I carry things. I found her.', 'worried'], ['', 'He has put on a clean collar for it.']],
    lines: [
      { id: 'six', t: 'I found her {at six}.', face: 'tired', press: [['takahashi', 'I had another cup with me. I thought that she\'d like a hot one.', 'tired'], ['', 'Another one.']] },
      { id: 'slept', t: 'I was {asleep all night}.', face: 'worried', press: [['me', 'Where?'], ['takahashi', 'In the canteen. On two chairs. I could draw them.', 'worried']] },
      { id: 'heard', t: 'I {didn\'t hear} anybody.', face: 'worried', press: [['me', 'Not even the stairs?'], ['takahashi', 'They only creak on the way up. I mean. I\'ve heard.', 'shock']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He straightens something on the rail that is already straight.']] }, { talk: [['', 'I say nothing. In the third row Fumi has closed her book.']] }],
    objections: [
      { id: 'slept', line: 'slept', with: ['tea'], show: 'A', talk: [['me', 'There is a cup on the third step. It has your label on it, and a time. Twenty to eleven.'], ['takahashi', 'I always put the time on. So that people know how hot it is.', 'shock'], ['me', 'You were on the stairs, Takahashi.']], becomes: { id: 'slept', t: 'I {left the cup}, and I went.', face: 'tired', press: [['takahashi', 'I ran. I said sorry to the stairs.', 'tired']] } },
      { id: 'heard', line: 'heard', with: ['C', 'edgar'], show: 'C', rebut: { word: 'Wait', talk: [['hinata', 'A hundred things can happen in an hour. He may have come too late, and seen nothing.', 'neutral']], answers: [['Then he would have gone in. He left a full cup outside. Something stopped him.', true], ['He may be hard of hearing.'], ['Nobody hears anything in this building.']] },
        talk: [['me', 'She died between ten and eleven. You were in front of her door at twenty to eleven, and you turned back. Why?'], ['takahashi', 'Because there was somebody with her.', 'shock']], becomes: { id: 'heard', t: 'I heard {a man}.', face: 'shock', press: [['takahashi', 'I thought that it was a visitor. She never has any. I was happy for her.', 'tired']] } },
    ],
    soft: [{ line: 'six', with: ['tea', 'C', 'A', 'B', 'D', 'edgar', 'lock', 'lever'], talk: [['', 'That one is true. He knocked for a long time.']] }],
    needs: ['slept', 'heard'], breaks: ['takahashi', 'shock'],
    broken: [
      ['takahashi', 'He only said one word. It was a name. Then her pen stopped.', 'shock'],
      ['takahashi', 'I thought, they know each other. I thought, don\'t be in the way.', 'tired'],
      ['takahashi', 'I put the cup down very quietly. I was so careful that nobody would hear me!', 'shock'],
      ['', 'Nobody says anything. We have all walked past a door in here.'],
      ['takahashi', 'If I\'d been rude. Just once.', 'tired'],
    ],
    leave: [['', 'He stops in front of the dock on his way back. He is shaking. It isn\'t fear.'], ['takahashi', 'She forgot to eat when she worked. Somebody had to bring her something! You... you rotten piano! You out-of-tune, miserable, rotten old PIANO!', 'shock'], ['', 'It is the worst thing that he has ever called anybody. In the dock the smile goes out like a lamp.']],
  },
  { id: 'silas', plate: 'The accused', goal: 'How did he get out, and why her?',
    finale: [{ kind: 'duel', q: 'He waits for you to look away first. Don\'t.', rounds: [
      { t: 'You can\'t even prove that I was out.', face: 'smile', a: ['Your lever is the only thing on that shelf without any dust.', 'I can see it in your eyes.', 'Somebody must have seen you.'] },
      { t: 'I had nothing against that girl.', face: 'calm', a: ['You had asked her how long she had been down there.', 'Nobody had anything against her.', 'She was very polite to you.'] },
      { t: 'She never said a word to me.', face: 'closed', a: ['No. You said one to her.', 'She was shy.', 'She had her back to you.'] }] },
      { kind: 'word', q: 'He said one word to her, and she wrote it down. Which one?', a: 'EDGAR', after: [['me', 'You said his name to her.']] }],
    enter: [['silas', 'Silas. I don\'t tune anything at the moment.', 'smile'], ['', 'He leans on the rail as if he had paid for it. He looks at every one of us, for exactly as long as it takes us to look away.'], ['silas', 'You\'re thirteen people in a box, and one of you isn\'t nice. I\'d be careful whom I annoy. That\'s only advice.', 'calm']],
    lines: [
      { id: 'locked', t: 'I was {locked in}. Ask anybody.', face: 'smile', press: [['me', 'All night?'], ['silas', 'It\'s in the register. I\'m told that they\'re never wrong.', 'smile'], ['', 'In the last row somebody turns a page.']] },
      { id: 'tool', t: 'My lever is {in your cupboard}.', face: 'calm', press: [['silas', 'You took it off me yourselves. I signed for it. I\'d like it back, one day. It was a present.', 'calm']] },
      { id: 'friend', t: 'I {don\'t know anybody} here.', face: 'calm', press: [['silas', 'I do a job, and I go home. I don\'t make friends. It\'s bad for the hands.', 'smile']] },
      { id: 'afraid', t: 'You\'re all {afraid of me}.', face: 'smile', press: [['me', 'Yes.'], ['', 'He hadn\'t expected that. It takes him a moment to find his next sentence.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He says nothing. I have been in this silence before, in January, and I lost it.'], ['', 'This time he is the one who looks away. He looks up, at the bench.']] }, { talk: [['', 'I say nothing. He hums one note, very softly, and shakes his head at it.']] }],
    objections: [
      { id: 'locked', line: 'locked', with: ['lock', 'B'], show: 'B', rebut: { word: 'No', talk: [['silas', 'There you are. Nine o\'clock, locked. Six o\'clock, locked.', 'smile']], answers: [['It says nothing about half past ten. And somebody has oiled the lock.', true], ['Registers can be forged.'], ['Perhaps you are very thin.']] },
        talk: [['me', 'Your lock hasn\'t been picked. It was opened with a key, from the corridor. Somebody let you out.'], ['silas', 'Well. I\'m not going to complain about the service.', 'smile']], becomes: { id: 'locked', t: 'The door was {open}. They so often are.', face: 'calm', press: [['me', 'Who opened it?'], ['silas', 'I don\'t talk about clients.', 'calm'], ['', 'He looks past me when he says it. It is a very quick look, to the last row. Somebody there smiles back with one corner of her eye.']] } },
      { id: 'tool', line: 'tool', with: ['lever', 'D'], show: 'D', rebut: { word: 'No', talk: [['silas', 'It\'s on the list. It\'s on the shelf. What more do you want from a lever?', 'smile']], answers: [['Some dust.', true], ['An explanation.'], ['A piano.']] },
        talk: [['me', 'Everything on that shelf is dusty. Your lever has been washed, and it was put back on the wrong side.'], ['me', 'Steel. Narrow. The length of a hand.'], ['silas', 'I look after my things.', 'calm']], becomes: { id: 'tool', t: 'I {look after} my things.', face: 'calm', press: [['silas', 'One has to. He gave it to me when I was nineteen.', 'calm'], ['me', 'Who did?'], ['', 'He doesn\'t answer.']] } },
      { id: 'friend', line: 'friend', with: ['friends', 'stood'], show: 'A', talk: [['me', 'There is a photograph upstairs. Two young men at a piano. One of them is you.'], ['me', 'The other one sat behind that curtain for a very long time. And then he only sat there.'], ['silas', 'Don\'t.', 'shock'], ['', 'It is the first thing that he has said in this room without deciding to.']], becomes: { id: 'friend', t: 'I had {one friend}.', face: 'closed', press: [['silas', 'One. I told you, it\'s bad for the hands.', 'closed']] } },
    ],
    soft: [{ line: 'afraid', with: ['edgar', 'friends', 'lever', 'lock', 'tea', 'stood', 'A', 'B', 'C', 'D'], talk: [['silas', 'That isn\'t going to help you with that.', 'smile'], ['', 'He is right. We are afraid of him. It just isn\'t what I am here for.']] }],
    needs: ['locked', 'tool', 'friend'], breaks: ['silas', 'shock'],
    broken: [
      ['silas', 'He wrote to me every year, on my birthday. Then he stopped. I thought that I had offended him.', 'shock'],
      ['silas', 'Six years I thought that.', 'closed'],
      ['silas', 'Then somebody opens my door, and says, "Your friend is upstairs." I went up. I had combed my hair.', 'closed'],
      ['', 'I think of the two footprints.'],
      ['silas', 'He was dead, and she went on typing. "By order of the Judge." Every day. She made him say things. She had him sitting there like a coat.', 'shock'],
      ['hinata', 'That was me. It was me who pressed the button. She only typed what I gave her.', 'weary'],
      ['', 'It is very quiet. Silas looks at him with real interest.'],
      ['silas', 'Was it. Nobody told me that.', 'calm'],
      ['silas', 'I said his name to her. I wanted her to know who it was from. She wrote it down.', 'closed'],
    ],
    leave: [['silas', 'It was clean work. She didn\'t notice.', 'calm'], ['', 'I have a page that says that she did. She heard him come in, and she knew that it wasn\'t a shoe that she knew. She went on writing.']],
  }],
  debate: { rule: 'whisper', people: 'hinata gate takahashi silas kei akihito', q: 'Who opened the door?',
    open: [['akihito', 'We know who did it. He has said so. I would like to know who let him.', 'grave'], ['', 'Everybody lowers their voice. There are fourteen of us, no. Thirteen. And one of us has a key.']],
    lines: [
      { id: 'book', who: 'gate', t: 'Nobody left {his cell} last night.', face: 'calm', press: [['gate', 'It\'s in the book.', 'grin']] },
      { id: 'picked', who: 'hinata', t: 'Then he {picked the lock}. That is his trade.', face: 'neutral', press: [['hinata', 'I would like it to be that. I would like it very much.', 'weary']] },
      { id: 'key', who: 'takahashi', t: 'Somebody {has a key}.', face: 'worried', press: [['takahashi', 'I don\'t want to say that about anybody. But doors don\'t do it by themselves. I\'ve asked them.', 'worried']] },
      { id: 'say', who: 'silas', t: 'I don\'t {talk about} clients.', face: 'smile', press: [['silas', 'You can put that on my stone.', 'smile']] },
      { id: 'quick', who: 'kei', t: 'It {was quick}. I want that understood.', face: 'hollow', press: [['kei', 'I have nothing else to offer anybody.', 'hollow']] },
      { id: 'next', who: 'akihito', t: 'Whoever it is can {do it again}.', face: 'grave', press: [['akihito', 'I am not trying to frighten anybody. I am reading to you what it says.', 'grave']] },
    ],
    object: [{ id: 'nopick', line: 'picked', with: ['lock'], show: 'B', talk: [['me', 'There is no keyhole on the inside. He could be the best in the world at it, and he would still have had to ask.'], ['hinata', 'Then it is one of us.', 'weary']] }],
    agree: [{ id: 'haskey', line: 'key', with: ['lock', 'B'], show: 'B', rebut: { talk: [['hinata', 'The keys hang in the lodge. Anybody can walk past a lodge.', 'neutral']], answers: [['Past it, yes. But it is never empty before midnight.', true], ['Nobody ever walks.'], ['I never do.']] },
      talk: [['me', 'Somebody took a key, and oiled the lock first, so that we wouldn\'t hear it. That isn\'t a mistake. That is a plan.'], ['gate', 'What a tidy person.', 'grin']] }],
    end: [['', 'Nobody looks at anybody. I can hear a pen. In the last row somebody is writing down who has said what.'], ['akihito', 'We won\'t find it out today.', 'grave']] },
  closing: {
    none: [['akihito', 'We have nothing. We have a cup, and a page.', 'grave']],
    some: [['akihito', 'It is half of a case. Most of them in here are.', 'grave']],
    all: [['silas', 'Well. That was better than the last one.', 'calm'], ['', 'He looks at Takahashi when he says it. He looks at him for rather a long time.']],
    always: [['judge', TAPES.end], ['', 'Everybody turns round to the speaker. The chair in the last row is empty. Then she comes back in, and sits down on it, and straightens her book.']],
  },
  recon: { cards: [
    { at: '17:00', scene: 'gate', who: 'gate', face: 'calm', t: 'Everybody has gone home. It is in the book.' },
    { at: '21:00', scene: 'cells', who: 'silas', face: 'smile', t: 'He is locked in, and it is written down.' },
    { at: '22:00', scene: 'cells', who: 'silas', face: 'calm', t: 'Somebody opens the cell with a key.', gap: 1 },
    { at: '22:20', scene: 'chamber', who: 'silas', face: 'closed', t: 'He finds his friend. It is a robe on a chair.', gap: 1 },
    { at: '22:40', scene: 'stairs', who: 'takahashi', face: 'worried', t: 'Somebody is polite, and leaves a cup on a step.', gap: 1 },
    { at: '22:41', scene: 'stacks', who: 'mizuki', face: 'neutral', t: 'She hears a name, and writes it down.', gap: 1 },
    { at: '6:00', scene: 'cells', who: 'silas', face: 'smile', t: 'He is locked in, and it is written down again.' }],
    wrong: [{ scene: 'cells', who: 'silas', face: 'shock', t: 'He picks the lock with his tuning lever.' }, { scene: 'hatch', who: 'takahashi', face: 'tired', t: 'He sleeps on two chairs, all night.' }, { scene: 'office', who: 'hinata', face: 'smile', t: 'The telephone rings. Somebody has missed us.' }],
    end: [['', 'That is the order of it. There is one person missing in the third picture. One can only see a hand.']] },
  evening: {
    guilty: [
      { scene: 'cells', talk: [['', 'I stamp it, and there is nobody to send it to. So we take him down ourselves. Akihito nails a plank across the door.'], ['silas', 'You\'re very thorough.', 'smile'], ['gate', 'I\'ll put him in the book.', 'calm'], ['', 'She writes: "No prisoners."'], ['me', 'That isn\'t right.'], ['gate', 'They\'ve all gone home.', 'grin']] },
      { scene: 'stacks', talk: [['', 'We lay her down between the shelves, where it is cool. Syuri has sewn a sheet. Fumi puts a card on top of it. It says: "Do not disturb."'], ['toma', 'She\'d have laughed at that.', 'calm']] }],
    notguilty: [
      { scene: 'hall', talk: [['', 'I hear myself say it. He had a friend, and nobody told him. Everybody looks at me. I look at the stamp.'], ['silas', 'You\'re a strange one.', 'calm'], ['', 'He walks out of the dock. The others step back in front of him, like water. Takahashi doesn\'t.']] },
      { scene: 'stacks', talk: [['', 'We lay her down between the shelves, where it is cool. Nobody stands next to me.'], ['akihito', 'I don\'t understand you. I am going to assume that there is something to understand.', 'grave']] }],
    pending: [
      { scene: 'cells', talk: [['', 'Insufficient. I don\'t know who opened the door, and so I don\'t know what I am stamping.'], ['silas', 'That\'s fair.', 'calm'], ['', 'We put him back where he was. It is the same lock. We all know that it is the same lock.']] },
      { scene: 'stacks', talk: [['', 'We lay her down between the shelves, where it is cool. Syuri has sewn a sheet.'], ['hinata', 'I gave her the first order to type after he had died. She asked, "Is he feeling better?" And I said yes.', 'weary']] }],
  },
  report: 'She always gave me the right file. I never told her that I had noticed. The file is closed. She is not in the book.', leans: true,
  after: [['', 'I have used her machine. Every "e" leans to the right. I don\'t straighten them.']],
});
Object.values(CASES[CASES.length - 1].evening).forEach(e => e.push({ when: 'gut9_hinata', scene: 'office', talk: [['hinata', 'You have lost something. It was on the stairs.', 'neutral'], ['', 'It is my slip of paper. It is still folded. But he has ironed it.'], ['hinata', 'It has my name on it. I don\'t mind. I would have written that, too.', 'weary']] },
  { when: 'gut9_takahashi', scene: 'office', talk: [['', 'There is a slip of paper in my pocket. It says "Takahashi". I tear it up, into pieces so small that not even he could put them together again and bring them back to me.']] }));
