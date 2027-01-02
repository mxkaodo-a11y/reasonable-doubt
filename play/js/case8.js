/* ONE MORE FILE: THE WEDDING. See js/story.js for how lines are written. The idea and the people in it are Mikado's.
   It isn't the eighth day. It lies in the drawer until somebody has finished case seven, and nothing in it changes anything else.

   WHAT REALLY HAPPENED
     Vera was a nursing sister in a convent. She left it to marry Emil Brandt. His mother, Agnes, didn't want her in the family.
     Monday          Agnes finds Silas, and pays him the first half. She gives him a room, an hour and a name. The name is her son's.
                     She would rather have no son than this marriage.
     Saturday 23:15  Vera and Emil go up to room 12. Silas has room 11. There is a door between the two.
              23:30  Vera takes a shower. Room 11 asks the porter how long the water next door is going to run.
              23:35  Fireworks, forty rockets, until 23:45. 23:40 Silas goes through the door. Nobody can tell one bang from another.
                     He puts the gun next to the right hand. Emil was left-handed. He loses a glove.
              23:55  Agnes sends the second half to room 11. Nobody has found Emil yet.
     Sunday   00:05  Vera comes out of the bathroom, and calls an ambulance. She believes that he did it himself.
              00:20  Agnes tells the police that she heard the shot at 23:40, and that it was murder. Both are true, and she can't know either.
              01:30  Kei works out the time: 23:40. */
CASES.push({
  title: 'The Wedding', accused: 'Vera Brandt', day: 'last', date: 26, dock: 'bride', bonus: true,
  before: ['cloth', 'named'],
  warning: ['This one is more serious than the others.', 'It is about murder, and people in it talk openly about suicide. Nothing is shown.', 'If that is too close to you today, leave it in the drawer. The rest of the game is complete without it. And if it is about you: please tell somebody you trust, or look for a number to call at findahelpline.com.'],

  morning: {
    before: [
      ['', 'There is one file that I have never told anybody about. It was a Sunday in January, and it isn\'t in any of the calendars.'],
      ['', 'The court is closed on Sundays. They had to fetch somebody with a key.'],
    ],
    after: [
      ['hinata', 'I am sorry about your Sunday, {name}. I brought coffee. It isn\'t good coffee. Everything is shut.', 'neutral'],
      ['', 'He isn\'t smiling. I hadn\'t known that he could do that before noon.'],
      ['hinata', 'There was a wedding last night, at the Harbor Hotel. Two families, a hundred guests, a band. At midnight the groom was dead in his room. He had been shot.', 'neutral'],
      ['me', 'Who was with him?'],
      ['hinata', 'His wife. She had been that for eight hours.', 'neutral'],
      ['hinata', 'She says that it was suicide. She was in the shower, and she heard nothing. His mother says that it was murder, and that she heard it very well.', 'neutral'],
      ['akihito', 'And nobody else has anything to say. There are two women, and two times of day. That is the whole file.', 'grave'],
      ['me', 'And who has been arrested?'],
      ['hinata', 'The bride, of course. One can\'t arrest the mother of the groom.', 'smile'],
      ['', 'There it is. It took him about a minute.'],
      ['hinata', '{Checks} checks. Nobody will blame you if you need fewer.', 'neutral'],
    ],
  },

  late: 'F',
  delivery: [
    ['mizuki', 'From the night porter. He put it into the box for the laundry. I think that was my mistake.', 'neutral'],
    ['me', 'You weren\'t at the hotel, Mizuki.'],
    ['mizuki', 'No. I have never been to a wedding. People say that they are loud.', 'uneasy'],
    ['', 'She leaves it in the middle of the desk. She doesn\'t say anything about the cold today.'],
  ],

  brief: { what: 'Emil Brandt got married yesterday. Shortly after midnight he was found dead in his hotel room, with a gunshot wound. His wife says that it was suicide. His mother says that it was murder, and that his wife did it.',
    who: [['vera', 'Accused. She was married to him for eight hours.'], { name: 'Emil Brandt', x: 'The dead man, and the groom.' }, ['agnes', 'His mother. She says that she heard the shot.'], ['kei', 'The doctor. He worked out the time.']],
    ask: 'Did Vera kill her husband?' },

  docs: {
    A: { name: 'Charge sheet', w: 268, x: .01, y: .02, t: [.02, .01], r: -1.4, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed">Vera Brandt, married since yesterday</dd>
      <dt>Deceased</dt><dd class="typed">Emil Brandt, 26, her husband</dd></dl>
      <p class="typed"><span data-h="A.found">Found dead in room 12 of the Harbor Hotel. One shot.</span> <span data-h="A.says">The accused calls it suicide.</span></p>
      <p class="typed"><span data-h="A.glove">Also in the room: one black glove. Belongs to nobody.</span></p>
      <div class="stamp red">For closure</div>` },
    B: { name: 'Statement, Agnes Brandt', w: 278, x: .285, y: .03, t: [.05, .25], r: 1.1, cls: 'statement', photo: 'agnes', html: `
      <h4 class="typed">Statement of Agnes Brandt, his mother</h4>
      <p class="typed"><span data-h="B.taken">Taken at the hotel, 00:20.</span></p>
      <p class="typed"><span data-h="B.heard">I was in the ballroom. At 23:40 I heard the shot.</span></p>
      <p class="typed"><span data-h="B.she">My son didn't do this. <s>That woman</s> His wife did.</span></p>
      <p class="sign" data-h="B.sign"><i class="hand">A. Brandt</i><small>Signed, page 1 of 1</small></p>` },
    C: { name: 'Medical report', w: 250, x: .555, y: .02, t: [.48, .02], r: -.9, cls: 'medical slip', photo: 'kei', html: `
      <h3>City infirmary</h3><p><small>E. Brandt, Sunday</small></p>
      <p class="hand"><span data-h="C.time">Died at 23:40. It took me until 01:30 to say so. K.</span></p>
      <p class="hand"><span data-h="C.gun">Weapon next to his right hand. K.</span></p>
      <p class="hand"><span data-h="C.ink">Ink on the side of the left. He has signed something today. Kei</span></p>` },
    D: { name: 'Ambulance exchange', w: 214, x: .17, y: .56, t: [.01, .62], r: 1.5, cls: 'receipt', html: `
      <h4>Ambulance</h4><p>Night exchange, Sunday</p>
      <p class="hand"><span data-h="D.call">00:05<br>Harbor Hotel, room 12</span></p>
      <p class="hand"><span data-h="D.words">"My husband. Please."</span></p>
      <p><small data-h="D.clock">Times by the clock of the exchange</small></p>` },
    E: { name: 'Wedding program', w: 236, x: .785, y: .03, t: [.56, .32], r: 1.8, cls: 'notice', html: `
      <h3>Harbor Hotel</h3><p class="sub"><span data-h="E.names">Vera and Emil</span></p>
      <p><span data-h="E.band">Dancing until midnight. Two violins, one accordion.</span></p>
      <p class="big"><span data-h="E.fire">Fireworks<br><b>23:35 to 23:45</b><br>Forty rockets</span></p>
      <p><span data-h="E.piano">We are sorry about the piano. It was burned for heating.</span></p>` },
    F: { name: 'The porter\'s receipt', w: 224, x: .385, y: .53, t: [.56, .64], r: -1.5, cls: 'receipt', html: `
      <h4>Night porter</h4><p>Harbor Hotel</p>
      <p class="hand"><span data-h="F.time">23:55<br>One envelope for room 11</span></p>
      <p class="hand"><span data-h="F.from">From Mrs. A. Brandt</span></p>
      <p class="hand"><span data-h="F.half">"The second half, as agreed."</span></p>` },
    G: { name: 'Hotel register', w: 300, x: .625, y: .52, t: [.22, .41], r: 1, cls: 'log', html: `
      <h3>Harbor Hotel</h3><p>Second floor, Saturday</p>
      <p class="row hand"><span data-h="G.twelve"><b>12</b> Mr. and Mrs. Brandt</span></p>
      <p class="row hand"><span data-h="G.tuner"><b>11</b> Silas, piano tuner</span></p>
      <p class="row hand"><span data-h="G.paid">Paid for by A. Brandt</span></p>
      <p class="row hand"><span data-h="G.water"><b>23:30</b> 11 asks: how long does</span></p><p class="row hand"><span data-h="G.water">the water in 12 run?</span></p>` },
  },

  notes: {
    hand:   { t: 'The wrong hand', x: 'There is ink on the side of his left hand, so he wrote with his left. The gun was lying next to the right one.', from: 'C' },
    bangs:  { t: 'Forty bangs', x: 'At 23:40 there were fireworks on the terrace, forty rockets in ten minutes. Nobody could have told one shot from all of that.', from: 'E' },
    knew:   { t: 'Too early to know', x: 'At 00:20 Agnes Brandt knew that he had died at 23:40. The doctor only found that out at half past one.', from: 'B + C' },
    woman:  { t: '"That woman"', x: 'Agnes Brandt first called her "that woman". Then she crossed it out.', from: 'B' },
    glove:  { t: 'A glove too many', x: 'One black glove, for a right hand. It is too large for her, and it wasn\'t his.', from: 'A' },
    piano:  { t: 'There is no piano', x: 'The man in room 11 is a piano tuner. The hotel has burned its piano.', from: 'E + G' },
    water:  { t: 'Somebody was listening', x: 'At 23:30 the water was running in room 12, as Vera says. And room 11 wanted to know for how long.', from: 'G' },
    room:   { t: 'Who paid for room 11', x: 'The room next door, with a door in between, was paid for by A. Brandt.', from: 'G' },
    halves: { t: 'Two halves', x: '"The second half, as agreed." So there has been a first one, and somebody has now finished something.', from: 'F' },
    before: { t: 'Ten minutes too soon', x: 'Agnes Brandt paid the rest at 23:55. Nobody knew that her son was dead until 00:05.', from: 'D + F' },
    timed:  { t: 'The exchange has its own clock', x: 'Nobody can choose the time on an ambulance call. 00:05 is 00:05.', from: 'D' },
  },

  magnify: {
    'A.found': 'The door to the corridor was locked. Nobody has written down anything about the other door.',
    'A.says': 'It says "calls it". Somebody in the registry has already decided.',
    'A.glove': 'glove',
    'B.taken': 'Twenty past midnight. He had been found a quarter of an hour earlier.',
    'B.heard': 'Straight letters, an ordinary typewriter. This is really what she said.',
    'B.she': 'woman',
    'B.sign': 'A very steady hand, for that night.',
    'C.time': 'He has underlined the half past one. He is annoyed that it took so long.',
    'C.gun': 'Next to it. Not in it.',
    'C.ink': 'hand',
    'D.call': 'Pencil, in a hurry. The five has gone through the paper.',
    'D.words': 'That was the whole call. It is enough.',
    'D.clock': 'Printed on every slip. The rulebook has something to say about it.',
    'E.names': 'In gold. They have spelled both of them right.',
    'E.band': 'Two violins, one accordion. One has to dance to something.',
    'E.fire': 'Printed a week ago. Everybody who was invited knew when it was going to be loud.',
    'E.piano': 'Half the pianos in Varn have gone that way. It was a hard winter.',
    'F.time': 'The porter writes the time first, and then everything else.',
    'F.from': 'He knows her by name. She has been in and out all week.',
    'F.half': 'halves',
    'G.twelve': 'They have signed it together. His half leans to the left.',
    'G.tuner': 'No surname, and no address. The porter has put a small question mark next to it.',
    'G.paid': 'room',
    'G.water': 'water',
  },
  compare: [
    ['B.heard', 'E.fire', 'bangs'], ['C.time', 'E.fire', 'bangs'],
    ['B.taken', 'C.time', 'knew'], ['B.heard', 'C.time', 'knew'],
    ['E.piano', 'G.tuner', 'piano'], ['E.band', 'G.tuner', 'piano'],
    ['D.call', 'F.time', 'before'], ['D.call', 'F.half', 'before'],
    ['C.gun', 'G.twelve', 'hand'],
  ],
  rules: [
    { id: 'calls', t: 'Ambulance calls are timed by the exchange, and not by the caller.',
      hit: { D: 'timed' }, none: 'That rule is for the ambulance.' },
    { id: 'doctor', t: 'Medical reports need a physician\'s signature.',
      hit: { C: 'He has signed every line of it. He doesn\'t want anybody to add one.' }, none: 'That rule is for medical reports.' },
    { id: 'witness', t: 'Witness statements must be signed on every page.',
      hit: { B: 'One page, one signature. In order. The rule doesn\'t ask how she knew.' }, none: 'That rule is for witness statements.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['hinata', 'Good afternoon. I will keep it short. Emil Brandt was twenty-six years old. He was shot on the night of his wedding, and there was one other person in the room.', 'neutral'],
    ['', 'There are two families in the gallery. They have left four rows empty between them.'],
    ['', 'The accused is wearing a black veil. Before she was a bride she was a nursing sister, in a convent. They have kept the white dress as evidence, and so she has put on the only other thing that she owns.'],
    ['vera', 'I would like it to be over. I don\'t mind how.', 'sad'],
    ['akihito', 'I do. Sit up, please.', 'grave'],
    ['mother', 'Ask her why she isn\'t crying.'],
    ['', 'That came from the first row. She isn\'t crying, either.'],
  ],

  witnesses: [
  { id: 'vera', plate: 'The accused',
    goal: 'Did he really do it himself?',
    finale: { kind: 'word', q: 'What was louder in that bathroom than anything outside it?', a: 'WATER', after: [['me', 'You couldn\'t have heard it, Vera. Nobody could. That isn\'t something that you have done wrong.']] },
    enter: [
      ['vera', 'Vera. Vera Brandt. I have only written that once.', 'calm'],
      ['', 'She has very tired eyes, and she looks straight at me with them. She has brought a prayer book, and doesn\'t open it.'],
    ],
    lines: [
      { id: 'bath', t: 'I was {in the shower}.', face: 'calm',
        press: [['me', 'For how long?'], ['vera', 'Half an hour. In the convent we had three minutes, and it was cold. I wanted to know what it was like.', 'calm'], ['', 'Somebody in the gallery laughs, and is ashamed of it.']],
        ask: { note: 'water', q: 'Who else knew that', flag: 'eleven', talk: [
          ['me', 'At half past eleven somebody asked the porter how long your water was going to run.'],
          ['vera', 'Who would want to know that?', 'uneasy'],
          ['me', 'Room eleven.'],
          ['vera', 'We didn\'t know that there was anybody in eleven.', 'uneasy']] } },
      { id: 'heard', t: 'I {didn\'t hear} a shot.', face: 'calm',
        press: [['me', 'What did you hear?'], ['vera', 'The water. And the rockets, a little. I counted them. It was like being a child.', 'calm'], ['vera', 'I think that I have counted it.', 'sad'], ['', 'I should have left that question where it was.']] },
      { id: 'self', t: 'It was {suicide}.', face: 'sad',
        press: [['me', 'Why do you think so?'], ['vera', 'The gun was next to his hand. What else is one supposed to think?', 'sad'],
          ['vera', 'And his mother said, on the stairs, that he had been so quiet all day. That he must have understood what he had done.', 'sad'], ['', 'By marrying her. She doesn\'t say it. She has been carrying it around since midnight.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. She turns the ring on her finger, and then she notices that she is doing it.'],
          ['vera', 'He was so happy. That is what I don\'t understand.', 'uneasy']],
        add: { id: 'happy', t: 'He was {so happy}.', face: 'uneasy', press: [['vera', 'He had put ink on the tablecloth. He always does, he drags his hand through it. He signed his name, and then he danced with the blot.', 'calm'], ['', 'Drags his hand through it. Only some people do that.']] } },
      { talk: [['', 'I say nothing. She is good at it, too. They must have taught her.']] },
    ],
    objections: [
      { id: 'self', line: 'self', with: ['C', 'hand'], show: 'C',
        rebut: { talk: [['hinata', 'A man can pick up a thing with either hand, examiner.', 'neutral']],
          answers: [['He was tired from dancing.'], ['Not that thing, and not with the hand that he can\'t even write with.', true], ['Perhaps he wanted to be careful with the ink.']] },
        talk: [['me', 'There was ink on his left hand, Vera. He wrote with his left.'], ['me', 'The gun was next to the right one.'], ['vera', 'He can\'t even open a door with his right.', 'uneasy']] },
    ],
    soft: [{ line: 'heard', with: ['E', 'bangs', 'B'],
      talk: [['vera', 'No. I didn\'t hear it. I have tried to remember it, and I can\'t.', 'sad'], ['', 'I believe her. That line can stay. It is the next one that she has been told to believe.']] },
    { line: 'bath', with: ['G', 'E', 'D'],
      talk: [['vera', 'I was. I am sorry. I was.', 'sad'], ['', 'The register says the same. That line is true.']] }],
    needs: ['self'], breaks: ['vera', 'shock'],
    broken: [
      ['vera', 'Then he didn\'t do it?', 'shock'],
      ['vera', 'He didn\'t want to go?', 'grief'],
      ['', 'It takes me a moment to understand what I am hearing. She is the accused, and I have just taken away the only thing that could have saved her. And she is crying because she is glad.'],
      ['hinata', 'If it wasn\'t suicide, then it was murder. And there was nobody else in the room. I am grateful to you, examiner.', 'smile'],
      ['me', 'There was a glove in it.', null, 'glove'],
      ['vera', 'It wasn\'t ours. I told them that it wasn\'t ours.', 'uneasy', 'glove'],
    ],
    leave: [['vera', 'He wasn\'t unhappy. Would you write that down? Somewhere where it stays?', 'grief'], ['me', 'I have written it down.']],
  },
  { id: 'agnes', plate: 'Witness two',
    goal: 'What did she really hear?',
    finale: { kind: 'who', q: 'There was somebody in the room next door, and Agnes Brandt has paid for it. Who?', of: 'kei silas takahashi vera', a: 'silas', no: 'No. That isn\'t the name in the register.',
      after: [['me', 'His name is Silas. Would somebody please ask him to come in?']] },
    enter: [
      ['agnes', 'Agnes Brandt. I am his mother. I don\'t know whether one says "was".', 'worried'],
      ['', 'A pink pullover, and glasses on the end of her nose. She folds her hands on the rail as if it were a kitchen table. The whole room would like to get her a blanket.'],
      ['hinata', 'Only what you have told us, Mrs. Brandt. Take your time.', 'neutral'],
    ],
    lines: [
      { id: 'shot', t: 'At twenty to twelve I heard {the shot}.', face: 'worried',
        press: [['me', 'You are quite sure about the time?'], ['agnes', 'Quite sure. I was looking at the clock.', 'calm'], ['me', 'Why?'], ['agnes', 'One looks at clocks.', 'calm']],
        ask: { note: 'knew', q: 'How she knew the time', flag: 'clock', talk: [
          ['me', 'You told the police 23:40. That was at twenty past twelve. The doctor needed until half past one to find that out.'],
          ['agnes', 'Then I was quicker than the doctor.', 'calm'],
          ['me', 'You were quicker than everybody.'],
          ['agnes', 'A mother feels these things.', 'stern']] } },
      { id: 'near', t: '{Nobody else} was near that room.', face: 'calm',
        press: [['me', 'How do you know that? You were in the ballroom.'], ['agnes', 'They wanted to be alone. I made sure of it.', 'calm'], ['', 'She says it kindly. I write it down exactly as she has said it.']] },
      { id: 'bless', t: 'I gave them {my blessing}.', face: 'worried',
        press: [['agnes', 'I made the cake. Four layers. One doesn\'t make four layers for somebody one doesn\'t like.', 'calm']],
        ask: { note: 'woman', q: 'Two words that are crossed out', flag: 'that', talk: [
          ['me', 'In your statement you first called her "that woman".'],
          ['agnes', 'I was upset.', 'calm'],
          ['me', 'You corrected it very neatly.'],
          ['agnes', 'I am a neat person. She came out of a convent with one suitcase. Nobody knows who her people are. But I have corrected it, as you see.', 'stern']] } },
    ],
    wait: [
      { talk: [['', 'I say nothing. She looks at her watch. Then she looks at the door on the left, where the witnesses wait, and then quickly at me.']] },
      { talk: [['', 'I say nothing. She smiles at me, a little, like somebody who has all afternoon.']] },
    ],
    objections: [
      { id: 'shot', line: 'shot', with: ['E', 'bangs'], show: 'E',
        rebut: { talk: [['hinata', 'A shot doesn\'t sound like a firework, examiner.', 'neutral']],
          answers: [['From the ballroom, through two floors, with a band playing? It sounds exactly like one.', true], ['It was a very small gun.'], ['Perhaps it was the accordion.']] },
        talk: [['me', 'At twenty to twelve there were fireworks on the terrace. Forty rockets, in ten minutes. A hundred people were standing there, and not one of them heard a shot.'],
          ['me', 'You heard forty bangs, Mrs. Brandt. How did you know which one it was?'],
          ['agnes', 'I...', 'worried'], ['agnes', 'I was listening for it.', 'stern'], ['', 'It is so quiet that I can hear the speaker above the bench.']],
        becomes: { id: 'shot', t: 'I was {listening for him}, I mean.', face: 'stern', press: [['agnes', 'One listens for one\'s son. You don\'t have children, examiner. One can tell.', 'stern']] } },
      { id: 'shot', line: 'shot', with: ['C', 'knew'], show: 'C',
        rebut: { talk: [['hinata', 'So she has a good ear, and the doctor is slow. That isn\'t a crime.', 'smile']],
          answers: [['He is a very slow doctor.'], ['Then she should be the doctor.'], ['There were forty bangs in those ten minutes. Nobody\'s ear is that good.', true]] },
        talk: [['me', 'You knew the minute before the doctor did. And at that minute there were fireworks outside the window.'],
          ['me', 'How did you know which one it was?'], ['agnes', 'I was listening for it.', 'stern'], ['', 'It is so quiet that I can hear the speaker above the bench.']],
        becomes: { id: 'shot', t: 'I was {listening for him}, I mean.', face: 'stern', press: [['agnes', 'One listens for one\'s son. You don\'t have children, examiner. One can tell.', 'stern']] } },
      { id: 'near', line: 'near', with: ['G', 'room', 'water', 'piano'], show: 'G',
        rebut: { talk: [['hinata', 'It is a hotel. There are people in the rooms.', 'laugh']],
          answers: [['Then somebody was near that room after all. Thank you.', true], ['Not in January.'], ['It is a very bad hotel.']] },
        talk: [['me', 'Room eleven is next door. There is even a door in between. It was taken on Saturday, and it was paid for by A. Brandt.'],
          ['agnes', 'For the help. One has to put them somewhere.', 'calm'], ['me', 'What was he helping with?'], ['agnes', 'The music.', 'stern']],
        becomes: { id: 'near', t: 'There was {the man for the piano}.', face: 'calm', press: [['agnes', 'I hardly spoke to him.', 'calm']] } },
    ],
    soft: [{ line: 'bless', with: ['B', 'A', 'halves', 'F', 'before'],
      talk: [['agnes', 'I don\'t see what that has to do with my cake.', 'calm'], ['', 'Not here. I can use that better once I know who it was for.']] }],
    needs: ['shot', 'near'], breaks: ['agnes', 'stern'],
    broken: [
      ['agnes', 'I think that I would like to sit down now.', 'stern'],
      ['', 'Nobody gets her a chair. An hour ago they would have carried her.'],
      ['hinata', 'The witness has lost her son, examiner.', 'weary'],
      ['me', 'Yes. I am trying to find out when she noticed.'],
      ['akihito', 'Let the record show that nobody has laughed.', 'grave'],
    ],
    leave: [['agnes', 'You will see that I am right about her. In the end everybody sees it.', 'calm'], ['', 'She goes back to the first row. She takes her knitting out of her bag.']],
  },
  { id: 'silas', plate: 'Room eleven',
    goal: 'What was he doing in that hotel?',
    finale: { kind: 'last', q: 'He has never had to talk about it before.', lines: [['I was in my room.', 'calm'], ['I heard the fireworks.', 'smile'], ['Nobody can say that I was in there!', 'shock']], final: ['You were paid', 'for something', 'that nobody had found yet'] },
    enter: [
      ['silas', 'Silas. I tune pianos.', 'calm'],
      ['', 'A scar on one cheek, and a long gray coat. He is wearing one black glove. Only one.'],
      ['', 'He hasn\'t looked at the gallery. I notice it because the gallery is looking at him, and one person in it isn\'t.'],
    ],
    lines: [
      { id: 'tuner', t: 'I came to {tune the piano}.', face: 'smile',
        press: [['me', 'Was it badly out of tune?'], ['silas', 'They always are, in a harbor. It\'s the damp.', 'smile'], ['', 'He has answered a good deal faster than a man who is thinking of a piano.']] },
      { id: 'sent', t: '{Nobody} sent me.', face: 'calm',
        press: [['me', 'You simply came?'], ['silas', 'One hears that there is a wedding.', 'calm']] },
      { id: 'inside', t: 'I {never went in} there.', face: 'calm',
        press: [['me', 'In where?'], ['silas', 'Twelve.', 'calm'], ['me', 'I hadn\'t said twelve.'], ['silas', 'It was in the paper.', 'smile'], ['', 'It is Sunday. There is no paper.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He says nothing. It is the first time in this room that I am not winning.'], ['silas', 'I have a tram, examiner.', 'smile']] },
      { talk: [['', 'I say nothing. His bare hand goes into his pocket. It is looking for something that isn\'t there.']] },
    ],
    objections: [
      { id: 'tuner', line: 'tuner', with: ['E', 'piano'], show: 'E',
        rebut: { talk: [['hinata', 'He may not have known that before he got there.', 'smile']],
          answers: [['Then he could have gone home. He stayed until midnight.', true], ['He could have tuned the accordion.'], ['Nobody had told him about the winter.']] },
        talk: [['me', 'The Harbor Hotel doesn\'t have a piano. They burned it in December. It says so in the program, and they are sorry about it.'], ['silas', 'Well. That explains why I couldn\'t find it.', 'smile'], ['', 'Nobody laughs. He hadn\'t expected anybody to.']],
        becomes: { id: 'tuner', t: 'I came for {a job}.', face: 'calm', press: [['me', 'Which one?'], ['silas', 'The one that I was asked to do.', 'calm']] } },
      { id: 'sent', line: 'sent', with: ['G', 'F', 'room', 'halves', 'before'], show: 'F',
        rebut: { talk: [['hinata', 'A mother tips the staff at her son\'s wedding. How suspicious.', 'laugh']],
          answers: [['It was a very large tip.'], ['One doesn\'t tip in halves.', true], ['She should have tipped the band.']] },
        talk: [['me', 'Mrs. Brandt has paid for your room. And at five to twelve she sent you an envelope. "The second half, as agreed."'], ['me', 'What did you agree on?'], ['silas', 'I don\'t talk about clients.', 'calm'], ['', 'It takes him about a second to hear what he has just said.']],
        becomes: { id: 'sent', t: 'I have {a client}.', face: 'shock', press: [['silas', 'I don\'t say names. That\'s the whole trade, not saying names.', 'calm']] } },
      { id: 'inside', line: 'inside', with: ['A', 'glove'], show: 'A',
        rebut: { talk: [['hinata', 'Half of Varn has black gloves. It is January.', 'smile']],
          answers: [['Half of Varn has two of them.', true], ['Not that black.'], ['Then we should ask them all.']] },
        talk: [['me', 'They found a glove in room twelve. Black, for a right hand. You are wearing the left one.'], ['silas', 'It\'s cold in here.', 'calm'], ['me', 'Then you will be glad to have the other one back.'], ['', 'He looks at his hand as if it had said something.']],
        becomes: { id: 'inside', t: 'The door was {open}.', face: 'shock', press: [['silas', 'The one in between. Somebody had seen to that.', 'calm']] } },
    ],
    needs: ['tuner', 'sent', 'inside'], breaks: ['silas', 'shock'],
    broken: [
      ['silas', 'All right. All right.', 'shock'],
      ['silas', 'I was given a room, and an hour, and a name. I\'m always given those three. The hour was very good. One doesn\'t hear it, with the rockets.', 'closed'],
      ['me', 'Whose name was it?'],
      ['silas', 'Emil Brandt.', 'closed'],
      ['silas', 'I asked her whether that was right. I don\'t usually ask. I said, that\'s the same name as yours.', 'closed'],
      ['silas', 'She said, "Yes. That is the trouble with it."', 'closed'],
      ['', 'Nobody moves. In the first row the needles are still going, click, click, and then they stop.'],
      ['vera', 'He asked me to hurry up in there. He said that I was going to miss the fireworks.', 'grief'],
    ],
    leave: [['silas', 'I put it next to the right hand. Most people are right-handed.', 'calm'], ['', 'He says it like somebody who has made a mistake in a sum.']],
  }],

  debate: {
    rule: 'rockets', people: 'hinata agnes vera silas kei akihito', q: 'Who wanted it?',
    open: [['akihito', 'There were eleven rockets left over. I have asked the porter to set them off in the yard. I would like the court to hear what twenty to twelve sounded like.', 'book'], ['hinata', 'Put out the lamps, then. If we are going to do it, let us do it properly.', 'neutral']],
    lines: [
      { id: 'room', who: 'hinata', t: 'There was {only one person} in that room.', face: 'neutral', press: [['hinata', 'One that we know by name. I like to begin with those.', 'smile']] },
      { id: 'flowers', who: 'agnes', t: 'The envelope was {for the flowers}.', face: 'calm', press: [['agnes', 'White ones. They were very expensive, in January.', 'calm']] },
      { id: 'nothing', who: 'vera', t: 'I was next door, and I {heard nothing}.', face: 'sad', press: [['vera', 'I ought to have heard it. Everybody says so.', 'sad']] },
      { id: 'agreed', who: 'silas', t: 'I did {what was agreed}.', face: 'calm', press: [['silas', 'And I was paid on time. That\'s rarer than you think.', 'smile']] },
      { id: 'minute', who: 'kei', t: 'It was {23:40}. I am quite sure.', face: 'stern', press: [['kei', 'At half past one I was quite sure. Not before that.', 'stern']] },
      { id: 'mothers', who: 'akihito', t: 'I would like {to be wrong} about this.', face: 'grave', press: [['akihito', 'I had a mother. I keep thinking about hers.', 'grave']] },
    ],
    object: [{ id: 'dpaid', line: 'flowers', with: ['F', 'D', 'before', 'halves'], show: 'F',
      talk: [['me', 'The flowers were delivered on Saturday morning. You sent this envelope to room eleven, at five to twelve.'], ['me', 'Your son was found at five past. For ten minutes there was nobody in the world who knew that he was dead. Except the man who had done it, and whoever was paying him.'], ['agnes', 'I pay what I owe.', 'stern']],
      becomes: { id: 'flowers', who: 'agnes', t: 'I {pay what I owe}.', face: 'stern', press: [['agnes', 'You can ask anybody.', 'calm']] } }],
    agree: [{ id: 'dheard', line: 'nothing', with: ['E', 'G', 'bangs', 'water'], show: 'E', free: true,
      talk: [['', 'A rocket goes up in the yard. Everybody in the room jumps, and then there is another one, and another one.'], ['me', 'One of those was a gun. Which one?'], ['', 'Nobody says anything. In the first row Agnes Brandt has closed her eyes.'], ['vera', 'Nobody could have heard it.', 'grief'], ['me', 'No. Nobody could.']] }],
    end: [
      ['akihito', 'Mrs. Brandt. He was your son.', 'grave'],
      ['agnes', 'He was. And then he was her husband.', 'calm'],
      ['agnes', 'I brought him up for twenty-six years. I wasn\'t going to give him to somebody with one suitcase.', 'stern'],
      ['', 'She says it in the voice in which one talks about a tablecloth.'],
      ['hinata', 'The court has one file open, and it says Vera Brandt on it. Everything else is, strictly speaking, conversation.', 'weary'],
    ],
  },

  recon: {
    cards: [
      { at: '23:15', scene: 'ballroom', who: 'vera', face: 'calm', t: 'Vera and Emil go upstairs. The band goes on playing.' },
      { at: '23:30', scene: 'hotel', who: 'vera', face: 'book', gap: true, t: 'Vera takes a shower. Next door, somebody is listening.' },
      { at: '23:35', scene: 'terrace', t: 'Fireworks. Everybody is outside, and looks up.' },
      { at: '23:40', scene: 'hotel', who: 'silas', face: 'calm', gap: true, t: 'Silas goes through the door between the two rooms.' },
      { at: '23:55', scene: 'ballroom', who: 'agnes', face: 'calm', gap: true, t: 'Agnes pays the second half. Nobody has found him yet.' },
      { at: '00:05', scene: 'hotel', who: 'vera', face: 'shock', t: 'Vera comes out of the bathroom. She calls an ambulance.' },
    ],
    wrong: [
      { scene: 'hotel', who: 'vera', face: 'uneasy', t: 'Vera comes back into the room with a gun.' },
      { scene: 'terrace', who: 'agnes', face: 'worried', t: 'Agnes hears one shot, and it isn\'t a rocket.' },
      { scene: 'ballroom', who: 'silas', face: 'smile', t: 'Silas tunes the piano until midnight.' },
    ],
    end: [['', 'That is how it could have been. All of it fits, and none of it is on the file.'], ['', 'There is only one name on the file. I can only stamp what is there.']],
  },

  closing: {
    none: [['hinata', 'A sad business, and a clear one. Thank you, examiner.', 'neutral']],
    some: [['hinata', 'There are a few things that don\'t quite fit. It was a wedding. There always are.', 'neutral']],
    all: [['hinata', 'I have been doing this for a long time, {name}. I liked her. I sat next to her, this morning, and I held her hand.', 'weary'], ['hinata', 'I would have signed it.', 'weary']],
    always: [['akihito', 'You don\'t have to be quick about this one.', 'grave'], ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Bride did not weep', lead: `Vera Brandt, a former nursing sister, was found guilty today of the murder of her husband Emil, eight hours after the wedding. She had claimed that it was suicide. The Court noted that she did not cry.`,
      more: 'The mother of the deceased thanked the Court in person. She had brought what was left of the cake.',
      side: [['Harbor Hotel', 'Second floor closed until further notice. We have ordered a piano.'], ['Coal', 'Two sacks per household until further notice.']] },
    notguilty: { head: 'Widow goes home', lead: `Vera Brandt was released today. Examiner {misname} signed the file. A piano tuner has been asked to remain in the city. The Court has no file on anybody else.`,
      more: 'Mrs. Agnes Brandt, mother of the deceased, was unwell, and was taken home in a car.',
      side: [['Harbor Hotel', 'Eleven rockets for sale. Slightly used.'], ['Coal', 'Two sacks per household until further notice.']] },
    pending: { head: 'No edition', lead: `There is no evening edition on Sundays. This sheet has only been printed so that the machines do not freeze.`,
      more: 'Weddings, births and deaths will appear on Monday, in that order.',
      side: [['Harbor Hotel', 'Found on the second floor: one wedding ring. Will be kept for a year.'], ['Coal', 'Two sacks per household until further notice.']] },
  },

  evening: {
    guilty: [
      { paper: 'guilty' },
      { scene: 'office', talk: [['', 'There is an envelope on my desk. Fifteen coins, and a slip that says BONUS.'], ['', 'I think about envelopes for a while.'],
        ['agnes', 'I won\'t disturb you. I only wanted to say thank you.', 'worried'],
        ['agnes', 'There was so much left over. It\'s cherry. I have cut you a piece.', 'smile'],
        ['', 'Her hands are red, up to the wrist. So is her cheek. It is only cherry.'],
        ['agnes', 'You have been very kind to us. To me, I ought to say. There is only me now.', 'smile']] },
      { scene: 'stacks', talk: [['', 'They let me see her for five minutes, downstairs.'], ['vera', 'You wrote it down. That he wasn\'t unhappy.', 'calm'], ['me', 'Yes.'], ['vera', 'Then I have that.', 'calm'], ['', 'She has asked for three minutes of cold water in the mornings. She says that she is used to it.']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { scene: 'terrace', talk: [['', 'The terrace of the Harbor Hotel. Somebody has swept up the sticks.'], ['vera', 'There is one left. The porter gave it to me. I didn\'t see any of them, you know.', 'calm'], ['', 'It goes up, and it is very loud, and for a moment one can see the whole harbor.'], ['vera', 'Yes. That is what it sounded like.', 'grief'], ['vera', 'He was right. I would have been sorry to miss it.', 'calm']] },
      { scene: 'office', talk: [['', 'On Monday there is a cake on my desk. One piece of it, on a good plate.'], ['agnes', 'I don\'t hold it against you, examiner. You had your papers.', 'calm'], ['me', 'Nobody has come for you?'], ['agnes', 'Nobody has opened a file. I asked them. They were very polite.', 'smile'], ['', 'She has red hands, and a red mark on her cheek. It is only cherry.'],
        ['', 'When she has gone I take a new file out of the drawer. I have never opened one before. One only has to write a name on it.'], ['', 'I have excellent handwriting.']] },
    ],
    pending: [
      { paper: 'pending' },
      { scene: 'hotel', talk: [['', 'The second floor of the Harbor Hotel. Eleven is open. It has been cleaned. Twelve isn\'t.'], ['', 'There are two doors next to each other, and one in between, and that one has a new lock on it since this morning.'], ['silas', 'You work on Sundays, too.', 'smile'], ['me', 'They let you go.'], ['silas', 'Nobody has asked me to stay. There wasn\'t a form.', 'calm'], ['silas', 'You\'re good. I\'ll say that. If you ever hear of somebody who wants a piano tuned.', 'smile'], ['', 'He leaves a card on the rail. There is nothing on it. I suppose that is the whole trade.']] },
      { scene: 'stacks', talk: [['me', 'Brandt, Vera. Pending.'], ['mizuki', 'She is still here. She has asked me what one hears down here at night.', 'worried'], ['mizuki', 'I told her, the water. In the pipes. She said that she would rather not.', 'uneasy']] },
    ],
  },

  report: 'The examiner has reviewed the file. He was twenty-six, he was left-handed, and he was happy. The file is closed.',
  after: [['', 'Nobody has asked me to write the second sentence.'], ['', 'It is in there now. It stays.']],
});
