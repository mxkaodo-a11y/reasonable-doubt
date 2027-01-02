/* PART TWO, FOURTH CASE: THE SERUM. It talks about suicide. Nothing is shown, and nothing is described: one word, and a gray blanket.

   WHAT REALLY HAPPENED
     17 March        Syuri has left Sayaka a parcel: the slip of paper out of Kei's coat. "Bed twelve. S.'s mother. It wasn't the fever. I took the wrong ampoule. K."
              20:00  Toma brings the serum for Sayaka's hand to the sickroom, in its box. It is the right one, and it is never opened.
              22:30  Sayaka shows Kei the slip. She isn't angry. She says: "You will tell them tomorrow, and I will stand next to you."
              22:45  He gives her the injection. It is the wrong ampoule. He writes into the margin that he doesn't know whether he made a mistake again.
              23:10  She dies. He sits with her until three.
     18 March  3:00  Hinata meets him on the stairs, and washes two cups with him. Kei says that he would like to rest. In the morning Hinata tells
                     everybody: "The doctor is resting." He has said that sentence before, six years ago, and for the same reason.
                     Nobody looks for Kei. That afternoon the gatekeeper finds him in the boiler room. */
CASES.push({
  title: 'The Serum', accused: 'Kei', day: 'fourth', date: 77, dock: 'keigone', part: 2, free: 2, busy: ['hinata', 'toma'], unfinished: true,
  before: ['cloth', 'named', 'guilty9', 'guilty10', 'notguilty11', 'end_open'],
  warning: ['This case is about somebody who can\'t live with what he has done.', 'It talks about suicide. Nothing is shown, and nothing is described.', 'If that is too close to you today, close it here. And if it is about you: please tell somebody you trust, or look for a number to call at findahelpline.com. You matter more than any story.'],
  morning: {
    prologue: { kind: 'yesterday', words: '18 March', steps: [
      { scene: 'hatch', talk: [
        ['', 'After breakfast, she had said. I sit in the canteen from seven o\'clock on. There is no bread.'],
        ['', 'I know what it means if there is no bread. I stay on my chair for another minute, so that it will be a minute later.'],
        ['toma', 'Examiner? Could you come? I don\'t want to be the one who found her.', 'over']] },
      { scene: 'ward', talk: [
        ['', 'Sayaka is lying in bed eleven. Somebody has pulled the blanket up to her chin, and brushed the flour out of her hair.'],
        ['', 'She isn\'t smiling. I had never noticed how much work that must have been.'],
        ['', 'There is a chair next to the bed. It has been sat on for a long time.'],
        ['akihito', 'The bandage is fresh. And there is a mark from a needle, in her arm. One. It is very neat.', 'grave'],
        ['me', 'Where is Kei?'],
        ['', 'Nobody knows. That is how I find out.']],
        choose: [
          { t: 'Put the small bow back on the bandage', x: 'It has come undone.', flag: 'p2_bow', tie: { sayaka: [5, 0], toma: [5, 0] }, talk: [['toma', 'I can do that. I know how they go.', 'over'], ['', 'He ties it without looking. It is crooked. She would have liked that.']] },
          { t: 'Ask everybody to wait outside', x: 'Just for a moment.', flag: 'p2_wait', tie: { akihito: [5, 5] }, talk: [['', 'They go. Akihito is the last one. In the door he turns round and comes back, and stands next to me, and is quiet.']] }] },
    ] },
    before: [['', 'We have looked everywhere. The roof, the cellar, every cupboard. His coat is on its hook. His pencil is on the desk. He isn\'t anywhere.']],
    after: [
      ['hinata', 'He is resting.', 'smile'],
      ['', 'It is the old smile. He has got it out again, and it doesn\'t fit any more.'],
      ['hinata', 'I met him last night. He was tired. He asked me not to wake him. I am sure that he will explain everything when he has slept.', 'smile'],
      ['akihito', 'Where is he sleeping, Hinata?', 'grave'],
      ['hinata', 'I think that we should let him rest.', 'smile'],
      ['ada', 'It was him! He did it, and he got out! There\'s a way out, and he didn\'t tell us!', 'shock'],
      ['fumi', '(There isn\'t. I have read the plans.)', 'calm'],
      ['', 'Everybody is shouting. Nine people can be very loud in a building like this one. I ring the bell before I know that I am going to.'],
    ],
  },
  brief: { what: 'Sayaka had cut her hand. Kei was giving her a serum for it. This morning she is dead, from an injection, and Kei can\'t be found anywhere. Hinata says that he is resting.',
    who: [['kei', 'Accused. Nobody knows where he is.'], ['sayaka', 'The baker. She wanted to tell me something.'], ['toma', 'He carried the serum upstairs.'], ['hinata', 'He says that he has seen Kei.']], ask: 'What was in the syringe, and why?' },
  docs: {
    A: { name: 'List for the serum', w: 250, cls: 'medical slip', html: `<h3>Sickroom</h3><p class="hand">Sayaka, left hand, glass</p><p class="hand">One box every evening, for three days</p><p class="hand"><b>17 March, 20:00</b><br>Brought by Toma. Sealed. Correct. K.</p>` },
    B: { name: 'Two ampoules', w: 250, cls: 'receipt', html: `<h4>Out of the bin</h4><p class="hand">1: blue stripe, "Serum"<br><b>full, in its box</b></p><p class="hand">2: blue stripe, no label<br><b>empty, still wet</b></p><p><small>In the dark one couldn't tell them apart. He has a lamp.</small></p>` },
    C: { name: 'The slip from the coat', w: 270, cls: 'statement', html: `<p class="hand">Bed twelve. S.'s mother.</p><p class="hand">It wasn't the fever. I took the wrong ampoule. Four in the morning.</p><p class="hand">I have written "fever". K.</p><p><small>There are small holes along the edge. It was sewn into something.</small></p>` },
  },
  notes: {
    needle: { t: 'One needle', x: 'There is a single mark in her arm, in exactly the right place. Only one person in this building can do that.', from: 'The sickroom' },
    sealed: { t: 'Still sealed', x: 'The box that Toma brought is on the shelf. The seal isn\'t broken. What was in it never reached her.', from: 'The sickroom' },
    sat: { t: 'He sat there', x: 'The chair next to the bed is warm in the middle of my hand. On the floor there are the ends of four pencils, chewed.', from: 'The sickroom' },
    cups: { t: 'Two cups', x: 'In the canteen there are two cups on the rack. Both have been washed twice. At three in the morning somebody had company.', from: 'The canteen' },
    resting: { t: '"He is resting"', x: 'Hinata has used that sentence before. He told everybody that the Judge was resting. It was six years before they found out.', from: 'The Judge\'s room' },
    parcel: { t: 'A present from Syuri', x: 'Syuri had left something for Sayaka, with a label in large new letters: "FOR S. I CAN READ IT NOW."', from: 'The sewing room' },
    hook: { t: 'His coat is here', x: 'It is freezing outside. His coat, his lamp and his shoes are all here. Nobody goes away like that.', from: 'The sickroom' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'A man has vanished from a building that nobody can leave. I know how that sounds. We have had a case like that. He was sitting on a bench by the gate, and everybody walked past him.'], ['', 'I am going to look for both of them. For him, and for what she wanted to tell me.']],
    with: {
      akihito: [['akihito', 'I am going to talk. I have decided that it is less lonely. You may tell me to stop.', 'neutral'], ['me', 'Don\'t.']],
      fumi: [['fumi', '(When somebody is missing I always look where he was last happy. It is a very short list, for most people.)', 'calm']] },
    goals: [['needle B', 'How did she die?'], ['A sealed', 'What about the box that Toma brought?'], ['parcel C', 'What did she want to tell me?'], ['sat', 'How long was he with her?'], ['hook', 'Has he got out?'], ['cups resting', 'What does Hinata know?']],
    rooms: {
      ward: { first: [['', 'There are two beds. Eleven, and twelve. He always said that he had eleven patients.']], things: [
        { id: 'bed', t: 'Bed eleven', x: .24, y: .68, p: 'bed', gives: 'needle', talk: [['', 'I look at her arm. One mark. It is so small that I need his magnifying glass for it.'], ['', 'It can\'t have hurt. He would have made sure of that. I don\'t know why that is what makes me sit down.']] },
        { id: 'chair', t: 'The chair', x: .42, y: .74, p: 'chair', gives: 'sat', talk: [['', 'It stands very close. There are four pencil ends on the floor, and all of them have been chewed.'], ['', 'He gets through one in an hour. I have watched him do it in court. So he sat here for four hours. She had been dead for all of them.']] },
        { id: 'box', t: 'The box with the serum', x: .58, y: .54, p: 'box', gives: 'sealed', talk: [['', 'It is on the shelf, where it belongs. I turn it round. The seal is still on it.'], ['', 'So she never got it. She got something else.']] },
        { id: 'bin', t: 'The bin', x: .7, y: .8, p: 'bottle', needs: 'sealed', no: [['', 'Glass, and cotton wool. I should find out first what he was supposed to give her.']], gives: 'B', talk: [['', 'An empty ampoule. It has the same blue stripe as the serum, and no label.'], ['', 'In the dark one could mix them up. He had his lamp. It is standing right here. It has burned until there was no oil left.']] },
        { id: 'list', t: 'A list on the wall', x: .5, y: .36, p: 'paper', gives: 'A', talk: [['', '"Sealed. Correct. K." He checked it himself, at eight.']] },
        { id: 'hook', t: 'His coat', x: .88, y: .66, p: 'coat', gives: 'hook', talk: [['', 'His coat. His lamp. Under the chair there are his shoes, side by side.'], ['', 'It is ten below outside. I have known somebody who was out there without a coat.']] },
        { id: 'cup', t: 'The cupboard behind the linen', x: .1, y: .48, p: 'lock', talk: [['', 'A small door, and a lock with four numbers. There is a card stuck to it, in the tiny writing: "Beds first, then patients."'], ['', 'I have heard him say it so many times. Eleven patients, and twelve beds.']], game: { kind: 'dial', q: 'Beds first, then patients.', tip: 'How many beds? And how many patients?', code: '1211' }, after: [['', 'Blankets. Bread. A toothbrush. This is where he used to hide people who weren\'t on any list. There is room for one.'], ['', 'It is empty. I had hoped that it wouldn\'t be.'], ['', 'On the inside of the door he has written down names. Forty-one of them. They are all people who got home.']], with: { akihito: [['akihito', 'Forty-one. He never said a word about it. I thought that he was simply rude.', 'grave']] } }],
        people: {} },
      robing: { things: [
        { id: 'present', t: 'Something with a label', x: .4, y: .62, p: 'box', gives: 'parcel', talk: [['', 'It is under her sewing. Large new letters, a little too close together: "FOR S. I CAN READ IT NOW."'], ['', 'It is open. Sayaka has found it. She must have come up here to sit at the window.'], ['', 'There is nothing in it but a coat button, and a needle.']] },
        { id: 'needle', t: 'Her pincushion', x: .6, y: .7, p: 'bow', needs: 'parcel', no: [['', 'A pincushion, in the shape of a strawberry. I don\'t know what I want from it.']], gives: 'C', talk: [['', 'There is a slip of paper under it. Somebody has read it, and folded it again, and not known where to put it.'], ['', 'There are holes along the edge. It was sewn into a lining. I know which one.'], ['', '"Starch," he had told her. Perhaps that is what he told her.']], with: { fumi: [['fumi', '("S. Mother. Not the..." Not the fever. She had asked me how one spells "fever". I should have asked her why.)', 'shock']] } }], people: {} },
      canteen: { things: [{ id: 'cups', t: 'Two cups on the rack', x: .3, y: .56, p: 'cup', gives: 'cups', talk: [['', 'They are cleaner than anything else in the building. Somebody has washed them twice. There is only one person who does that.'], ['', 'But there are two of them. He wasn\'t alone.']] }],
        people: { toma: { x: .72, face: 'over', hi: [['toma', 'I carried it up. The box. It was me.', 'over']], topics: [
          { q: 'What did you carry?', talk: [['toma', 'I got it from the cold room. There were two boxes with a blue stripe. I took the one on the left. I took it! What if it was the wrong one?', 'shock'], ['', 'He has already stood in front of a court for something that he hadn\'t done. He is getting ready to do it again.']] },
          { q: 'It wasn\'t you', needs: 'sealed', talk: [['me', 'Your box is still closed. She never got it.'], ['toma', 'Are you sure? Could you look again?', 'over']], choose: [
            { t: 'Take him up, and show him', x: 'He ought to see it himself.', flag: 'p2_tomashow', tie: { toma: [10, 10] }, talk: [['', 'He puts one finger on the seal. He leaves it there for a long time. His other hand is holding on to my sleeve.'], ['toma', 'Nobody has ever gone to have a look.', 'smile']] },
            { t: '"I have looked twice."', x: 'I have.', flag: 'p2_tomatwice', tie: { toma: [10, 0] }, talk: [['toma', 'Then I\'ll believe you. I\'m not very good at it. I\'ll practice.', 'calm']] }] }] } } },
      chamber: { things: [{ id: 'chair', t: 'The Judge\'s chair', x: .5, y: .72, p: 'chair', gives: 'resting', needs: 'cups', no: [['', 'The chair, and the robe. There is nothing new here. Not as far as I know.']], talk: [['', 'I had wondered where one goes, if one wants to tell a lie again.'], ['', 'There is a fresh stain from a cup on the arm. Hinata sat here last night, next to the robe.'], ['', '"He is resting." That is exactly what he told two hundred people, on a Monday. He had meant to tell them at lunch.']] }],
        people: { hinata: { x: .84, face: 'smile', hi: [['hinata', 'I only came up to dust.', 'smile']], topics: [
          { q: 'Where is Kei?', talk: [['hinata', 'Resting.', 'smile'], ['', 'He straightens the collar of the robe. He does it with great tenderness.']] },
          { q: 'When did you see him?', needs: 'cups', talk: [['hinata', 'At three. He couldn\'t sleep. Neither could I. I made some tea.', 'weary'], ['me', 'What did he say?'], ['hinata', 'That he was tired. He said it in a very friendly way. I thought, how nice. He is finally going to sleep.', 'smile']], choose: [
            { t: 'Hold his hand still', x: 'It is still dusting.', flag: 'p2_hinatahand', tie: { hinata: [10, 10] }, talk: [['', 'It takes a while. Then it is only a hand.'], ['hinata', 'You are going to ask me in there, aren\'t you. In front of everybody.', 'weary'], ['me', 'Yes.'], ['hinata', 'Good. I don\'t think that I can do it if nobody asks.', 'weary']] },
            { t: 'Tell him that he has to say it', x: 'He can\'t do that again.', flag: 'p2_hinatasay', tie: { hinata: [5, 0] }, talk: [['hinata', 'At lunch.', 'smile'], ['', 'We both hear it.']] }] }] } } },
    },
    bell: [['', 'There is no one in the dock. Somebody has put a chair there, all the same.'], ['', 'I look at it, and then I look at the speaker. I count us. Nine, with me. No. Silas is downstairs. And the last row is empty.']],
  },
  open: [
    ['judge', TAPES.open],
    ['ida', 'Switch it off!', 'shock'], ['', 'One can\'t. We have all tried.'],
    ['akihito', 'Sayaka. Baker. On my first day with her there was an accident with a bun. I still have the shirt.', 'grave'],
    ['hinata', 'I would like to ask for an adjournment. Until the doctor has rested.', 'smile'],
    ['adaway', 'He isn\'t RESTING!'],
    ['', 'It goes on like that for some time.'],
  ],
  witnesses: [
  { id: 'toma', plate: 'Witness one', goal: 'Did he bring the wrong box?',
    finale: { kind: 'who', q: 'Toma carried a box up the stairs. Who filled the syringe?', of: 'toma hinata kei fumi', a: 'kei', no: 'No. That one doesn\'t know how.', after: [['me', 'You brought the right one, Toma. He put it on the shelf, and took another one.']] },
    enter: [['toma', 'Toma. It was me.', 'over'], ['', 'He says it before he has reached the stand. Akihito shuts his eyes.']],
    lines: [
      { id: 'wrong', t: 'I brought {the wrong box}.', face: 'over', press: [['toma', 'There were two. They looked the same. I was in a hurry. I\'m always in a hurry!', 'over']] },
      { id: 'sorry', t: 'I\'m {so sorry}.', face: 'over', press: [['me', 'What for?'], ['toma', 'I\'ll think of something.', 'over'], ['', 'I am afraid that he means it.']] },
      { id: 'sign', t: 'I would {sign that}, if it helps.', face: 'calm', press: [['toma', 'It was quite quick, last time. There was coffee.', 'calm'], ['', 'Hinata is looking at his own hands. He was the one who had brought the coffee.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He apologizes to the silence.']] }, { talk: [['', 'I say nothing. Down there his brother shakes his head, again and again. Don\'t. Don\'t. Don\'t.']] }],
    objections: [
      { id: 'wrong', line: 'wrong', with: ['sealed', 'A'], show: 'A', rebut: { word: 'But', talk: [['toma', 'But he could have been tired. He could have missed it!', 'over']], answers: [['He signed for it. "Sealed. Correct." And the seal is still on it.', true], ['He is never tired.'], ['Then it was his mistake, and not yours.']] },
        talk: [['me', 'Your box is on the shelf. Nobody has ever opened it.'], ['toma', 'Nobody?', 'shock']], becomes: { id: 'wrong', t: 'I brought {the right one}?', face: 'shock', press: [['me', 'You did.'], ['toma', 'Oh.', 'over']] } },
      { id: 'sign', line: 'sign', with: ['needle', 'B'], show: 'B', rebut: { word: 'But', talk: [['toma', 'Somebody has to have done it!', 'over']], answers: [['Somebody did. It was somebody who knows how to use a needle.', true], ['Nobody has to.'], ['You are not the only one here.']] },
        talk: [['me', 'One mark, in the right place. Could you do that?'], ['toma', 'I faint.', 'over'], ['me', 'Then you can\'t sign it.'], ['', 'He thinks about that. It seems to be the first time that somebody has told him so.']], becomes: { id: 'sign', t: 'So I {don\'t have to}?', face: 'shock', press: [['me', 'No.'], ['toma', 'I don\'t have to!', 'smile']] } },
    ],
    soft: [{ line: 'sorry', with: ['sealed', 'A', 'B', 'needle', 'C', 'sat', 'cups', 'parcel', 'hook', 'resting'], talk: [['', 'I can\'t object to that. I can only hope that it gets better.']] }],
    needs: ['wrong', 'sign'], breaks: ['toma', 'shock'],
    broken: [['toma', 'I didn\'t do it.', 'shock'], ['', 'He says it again, to find out what it sounds like.'], ['toma', 'I didn\'t do it! Aki! I didn\'t do it!', 'smile'], ['', 'He had never got to say that, nine years ago. Nobody had asked. He is laughing, and then he remembers where he is, and who is dead.'], ['toma', 'Oh. But then it was Kei.', 'over']],
    leave: [['akihito', 'Come and sit next to me.', 'warm'], ['', 'It isn\'t a whisper. He wants all of us to hear it.']],
  },
  { id: 'hinata', plate: 'Witness two', goal: 'What does he know about Kei?', quiet: true,
    finale: { kind: 'last', q: 'He has said it before. He knows how it goes.', lines: [['He is only resting!', 'smile'], ['He will tell us himself!', 'neutral'], ['I was going to say it at lunch!', 'weary']], final: ['You said that', 'about the Judge', 'for six years'] },
    enter: [['hinata', 'Hinata. I am usually over there.', 'smile'], ['', 'While he stands here nobody will object to my objections. I am surprised how much I miss it.']],
    lines: [
      { id: 'rest', t: 'The doctor is {resting}.', face: 'smile', press: [['hinata', 'He has earned it. Nobody ever lets him sleep.', 'smile']] },
      { id: 'seen', t: 'I {haven\'t seen} him since supper.', face: 'smile', press: [['me', 'You told us this morning that you had met him.'], ['hinata', 'I meant at supper.', 'smile'], ['', 'He has started to wash a cup that isn\'t there.']] },
      { id: 'calm', t: 'There is no reason to {worry}.', face: 'smile', press: [['hinata', 'People get so frightened. Then they run. Somebody always gets hurt when they run. I only want everybody to stay in their seats.', 'neutral'], ['', 'I think about the bridge. He was fourteen.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. Nobody else does, either. He can\'t stand that. He never could.'], ['hinata', 'Isn\'t it a nice, quiet afternoon!', 'laugh']] }, { talk: [['', 'I say nothing. He hums four notes. He hears himself do it.']] }],
    objections: [
      { id: 'seen', line: 'seen', with: ['cups'], show: 'A', talk: [['me', 'There are two cups on the rack. Both of them have been washed twice.'], ['me', 'Who was the second one for?'], ['hinata', 'I might have been thirsty.', 'smile'], ['', 'Nobody laughs. He waits for it a little longer than he should.']], becomes: { id: 'seen', t: 'I saw him {at three}.', face: 'weary', press: [['hinata', 'On the stairs. He had no shoes on. I thought, he doesn\'t want to wake anybody. How considerate.', 'weary']] } },
      { id: 'rest', line: 'rest', with: ['resting', 'hook'], show: 'A', talk: [['me', 'His bed is empty. His coat is here, and so are his shoes. Where is he resting, Hinata?'], ['hinata', 'Somewhere quiet.', 'neutral'], ['me', 'You have told us that once before. About somebody else.'], ['hinata', 'They were all standing up.', 'weary']], becomes: { id: 'rest', t: 'I {don\'t know} where he is.', face: 'weary', press: [['hinata', 'I didn\'t ask. I saw his face, and I didn\'t ask. I made tea.', 'weary']] } },
    ],
    soft: [{ line: 'calm', with: ['needle', 'B', 'C', 'sealed', 'sat', 'A', 'parcel'], talk: [['hinata', 'Please. Not in front of everybody.', 'neutral'], ['', 'That isn\'t where he is soft. I have to ask him about the night.']] }],
    needs: ['seen', 'rest'], breaks: ['hinata', 'weary'],
    broken: [
      ['hinata', 'He said, "I would like to rest now, Hinata." And I knew. I think that I knew. I know what that sounds like.', 'weary'],
      ['hinata', 'I said, "You do that." And I washed his cup.', 'weary'],
      ['', 'Nobody shouts. Even Ada doesn\'t.'],
      ['hinata', 'And this morning I opened my mouth, and that sentence came out. It was all ready. It still had the dust on it.', 'weary'],
      ['me', 'We are going to look for him. All of us. Now.'],
      ['', 'I have already stood up. I think that this was the moment. I have often thought about it since. I think that it was already too late, and I will never know.'],
    ],
    leave: [['hinata', 'Examiner? Don\'t let me do that again. Say my name, if I do it.', 'weary']],
  }],
  debate: { rule: 'cross', people: 'hinata akihito toma fumi ada ida', q: 'Where is Kei?',
    open: [['ada', 'He killed her, and he ran away, and we\'re sitting here, and we\'re TALKING!', 'shock'], ['', 'Everybody has got up. Nobody lets anybody finish.']],
    lines: [
      { id: 'out', who: 'ada', t: 'He has {got out}! Without us!', face: 'shock', press: [['ada', 'He had keys! He had a cupboard!', 'shock']] },
      { id: 'hate', who: 'ida', t: 'He did it because he {hated her}.', face: 'shock', press: [['ida', 'People do. One just doesn\'t see it.', 'neutral']] },
      { id: 'why', who: 'akihito', t: 'She knew something, and he {was ashamed}.', face: 'grave', press: [['akihito', 'Nobody kills somebody out of shame, people say. I have been a defender for ten years. It is the most common reason that there is.', 'grave']] },
      { id: 'stop', who: 'toma', t: 'Can we {look for him} first?', face: 'over', press: [['toma', 'I don\'t care what he did. He hasn\'t got any shoes on.', 'over']] },
      { id: 'mist', who: 'fumi', t: 'He may have {made a mistake}.', face: 'calm', press: [['fumi', 'He has made it once before. I don\'t know whether that makes it better.', 'shock']] },
      { id: 'mine', who: 'hinata', t: 'I {should have asked} him.', face: 'weary', press: [['hinata', 'One word. "Where?" It isn\'t a difficult word.', 'weary']] },
    ],
    object: [{ id: 'notout', line: 'out', with: ['hook'], show: 'A', talk: [['me', 'His coat is here. So are his shoes. It is ten below.'], ['me', 'There was somebody else who went out without his coat. He didn\'t get past the gate, either.'], ['ada', 'Then where IS he?', 'worried']] }],
    agree: [{ id: 'shame', line: 'why', with: ['C', 'parcel'], show: 'C', rebut: { talk: [['ida', 'What is that? What does it say?', 'shock']], answers: [['It says that her mother didn\'t die of a fever.', true], ['It is private.'], ['It is a laundry list.']] },
      talk: [['me', '"Bed twelve. S.\'s mother. I took the wrong ampoule." It was sewn into his coat. Syuri found it. She had only just learned how to read.'], ['', 'I hear what I have said. So does everybody else.'], ['fumi', 'Syuri. Oh, no. It was Syuri first.', 'shock'], ['akihito', 'He told her that it said something else. And she was going to be able to read it by the next morning.', 'grave']] }],
    end: [['', 'So it was him, both times. He had sat there, and had heard all of us say that we didn\'t know who it was. He had asked me to write down that it wasn\'t Ida.'],
      ['', 'There is a slip of paper in my drawer, from yesterday. It says "Kei". I had looked at it, and had thought: how unkind of me. I hadn\'t told anybody. Sayaka was still alive.', null, 'gut11_kei'],
      ['', 'There is a slip of paper in my drawer, from yesterday. It says "Ida". I am glad that nobody has ever seen it.', null, 'gut11_ida'],
      ['', 'There is a slip of paper in my drawer, from yesterday. It says "Sayaka". I will have to burn that.', null, 'gut11_sayaka'], ['toma', 'Somebody is coming.', 'shock'], ['', 'There are steps in the corridor. They are slow. Something is being pulled along behind them.']] },
  closing: { none: [], some: [], all: [],
    always: [
      ['', 'The door opens. It is the gatekeeper. She is walking backward.'],
      ['', 'She has both hands on a gray blanket, and she is dragging it over the threshold, the way one moves a carpet. There is a foot. It has no shoe on it.'],
      ['', 'She lets go. She straightens her cap. She looks round for somebody to report to.'],
      ['gate', 'Hanged.', 'calm'],
      ['', 'She says it like a time of day.'],
      ['', 'Every eye in the room is on her. Not one of us is looking at him. I think that she notices that before we do.'],
      ['gate', 'He was in the way of the boiler.', 'calm'],
      ['hinata', '...', 'weary'],
      ['', 'Toma takes off his coat, the one that Syuri made, and puts it over the blanket. Then there is no sound at all.'],
      ['', 'In the pocket there is a page. The large hand has written nothing on it. There are two lines, in the margin.'],
      ['', '"I took the lamp. I looked at the label. I don\'t know whether I read it."'],
      ['', '"She said that she would stand next to me. K."'],
      ['', 'There is no end to this trial. I keep waiting for the speaker to say that questioning is over. It doesn\'t come on. Of course it doesn\'t. She is standing right here.'],
    ] },
  recon: { cards: [
    { at: '20:00', scene: 'ward', who: 'toma', face: 'calm', t: 'He brings the right box. It is never opened.' },
    { at: '22:00', scene: 'atelier', who: 'sayaka', face: 'quiet', t: 'She finds a slip of paper, and reads it.', gap: 1 },
    { at: '22:30', scene: 'ward', who: 'sayaka', face: 'sad', t: 'She says that she will stand next to him.', gap: 1 },
    { at: '22:45', scene: 'ward', who: 'kei', face: 'hollow', t: 'One needle. Nobody knows if it was a mistake.', gap: 1 },
    { at: '3:00', scene: 'hatch', who: 'hinata', face: 'weary', t: 'Two cups, and a question that isn\'t asked.', gap: 1 },
    { at: '8:00', scene: 'office', who: 'hinata', face: 'smile', t: '"He is resting."' }],
    wrong: [{ scene: 'gate', who: 'kei', face: 'stern', t: 'He climbs over the gate, and is gone.' }, { scene: 'stairs', who: 'toma', face: 'shock', t: 'Toma drops the box, and takes another one.' }, { scene: 'cells', who: 'silas', face: 'smile', t: 'Silas explains to him how it is done.' }],
    end: [['', 'I put the stamp away. There is nobody here whom I could use it on.']] },
  evening: { pending: [
    { scene: 'stacks', talk: [
      ['', 'We put them next to each other. There was some talk about that. Toma said, "She said that she would stand next to him." So we did.'],
      ['fumi', '(There are five cards on the sheet now. I am running out of cards.)', 'shock'],
      ['hinata', 'I would like to say something. I don\'t know any prayers. I know a tune.', 'weary'],
      ['', 'He gets it right, for once. All of the notes. I wish that he hadn\'t.']],
      choose: [
        { t: 'Stand next to Hinata', x: 'He is swaying a little.', flag: 'p2_standh', tie: { hinata: [10, 10] }, talk: [['', 'He leans on me so gradually that I only notice it when I have to put my foot back.'], ['hinata', 'Ask me where I am going.', 'weary'], ['me', 'Where are you going?'], ['hinata', 'Nowhere. I am staying here. Thank you.', 'weary']] },
        { t: 'Stand next to Toma', x: 'He hasn\'t got a coat.', flag: 'p2_standt', tie: { toma: [10, 10] }, talk: [['', 'I open mine. It is large enough for one and a half. He puts his cold nose against my collar, and apologizes to it.']] },
        { t: 'Stand next to Akihito', x: 'He is holding the lamp.', flag: 'p2_standa', tie: { akihito: [10, 10] }, talk: [['', 'The lamp is heavy. After a while we both have a hand on it. We carry it back up like that, all nineteen steps.']] }] },
    { scene: 'hall', talk: [['', 'The gatekeeper is at her window. She is ruling a line.'], ['me', 'Where did you find him?'], ['gate', 'It\'s not in the book.', 'calm'], ['me', 'Did you see him go down there?'], ['gate', 'I see everybody go.', 'grin'], ['', 'I stand there until she has finished her line. It is perfectly straight. It is red.']] },
  ] },
  report: 'I do not know whether it was a mistake. Neither did he. Somebody should have asked him where he was going. The file stays open.', leans: true,
  after: [['', 'I look for the stamp that says "closed". I find it, and I put it back.'], ['', 'If you ever see somebody like that on a staircase: ask them. It isn\'t a difficult word.']],
});
CASES[CASES.length - 1].evening.guilty = CASES[CASES.length - 1].evening.notguilty = CASES[CASES.length - 1].evening.pending;
