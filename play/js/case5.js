/* CASE FIVE: THE LAST EXAMINER. See js/story.js for how lines are written.

   WHAT REALLY HAPPENED
     December        Haas has understood what the ticks on the canteen card mean. Syuri sews a pocket into the lining of his coat. He writes
                     four words for whoever is going to wear it next.
     6 January       He has sent for the old cards. The tea comes. He gives it to the plant, and ticks his own name, so that nobody brings another.
     7 January       He has had his tea, as far as the building knows. So he is taken out of the register, the gate list, the coal and the slates.
     8 January 18:05 He buys a ticket in the hall. 18:10 The gatekeeper can't let him out: he has gone home already. It is in her book.
     8 to 16         He asks every evening. He sleeps on a cot in the stacks. Mizuki brings him soup. On the fourteenth the player gets his office,
                     his desk, and his coat. On three evenings the player walks past him at the gate, and says good evening.
     17 January      Nobody asks. He is sitting on the bench, on the inside. It is a very cold night, and he has no coat.
     18 January 6:00 Hinata finds him. Kei is told that he is nobody. Hinata puts him into a good shirt, pins a rose on it with a chain from his own
                     robe, has him photographed, and takes him to the end of the line with the last tram. Two tickets there, and one back.
     14 February     The snow melts.

   New here:  `answer`   the accused can't speak, so the player answers for him. The lines are the Prosecutor's, and a paper is the answer
              `checks`   this one has to be closed before noon
              `gifts`    a note for somebody who has the right thing in a drawer
              the Prosecutor is a witness. While he stands there, nobody objects */
const GATE5 = { when: 'ticked', scene: 'gate', talk: [
  ['gate', 'Name?', 'calm'], ['me', 'You know my name.'], ['gate', 'I used to. It isn\'t on the new list.', 'grin'], ['gate', 'You\'ve gone home, examiner. This morning, at eight.', 'calm'],
  ['', 'I had ticked my own name on a card in the canteen. It had seemed so restful.'],
  ['', 'It is ten past six. My tram goes at twenty past. There is a bench. It is on the inside.']],
  choose: [
    { t: 'Be a parcel', x: 'Takahashi has had an idea.', when: 'takahashi+ !guilty4', flag: 'parcel', talk: [['takahashi', 'One parcel for Cooper Street! It\'s quite heavy. And it\'s fragile.', 'smile'], ['gate', 'What is in it?', 'calm'], ['takahashi', 'It doesn\'t say.', 'worried'], ['', 'She looks at me for a long time. Then she writes it down. "18:14. One parcel."'], ['', 'He carries me as far as the corner. Then he asks me to sign for myself.']] },
    { t: 'Write yourself in', x: 'It is her book. It is my pen.', flag: 'writtenin', talk: [['', 'I turn the book round, and write down my name, and the time. She watches me do it.'], ['gate', 'That isn\'t how it\'s done.', 'wild'], ['me', 'Is it in the book?'], ['gate', 'It\'s in the book.', 'calm'], ['', 'She opens the gate. Behind me I can hear her blowing on the ink.']] },
    { t: 'Ask again tomorrow', x: 'There is a cot.', flag: 'cot', talk: [['', 'It isn\'t a good cot. Somebody has scratched nine small lines into the wall next to it.'], ['mizuki', 'The blanket is his. He folded it every morning.', 'worried'], ['', 'The next day there is another list, and I am on it. Nobody can tell me who has typed it. Every "e" leans to the right.']] }] };
const COAT5 = { scene: 'office', talk: [['', 'They have sent the coat back up. It is evidence no longer. It is hanging on the hook, as if it had never been away.']],
  choose: [
    { t: 'Send it to his sister', x: 'She has asked for it.', flag: 'coatsent', talk: [['', 'I sew the lining shut first. It isn\'t a good seam. I leave the ticket in the pocket. She might want to know that he had meant to come.']] },
    { t: 'Wear it', x: 'It wouldn\'t be too large, if I ate something.', flag: 'coatworn', talk: [['', 'It is warm. There is a good deal of room in it. I put my own ticket into the pocket, next to the other one.']] },
    { t: 'Leave it on the hook', x: 'For whoever comes next.', flag: 'coathook', talk: [['', 'I put the four words back into the lining. After a while I add a few of my own.']] }] };

CASES.push({
  title: 'The Last Examiner', accused: 'Haas, J.', day: 'fifth', date: 46, dock: 'coat', checks: 6,
  before: ['notguilty1', 'upstairs', 'unread', 'cloth', 'margin', 'notguilty2', 'warm', 'notguilty3', 'mended', 'young', 'trust', 'notguilty4', 'named', 'curtain', 'ticks', 'coffee', 'leftcard'],
  begins: 'as if you had let everybody go',

  morning: {
    calendar: { from: 38, days: 7, label: 'A week later' },
    prologue: { kind: 'yesterday', steps: [
      { scene: 'terminus', talk: [
        ['', 'The thaw came on Sunday. At the end of the line there is a wall, and a bench.'],
        ['', 'I know that bench. I have sat on it, with somebody. There was snow on the other half.', null, 'seen_syuri_4'],
        ['', 'When the snow had gone from it, there was a man sitting there. He had his hands folded, and his eyes shut, and a rose on his shirt.'],
        ['', 'The conductor had seen him since seven in the morning. He thought that he was waiting.']] },
      { days: { from: 45, days: 1, label: 'The next morning' } }] },
    before: [
      ['', 'I have had the coat on my knees all night. "Don\'t drink the tea." Four words, in a small, tidy hand.'],
      ['', 'There is a cup on my desk. It is still warm. Nobody has seen anybody bring it. I give it to the plant.', null, '!ticked !burned'],
      ['', 'There is a cup on my desk. The new card must be up. I give it to the plant.', null, 'burned'],
      ['', 'There is no cup on my desk. There is no coal in my bucket, either. And my slate says that I don\'t exist, but it often does that when it is cold.', null, 'ticked'],
      ['', 'The plant has been dead since January. I had never asked myself what it died of.'],
    ],
    after: [
      ['hinata', 'Good morning! I shan\'t sit down. This one has to be closed before noon.', 'smile'],
      ['', 'He hasn\'t brought any coffee. He has forgotten it. I watch him notice.'],
      ['hinata', 'Haas. Our last examiner. He left his post in January, without a word to anybody, and took the tram to the end of the line, and sat down.', 'neutral'],
      ['hinata', 'It was minus eleven. It is a very sad thing, and a very short one.', 'weary'],
      ['me', 'Who is accused?'],
      ['hinata', 'He is.', 'neutral'],
      ['akihito', 'You are going to try a dead man for being late.', 'grave'],
      ['hinata', 'For leaving, Akihito. If he left, then nobody did anything to him. I should have thought that you would like that.', 'weary'],
      ['akihito', 'And if he didn\'t?', 'book'],
      ['hinata', '{Checks} checks, {name}. There is no afternoon today. And I shall need the coat, for the dock.', 'neutral'],
      ['', 'It is the first time that he has ever come into my office and not smiled at it.', null, 'hinata+'],
    ],
  },
  /* somebody who kept one of the small notebooks can look it up */
  gifts: [{ when: 'kei_notebook', note: 'seventeenth', talk: [
    ['', 'When they have gone I take the small notebook out of the drawer. January. I go through it with a fingernail.'],
    ['', '"18. A man of about thirty. No coat. Cold, since last night. I was told that he is nobody. I have left room for the name."']] }],

  late: 'G',
  delivery: [
    ['mizuki', 'This goes with him. I typed it. I would like somebody to know that I typed it.', 'worried'],
    ['me', 'You remember it?'],
    ['mizuki', 'One remembers all of them. One only doesn\'t look.', 'uneasy'],
    ['mizuki', 'He had a left shoe, too.', 'neutral'],
    ['', 'She has said that as if it were an answer. I don\'t know yet what the question is.'],
  ],

  /* the whole case on one card, before the papers */
  brief: { what: 'J. Haas was the examiner before me. The court says that he left without a word on the eighth of January, took the last tram, and froze to death at the end of the line. Now he is accused of having left.',
    who: [['haas', 'Accused, and dead. The coat on my hook is his.'], ['gate', 'She sits at the gate, and writes down who goes home.']],
    ask: 'Did he really leave?' },

  docs: {
    A: { name: 'Charge sheet', w: 266, x: .01, y: .02, t: [.02, .01], r: -1.2, cls: 'charge', html: `
      <header><b class="seal"></b><h3>Court of Closure</h3><p>City of Varn · Charge sheet</p></header>
      <dl><dt>Accused</dt><dd class="typed">Haas, J., examiner (deceased)</dd></dl>
      <p class="typed"><span data-h="A.left">Left his post on 8 January, without leave and without a word.</span></p>
      <p class="typed"><span data-h="A.where">Found on 14 February at the end of the line.</span> <span data-h="A.night">Froze there on the night that he left.</span></p>
      <div class="stamp red">Before noon</div>` },
    B: { name: 'Gate book', w: 322, x: .285, y: .03, t: [.05, .24], r: 1, cls: 'log repairs gatebook', html: `
      <h3>Gate of the Court</h3><p>Those who go home</p>
      <p class="row hand"><span data-h="B.home"><b>7 Jan</b> 17:00 J. Haas</span></p>
      <p class="row hand"><span data-h="B.some"><b>8 Jan</b> 18:10 Somebody. Not on the list</span></p>
      <p class="row hand"><span data-h="B.some"><b>9 Jan</b> 18:10 The same</span></p>
      <p class="row hand"><span data-h="B.some"><b>to 16 Jan</b> The same. The same.</span></p>
      <p class="row hand"><span data-h="B.none"><b>17 Jan</b> 18:10 Nobody</span></p>` },
    C: { name: 'From the coat', w: 186, x: .575, y: .02, t: [.60, .02], r: -1.6, cls: 'receipt fromcoat', html: `
      <h4>Varn Tramways</h4><p>To the end of the line</p>
      <p class="hand"><span data-h="C.sold">Court, main hall<br>8 Jan, 18:05</span></p>
      <p class="hand"><span data-h="C.punch">Punch here:<i class="hole"></i></span></p>
      <p class="four hand"><span data-h="C.words">Don't drink the tea.</span></p>` },
    D: { name: 'Medical report', w: 244, x: .05, y: .45, t: [.03, .55], r: 1.4, cls: 'medical slip', html: `
      <h3>City infirmary</h3><p><small>J. Haas, 14 February</small></p>
      <p class="hand"><span data-h="D.cold">Cold. K.</span></p>
      <p class="hand"><span data-h="D.soup">Nine days of beard, nine days of soup. K.</span></p>
      <p class="hand"><span data-h="D.shoes">Dry shoes. K.</span></p>
      <p class="hand"><span data-h="D.seen">I have seen him before, on 18 January. I was told that he was nobody. Kei</span></p>` },
    E: { name: 'Photograph', w: 202, x: .80, y: .03, t: [.60, .36], r: 2, cls: 'photosheet', big: 'haas', html: `
      <figure><span data-h="E.eyes" class="eyes"></span><span data-h="E.rose" class="rose"></span></figure>
      <p class="hand">J. Haas, for the file</p>` },
    F: { name: 'Conductor\'s slip', w: 236, x: .345, y: .47, t: [.36, .60], r: -1.3, cls: 'receipt weather conductor', html: `
      <h4>Tramways</h4><p>18 January, last tram</p>
      <p class="hand"><span data-h="F.two">2 to the end of the line<br>1 back</span></p>
      <p class="hand"><span data-h="F.asleep">Second gentleman asleep.<br>Did not wake him.</span></p>` },
    G: { name: 'To all lists', w: 274, x: .63, y: .45, t: [.05, .42], r: 1.2, cls: 'statement tolists', html: `
      <h4 class="typed crook">To all lists</h4>
      <p class="typed crook"><span data-h="G.tea">J. Haas has had his tea.</span></p>
      <p class="typed crook"><span data-h="G.out">Please take him out of: the register, the gate list, the coal, the slates.</span></p>
      <p class="hand"><span data-h="G.done">Done, 7 January</span></p>{more}`,
      more: ['ticked', '<p class="typed crook you"><span data-h="G.done">With the next list, the same for: {initials}</span></p>'] },
  },

  notes: {
    sold:        { t: 'A day too late', x: 'The gate book has him going home on the 7th, at five. He bought this ticket on the 8th, at five past six, in the hall of this building.', from: 'B + C' },
    unpunched:   { t: 'Never punched', x: 'The ticket for the 8th of January has no hole in it. He never got on that tram.', from: 'C' },
    somebody:    { t: 'Somebody', x: '"18:10. Somebody. Not on the list." Nine evenings, one after the other. On the tenth it says "Nobody".', from: 'B' },
    seventeenth: { t: 'The seventeenth', x: 'Kei had him in front of him on 18 January, dead since the night before. The charge sheet has him freezing on the 8th. There are nine days missing.', from: 'A + D' },
    soup:        { t: 'Nine days of soup', x: 'He had eaten, every day, until the end. There is no soup at the end of the line. There is a canteen here.', from: 'D' },
    shoes:       { t: 'Dry shoes', x: 'The last stop was under a meter of snow in January. His shoes are dry. He didn\'t walk to that bench.', from: 'A + D' },
    after:       { t: 'Eyes shut', x: 'Photographs with shut eyes are not accepted. No clerk would have taken this one. It wasn\'t taken for a permit. It was taken afterwards.', from: 'E' },
    rose:        { t: 'A rose, and a chain', x: 'The rose is made of silk. It has been pinned on with a thin gold chain, of the kind that is on the robes of this court.', from: 'E' },
    two:         { t: 'Two there, one back', x: 'The last tram on 18 January. Two tickets to the end of the line, and one back. "Second gentleman asleep."', from: 'F' },
    struck:      { t: 'Taken out', x: 'He had had his tea. So he was taken out of the register, the gate list, the coal and the slates. After that there was no J. Haas who could have gone home.', from: 'G' },
    himself:     { t: 'He ticked it himself', x: 'Chiyo didn\'t make the third tick on the card. He did it himself, so that nobody would bring him another cup. The building took him at his word.', from: 'C + G' },
    nocoat:      { t: 'In a shirt', x: 'He died of the cold, in January, without a coat. His coat was on my hook. I had asked whose it was.', from: 'C + D' },
  },

  magnify: {
    'A.left': '"Without a word." The registry types what it is told.',
    'A.where': 'Straight letters. It says "found". It doesn\'t say that he was lost.',
    'A.night': '"On the night that he left." There is no doctor\'s name next to that.',
    'B.home': 'Ink, and very neat. It has been copied from a list. The other lines haven\'t.',
    'B.some': 'somebody', 'B.none': 'somebody',
    'C.sold': 'Stamped by the machine in the hall, next to the gate. On this side of it.',
    'C.punch': 'unpunched',
    'C.words': 'A small, tidy hand, and a sharp pencil. He has written it as one writes a shopping list.',
    'D.cold': 'He has pressed so hard that one can feel it from the back.',
    'D.soup': 'soup',
    'D.shoes': 'Underlined, and then underlined again.',
    'D.seen': 'He has signed this one with his whole name.',
    'E.eyes': 'He looks like somebody who has been asked to wait for a moment, and doesn\'t mind.',
    'E.rose': 'rose',
    'F.two': 'two', 'F.asleep': 'Pencil, by lamplight. The conductor was being kind.',
    'G.tea': 'Every "e" leans to the right. "Has had his tea." It is quite a long time before I can read on.',
    'G.out': 'struck',
    'G.done': 'Four different hands. Each list has signed for itself.',
  },
  compare: [
    ['B.home', 'C.sold', 'sold'], ['A.left', 'B.home', 'He left on the 8th, and he had gone home on the 7th. The registry and the gate don\'t agree on which day he stopped being here.'],
    ['B.some', 'C.sold', 'somebody'], ['B.none', 'D.seen', 'seventeenth'], ['A.night', 'D.seen', 'seventeenth'], ['A.left', 'D.seen', 'seventeenth'], ['A.night', 'D.soup', 'soup'],
    ['A.where', 'D.shoes', 'shoes'], ['A.night', 'D.shoes', 'shoes'],
    ['C.words', 'G.tea', 'himself'], ['C.words', 'D.cold', 'nocoat'], ['A.night', 'C.punch', 'unpunched'], ['A.left', 'C.punch', 'unpunched'], ['A.left', 'C.words', 'He did leave a word. He left four.'],
    ['D.seen', 'F.two', 'two'], ['D.seen', 'F.asleep', 'two'], ['A.night', 'F.two', 'two'], ['A.where', 'F.asleep', 'two'],
    ['B.home', 'G.out', 'struck'], ['B.home', 'G.done', 'struck'], ['B.some', 'G.out', 'struck'],
    ['E.rose', 'A.where', 'Nobody puts on a rose to run away.'],
  ],
  rules: [
    { id: 'photo', t: 'Photographs with shut eyes are not accepted.',
      hit: { E: 'after' }, none: 'That rule is for photographs.' },
    { id: 'gate', t: 'Nobody passes the gate who isn\'t on the list.',
      hit: { B: 'In order, every line of it. That is what is the matter with it.', G: 'struck' }, none: 'That rule is for the gate.' },
    { id: 'accused', t: 'The accused answers for himself. If he can\'t, the examiner answers for him.',
      hit: { A: 'Then I shall have to. I don\'t think that anybody has ever had to use this one.' }, none: 'That rule is for the accused.' },
  ],

  open: [
    ['judge', TAPES.open],
    ['', 'It is ten in the morning. The speaker says it all the same.'],
    ['hinata', 'Good morning. The charge is leaving one\'s post. The accused is present.', 'neutral'],
    ['', 'He has hung the coat up in the dock. Somebody has brushed it.'],
    ['akihito', 'The accused is a coat.', 'book'],
    ['hinata', 'The law wants him to be present. It doesn\'t say how much of him.', 'neutral'],
    ['akihito', 'Nobody in the gallery has taken off their hat. I noticed that.', 'grave'],
    ['', 'Then somebody does, and then all of them.'],
  ],

  witnesses: [
  { id: 'gate', plate: 'Witness one',
    goal: 'Did he really go home on the seventh?',
    finale: { kind: 'who', q: '"Somebody. Not on the list." Who said good evening to her, nine times?', of: 'takahashi haas hinata nobody', a: 'haas', no: 'No. That would have been in the book.' },
    enter: [
      ['gate', 'Name?', 'calm'], ['me', 'I am the examiner.'], ['gate', 'I know. I like to hear people say it.', 'grin'],
      ['', 'She has brought the gate book. It is chained to her belt. One could also say that the book has brought her.'],
      ['gate', 'You aren\'t in it any more, by the way. I only let you in because you were in already.', 'grin', 'ticked'],
    ],
    lines: [
      { id: 'home', t: 'On the seventh he {went home}.', face: 'calm',
        press: [['me', 'You saw him go?'], ['gate', 'It came with the new list. "Gone home." So he had gone home.', 'calm'], ['me', 'I asked whether you saw him.'], ['gate', 'And I told you what is in the book. I don\'t keep two opinions.', 'grin']],
        ask: { note: 'struck', q: 'What the new list was for', flag: 'listed', talk: [
          ['me', 'He was taken off your list because of a cup of tea.'], ['gate', 'They don\'t give a reason. It would only make the list longer.', 'calm'], ['me', 'And if somebody is taken off it who is still inside?'], ['gate', 'Then he has gone home, and is still inside.', 'grin'], ['', 'She doesn\'t seem to find that difficult.']] } },
      { id: 'never', t: 'My book is {never wrong}.', face: 'grin',
        press: [['me', 'Never?'], ['gate', 'If he\'s in it, he\'s in. If he\'s out of it, he\'s out. Where would there be room for a mistake?', 'grin'], ['', 'I look for the room. There is about as much of it as there is between two bars.']] },
      { id: 'nobody', t: 'After that {nobody asked for him}.', face: 'calm',
        press: [['me', 'Nobody at all?'], ['gate', 'Not one person came to my gate and asked for Mr. Haas.', 'grin'], ['', 'She has chosen the words with care. She is enjoying them.']] },
      { id: 'shut', t: 'The gate {is shut at six}.', face: 'calm',
        press: [['me', 'And after six?'], ['gate', 'After six you say your name, and I look, and then you go home. Everybody does. It takes a moment.', 'calm']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. She licks a finger, and turns a page, and reads it. She can do this all day. She does do it all day.']] },
      { talk: [['', 'I say nothing.'], ['gate', 'He always said good evening.', 'calm'], ['', 'I hadn\'t asked. I look up, and so does she.'], ['gate', 'Somebody did, I mean. There was somebody who used to say good evening.', 'wild']],
        add: { id: 'polite', t: '{Somebody} always said good evening.', face: 'wild', press: [['me', 'Who?'], ['gate', 'He wasn\'t on the list.', 'wild']] } },
      { talk: [['', 'I say nothing. She has stopped turning the pages. She is holding on to one of them.']] },
    ],
    objections: [
      { id: 'bought', line: 'home', with: ['C', 'sold', 'unpunched'], show: 'C',
        rebut: { talk: [['hinata', 'One buys a ticket ahead of time! I always do.', 'smile']],
          answers: [['He was a careful man.'], ['He may have wanted two.'], ['It was sold in the hall, on the eighth, at five past six in the evening. He was still in the building.', true]] },
        talk: [['me', 'You have him going home on the seventh. On the evening of the eighth he bought a ticket, twenty steps from your gate. On this side of it.'], ['gate', 'Somebody bought a ticket.', 'calm'], ['me', 'It was in his coat.'], ['gate', 'Then his coat bought it.', 'grin'], ['', 'The mouth is still grinning. The eye has stopped.']],
        becomes: { id: 'home', t: 'On the seventh he {was taken off the list}.', face: 'wild', press: [['gate', 'That\'s the same thing. It has always been the same thing.', 'wild']] } },
      { id: 'asked', line: 'nobody', also: 'polite', with: ['B', 'somebody'], show: 'B',
        rebut: { talk: [['hinata', 'Somebody! It could be anybody. Varn is full of somebodies.', 'smile']],
          answers: [['Every evening at ten past six, and the tram goes at twenty past.', true], ['There are fewer of them than there were.'], ['Then we should ask all of them.']] },
        talk: [['me', 'Nobody asked for him. But somebody asked. It is in your own book. "18:10. Somebody. Not on the list." For nine evenings.'], ['me', 'He was asking for himself.'], ['', 'It is the first time that I see her look for something in the book, and not find it.']],
        becomes: { id: 'nobody', t: 'He {wasn\'t on the list}.', face: 'wild', press: [['gate', 'What should I have written? I wrote "somebody". That was nearly against the rules.', 'wild']] } },
    ],
    soft: [
      { line: 'never', with: ['B', 'G', 'struck', 'somebody'], talk: [['gate', 'You see? The book does what the list says. You will have to talk to the list.', 'grin'], ['', 'She is right. There is nothing the matter with the book. I look for a different line.']] },
      { line: 'shut', with: ['B', 'C', 'somebody', 'sold'], talk: [['gate', 'Yes. Shut at six. He had... one has to come before six, or say one\'s name.', 'calm'], ['', 'It is a true line. She was going to say something else in the middle of it.']] },
    ],
    needs: ['bought', 'asked'], breaks: ['gate', 'empty'],
    broken: [
      ['gate', 'He said, "Good evening. I would like to go home."', 'empty'],
      ['gate', 'And I said, "But you have gone home, Mr. Haas. It\'s in the book."', 'empty'],
      ['gate', 'He was always so nice about it. He said, "Then I will ask again tomorrow."', 'empty'],
      ['', 'Nine evenings. I had come on the fourteenth. So on three of them I went home through that gate myself.'],
      ['', 'There was a man on the bench. I had said good evening. He had very good manners.'],
      ['gate', 'On the tenth evening it was so quiet. I wrote that down, too.', 'empty'],
    ],
    leave: [['gate', 'Am I still on the list?', 'empty'], ['hinata', 'You are the list, my dear.', 'smile']],
  },
  { id: 'haas', plate: 'The accused', quiet: true, ghost: true,
    goal: 'What would he have said?',
    finale: { kind: 'word', q: 'He did leave something, for whoever was going to wear his coat. What was it?', a: 'WARNING', after: [['me', 'Let the record show that I have read it. A little late.']] },
    answer: { act: 'Answer', x: 'For him', slam: 'That is his answer', fits: 'He answers' },
    call: [
      ['hinata', 'And now the accused.', 'neutral'],
      ['akihito', 'He can\'t answer you.', 'grave'],
      ['hinata', 'Then the examiner will do it for him. It is in the rulebook. I looked it up. I had rather hoped that it wasn\'t.', 'weary'],
    ],
    enter: [
      ['', 'I go and stand next to the dock. The coat smells of dust, and of peppermint.'],
      ['', 'I have only ever seen the photograph. I put him there myself, so that I know whom I am talking for.'],
      ['hinata', 'J. Haas. I have a few questions, and then we can all go to lunch.', 'smile'],
    ],
    lesson: { t: 'Answer for him', x: ['The accused can\'t speak. What the Prosecutor says about him comes to you.', 'Grab a line, and choose <b>Answer</b>. Then show the paper or the note that he would have shown.', 'He was an examiner. He would have had one for everything.'] },
    nothing: [['', 'I hold it up for him. It isn\'t what he would have said. I can tell by how quiet it stays.']],
    lines: [
      { id: 'tram', asked: 'To the accused', t: 'You {took the tram}.', face: 'calm',
        press: [['', 'I give him time. One should, even if it is no use.'], ['hinata', 'He doesn\'t deny it.', 'neutral']] },
      { id: 'night', asked: 'To the accused', t: 'You froze there {the same night}.', face: 'calm',
        press: [['me', 'Which night?'], ['hinata', 'The eighth. It was minus eleven. Nobody would have lasted until the morning.', 'neutral']] },
      { id: 'word', asked: 'To the accused', t: 'You left {without a word}.', face: 'calm',
        press: [['hinata', 'Not even a note. After two years!', 'weary'], ['', 'He says it as if it had hurt him.']] },
      { id: 'coat', asked: 'To the accused', t: 'And you {left your coat} behind.', face: 'calm',
        press: [['hinata', 'In January! Who does that, unless he is running away?', 'neutral'], ['', 'Everybody looks at the dock.']] },
    ],
    wait: [
      { talk: [['', 'I say nothing, and so does he. He is the first witness who is better at it than the Archivist.']] },
      { talk: [['', 'I say nothing. Somewhere in the gallery somebody blows their nose. It is the kindest sound that I have heard in this room.']] },
    ],
    shows: [
      { id: 'tram', line: 'tram', with: ['C', 'unpunched', 'shoes'], show: 'C',
        rebut: { talk: [['hinata', 'Conductors forget. They have such cold hands. Or he walked!', 'laugh']],
          answers: [['He did like walking.'], ['Four miles, through a meter of snow, and his shoes are dry?', true], ['Then he would have saved himself the ticket.']] },
        talk: [['me', 'I have a ticket for the eighth of January, twenty past six. Nobody has ever punched it.'], ['me', 'I didn\'t take the tram. I was on my way to it.'], ['', 'I hadn\'t meant to say "I".']] },
      { id: 'night', line: 'night', with: ['D', 'seventeenth', 'soup', 'somebody', 'B'], show: 'D', flag: 'cotknown',
        rebut: { talk: [['hinata', 'One doctor! And he is always so tired.', 'smile']],
          answers: [['We are all tired.'], ['He has seen me twice, in January and yesterday, and he has signed for it both times.', true], ['Then let us ask another one.']] },
        talk: [['me', 'I had nine days of beard, and nine days of soup. The doctor had me in front of him on the eighteenth of January.'], ['hinata', 'And who is supposed to have given you soup?', 'neutral'],
          ['mizukiback', 'There is a cot down there.'], ['', 'She is standing at the very back, next to the door. I don\'t know how long she has been there.'], ['mizukiback', 'It isn\'t a good cot. I did mention it.']] },
      { id: 'word', line: 'word', with: ['C', 'himself'], show: 'C', free: true, flag: 'fourwords',
        talk: [['me', 'I left four.'], ['', 'I read them out. It doesn\'t take long.'], ['me', '"Don\'t drink the tea."'], ['', 'The clerk doesn\'t write it down. Then the clerk does.'], ['hinata', 'Where was that?', 'weary'], ['me', 'In the lining. For whoever was going to wear it next.']] },
      { id: 'coat', line: 'coat', with: ['G', 'struck', 'nocoat', 'himself'], show: 'G', free: true, flag: 'coatword',
        talk: [['me', 'I couldn\'t come up for it. I had been taken out of the register. There was somebody else in my office.'], ['me', 'They were sitting at my desk. They had a cup of coffee, and excellent handwriting.'],
          ['', 'It was the fourteenth of January. I had asked whose coat that was. I was told that he had left in a hurry.'], ['', 'He was two floors below me, and he was cold.']] },
    ],
    needs: ['tram', 'night', 'coat'], breaks: ['haas', 'calm'],
    broken: [
      ['akihito', 'Let the record show that the accused has answered.', 'grave'],
      ['', 'When I look at the stand again there is nobody there. There is a coat in the dock. It has been brushed.'],
      ['', 'It is a good coat. I should have asked again.'],
    ],
    leave: [['', 'I hang the coat straight, and go back to my place.'], ['hinata', 'There. That wasn\'t so bad, was it?', 'smile']],
  },
  { id: 'hinata', plate: 'Witness three', quiet: true,
    goal: 'What does he know about that tram?',
    finale: { kind: 'last', q: 'He is still smiling.', lines: [['He had gone already!', 'smile'], ['It is a perfectly good word!', 'laugh'], ['Shall we go to lunch?', 'neutral']], final: ['You found him', 'at the gate', 'on the inside'] },
    call: [
      ['akihito', 'One more thing, before lunch. There is a slip from the tramways in the file. The last tram, on the eighteenth of January. Somebody bought two tickets.', 'book'],
      ['hinata', 'Oh, that was me!', 'smile'],
      ['', 'He has said it before he has thought about it. I have never seen that happen to him.'],
    ],
    enter: [
      ['', 'He takes off his robe. He folds it over the back of his chair, very neatly, and walks across the room, and stands where the witnesses stand.'],
      ['hinata', 'I have always wondered what it looks like from here.', 'smile'],
      ['', 'There is nobody at the Prosecutor\'s table. For once, nobody is going to object.'],
    ],
    lines: [
      { id: 'took', t: 'I only {took the tram}.', face: 'smile',
        press: [['me', 'To the end of the line?'], ['hinata', 'It is a nice ride. There is a wall there, and a bench.', 'smile'], ['', 'I know. I have been there. I hadn\'t told anybody how nice it was.', null, 'seen_syuri_4']] },
      { id: 'knew', t: 'I {hardly knew him}.', face: 'smile',
        press: [['me', 'He worked here for two years.'], ['hinata', 'One does lose count! There have been so many. Colleagues, I mean.', 'laugh'], ['', 'There are five cups on his shelf.', null, 'hinata_cups']] },
      { id: 'gone', t: 'When I came, he {had gone already}.', face: 'neutral',
        press: [['me', 'Gone?'], ['hinata', 'Gone. It is a perfectly good word.', 'weary']] },
      { id: 'again', t: 'I would {do it again}.', face: 'weary',
        press: [['me', 'What would you do again?'], ['hinata', 'Ask me that one last.', 'neutral']] },
    ],
    wait: [
      { talk: [['', 'I say nothing. He opens his mouth to object, and remembers where he is standing.']] },
      { talk: [['', 'I say nothing. He hums, two bars of it, a little out of tune. Then he hears himself, and stops.']] },
    ],
    objections: [
      { id: 'took', line: 'took', with: ['F', 'two', 'shoes'], show: 'F', free: true,
        talk: [['me', 'Two tickets to the end of the line, and one back.'], ['hinata', 'He was so tired.', 'weary'], ['', '"Second gentleman asleep. Did not wake him."']],
        becomes: { id: 'took', t: 'I {took him home}.', face: 'weary', press: [['hinata', 'As near as the tram goes.', 'weary']] } },
      { id: 'knew', line: 'knew', with: ['E', 'rose', 'after'], show: 'E', free: true,
        talk: [['me', 'He has a rose on his shirt. It has been pinned on with a chain, and the chain is from a robe. There is one missing on yours.'], ['', 'Everybody looks at the robe on the back of the chair. It has been there the whole time.'], ['hinata', 'It was a good shirt. It only needed something.', 'shy']],
        becomes: { id: 'knew', t: 'He {liked peppermints}.', face: 'weary', press: [['hinata', 'He kept them in the left pocket. He always offered me one. I always said that I had just had one.', 'weary']] } },
    ],
    soft: [
      { line: 'gone', with: ['D', 'seventeenth', 'nocoat', 'B', 'somebody'], talk: [['hinata', 'Yes. That is what I said. He had gone already.', 'weary'], ['', 'It is the truth. He has found a way to say it that I could have walked past.']] },
      { line: 'again', with: ['F', 'two', 'E', 'rose', 'after', 'D', 'G', 'struck'], talk: [['hinata', 'Not yet. Please.', 'neutral'], ['', 'I put it down again. I start with the others.']] },
    ],
    needs: ['took', 'knew'], breaks: ['hinata', 'weary'],
    broken: [
      ['hinata', 'I am always the first one in. He was sitting on the bench at the gate, on the inside, with his hands folded.', 'weary'],
      ['hinata', 'I said good morning. I always say good morning.', 'weary'],
      ['hinata', 'I had seen him, you know. On the stairs, that week. I thought, now there is somebody who has had his tea.', 'weary'],
      ['', 'Nobody in the gallery coughs. One can hear the speaker humming.'],
      ['hinata', 'So I bought two tickets. I thought that somebody ought to take him home.', 'neutral'],
      ['me', 'His coat was on my hook.'], ['hinata', 'Yes.', 'weary'], ['me', 'You told me that he had left in a hurry.'],
      ['hinata', 'It was your first day. I wanted you to like it here.', 'weary'],
      ['hinata', 'I was going to tell you on the roof. I had the sentence ready. And then it was such a nice evening.', 'weary', 'hinata* seen_hinata_4'],
    ],
    fork: {
      press: { t: 'Ask why he didn\'t open the gate.', flag: 'whygate', talk: [['me', 'You have a key. You could have opened that gate on any of those evenings.'], ['hinata', 'It wouldn\'t have been in order.', 'neutral'], ['hinata', 'I know what that sounds like. I have had four weeks to listen to it.', 'weary'],
        ['', 'It is the first time that I have heard him say something true without smiling at it.']] },
      wait: { t: 'Say nothing.', flag: 'robe', talk: [['', 'I don\'t say anything. I go to his chair, and get the robe, and hold it for him. It takes him two attempts to find the sleeve.'], ['hinata', 'Thank you. It is so cold in here.', 'weary'], ['', 'It has never occurred to me that he might be, too.']] },
    },
    leave: [['hinata', 'May I sit down? On the other side, I mean.', 'smile'], ['hinata', 'Well! That was hardly worth getting up for.', 'laugh']],
  }],

  /* everybody at once. One thing in it is wrong (`object`), and one is right (`agree`) */
  debate: {
    rule: 'name', people: 'hinata gate mizuki kei akihito', q: 'Did he leave?',
    open: [['akihito', 'Some of you have seen him since the eighth. I would like you to say so while you are looking at each other.', 'grave'], ['gate', 'Can I bring the book?', 'calm']],
    lines: [
      { id: 'inbook', who: 'gate', t: '[Somebody] went home at five. {It is in the book}.', face: 'calm', press: [['gate', 'In ink. I copied it from the list myself.', 'calm']] },
      { id: 'blanket', who: 'mizuki', t: '[Somebody] {had my blanket}.', face: 'worried', press: [['mizuki', 'For a week. It was folded, every morning. One doesn\'t report a person who folds.', 'uneasy']] },
      { id: 'own', who: 'hinata', t: '[He] {left of his own accord}.', face: 'neutral', press: [['hinata', 'He was always so independent.', 'smile']] },
      { id: 'nobody2', who: 'kei', t: 'They told me that [he] was {nobody}.', face: 'stern', press: [['kei', 'He had peppermints in his pocket. Nobody doesn\'t have peppermints.', 'hollow']] },
      { id: 'wanted', who: 'akihito', t: '[He] {wanted to go home}, and couldn\'t.', face: 'grave', press: [['akihito', 'That is all I have. I can\'t prove it. I can only say it out loud.', 'grave']] },
    ],
    object: [{ id: 'down', line: 'own', with: ['C', 'F', 'unpunched', 'two', 'sold', 'shoes', 'nocoat'], show: 'C',
      talk: [['me', 'He had a ticket, and nobody has ever punched it. He didn\'t leave. He was taken.'], ['hinata', 'Home. He was taken home.', 'weary']],
      becomes: { id: 'own', who: 'hinata', t: '[He] {was taken home}.', face: 'weary', press: [['hinata', 'As far as the tram goes.', 'weary']] } }],
    agree: [{ id: 'dasked', line: 'wanted', with: ['B', 'somebody', 'G', 'struck'], show: 'B', free: true,
      talk: [['me', 'He asked nine times. It is all in the book. One only has to read "Somebody" as if it were a name.'], ['gate', 'That isn\'t how one reads it.', 'wild'], ['gate', 'Is it?', 'empty']] }],
    named: [['gate', 'J. Haas.', 'empty'], ['', 'She says it once more, more quietly, as if she were trying a key.'], ['akihito', 'That makes five. I don\'t think that it has ever been said so often in this building.', 'grave'], ['hinata', 'It is a perfectly ordinary name.', 'weary'], ['', 'Yes. One can hear that now.']],
    end: [['akihito', 'So he was here. All of you have met him, and none of you has told the others.', 'grave'], ['', 'I have met him, too. I say so. It is very quiet.'], ['hinata', 'I would like my lunch now.', 'neutral']],
  },

  /* the pictures with a `gap` are missing until the player puts them there. See js/games.js */
  recon: {
    cards: [
      { at: '7 January', scene: 'office', who: 'haas', face: 'calm', t: 'J. Haas is taken off every list. He is still in the building.' },
      { at: '8 January', scene: 'gate', who: 'haas', face: 'calm', gap: true, t: 'He would like to go home. The book says that he has gone already.' },
      { at: 'Nine evenings', scene: 'gate', who: 'gate', face: 'calm', gap: true, t: 'He asks again. She writes down "Somebody".' },
      { at: '17 January', scene: 'gate', t: 'It is very cold, and nobody asks.' },
      { at: '18 January', scene: 'terminus', who: 'hinata', face: 'weary', gap: true, t: 'In the morning Hinata takes him to the end of the line.' },
      { at: '14 February', scene: 'terminus', t: 'He is found, and charged with having left.' },
    ],
    wrong: [
      { scene: 'tram', who: 'haas', face: 'calm', t: 'He takes the tram, and falls asleep before the last stop.' },
      { scene: 'gate', who: 'haas', face: 'calm', t: 'He climbs over the gate in the dark.' },
      { scene: 'office', who: 'haas', face: 'calm', t: 'He is in a hurry, and forgets his coat.' },
    ],
    end: [['', 'He was here the whole time. There isn\'t one picture in it that I could leave out.'], ['', 'On three of those evenings I said good evening, too. I look for the place where I should be.']],
  },

  closing: {
    none: [['hinata', 'And it isn\'t even noon! You are a marvel, {name}.', 'laugh']],
    some: [['hinata', 'So there were one or two things that he hadn\'t told us. He was always so discreet.', 'smile']],
    all:  [['hinata', 'He went home. I took him. I would like it to say that somewhere.', 'weary'], ['hinata', 'It won\'t, of course.', 'neutral']],
    always: [
      ['akihito', 'If he left, then it was his own fault, and we can go to lunch. If he didn\'t, then he was here. And so were all of us.', 'grave'],
      ['judge', TAPES.end]],
  },

  papers: {
    guilty: { head: 'Examiner went home', lead: `Mr. J. Haas, formerly of the Court of Closure, left his post on 8 January without leave, the Court found this morning, and was cold. The Court regrets the inconvenience to the tram.`,
      more: 'Employees are reminded to take their coats.',
      side: [['Coal', 'One lump per household. Residents may look at it together.'], ['Situations vacant', 'None.']] },
    notguilty: { head: 'Examiner never left', lead: `The Court finds that Mr. J. Haas did not leave his post in January. He will be missed from now on. Examiner {misname} signed the file.`,
      more: 'The bench at the gate has been turned round.',
      side: [['Tramways', 'The end of the line has been moved one stop further.'], ['Coal', 'One lump per household. Residents may look at it together.']] },
    pending: { head: 'Clock stopped', lead: `The clock above the gate of the Court of Closure has stopped at ten past six. Residents are asked not to read anything into this.`,
      more: 'It is right twice a day, and will not be repaired.',
      side: [['Lost', 'One hat. The owner took it off, and can\'t remember why.'], ['Coal', 'One lump per household. Residents may look at it together.']] },
  },

  evening: {
    guilty: [
      { paper: 'guilty' },
      { letter: ['Office of Pensions', 'Re: Haas, J. Examiner.', 'As he left without leave, there will be no pension. His sister has been informed.', 'She has asked whether she may have the coat.'] },
      COAT5, GATE5,
      { when: '!ticked', scene: 'gate', talk: [['gate', 'Name?', 'calm'], ['', 'I say my name. She looks. It takes a moment. I had never noticed that it takes a moment.'], ['gate', 'Good night, examiner. Mind the bench.', 'grin']] },
      { scene: 'office', talk: [['hinata', 'You let him go home. I wanted to thank you for that.', 'weary'], ['', 'He means it. I had thought that I had done something else.'], ['hinata', 'I did forget your coffee this morning. It has bothered me all day.', 'smile']] },
    ],
    notguilty: [
      { paper: 'notguilty' },
      { scene: 'terminus', talk: [['', 'We are six people, and a conductor. Nobody makes a speech. Kei reads out one line from a very small notebook.'], ['kei', '"J. Haas, examiner. Cold."', 'hollow'], ['kei', 'I had left room for the name.', 'worried'],
        ['syuri', 'I made that pocket. I would have made it bigger, if he had said what it was for.', 'sad'], ['', 'When we leave, there is a second rose on the bench. I didn\'t see who put it there. Somebody had been humming.']] },
      GATE5,
      { when: '!ticked', scene: 'gate', talk: [['', 'It is ten past six. The gatekeeper is holding a handkerchief over her eye. She has only the one.'], ['gate', 'I\'ve got something in it. It takes me about a minute.', 'calm'], ['', 'The gate isn\'t locked. Somebody goes past me, quite fast. I believe that he has been working late since the autumn.'], ['gate', 'It\'s possible that I\'ll have it again tomorrow.', 'grin']] },
      COAT5,
      { scene: 'office', talk: [['hinata', 'They have asked me who called me as a witness. I said that I couldn\'t remember.', 'smile'], ['hinata', 'It is the first thing that I have ever forgotten. It\'s quite nice.', 'weary'], ['', 'There are two cups on the tray. He has washed both of them twice. He sits down, and drinks his own.']] },
    ],
    pending: [
      { paper: 'pending' },
      COAT5,
      { days: 2, label: 'Two days later' },
      GATE5,
      { scene: 'gate', talk: [['', 'At ten past six the gatekeeper unlocks the gate, and opens it, and holds it. Nobody goes through. After a minute she shuts it again.'], ['me', 'Who was that for?'], ['gate', 'He\'s pending.', 'calm'], ['gate', 'He might ask.', 'empty']] },
      { scene: 'stacks', talk: [['mizuki', 'I have put him under H. It is the first time that he has been under anything since January.', 'smile'], ['mizuki', 'I took the blanket down to the cot. One ought to have a blanket on a cot.', 'worried', '!cot']] },
    ],
  },

  report: 'The examiner has reviewed the file. The file is closed.',
  /* this day ends with an old file */
  ending: 'file',
  after: [
    ['', 'It is nearly midnight when somebody knocks. Nobody ever knocks here.'],
    ['akihito', 'I would like to reopen one.', 'neutral'],
    ['', 'It is an old file. There is dust on it, except at the corners, where a hand would hold it.'],
    ['akihito', 'Nine years. It took them one morning.', 'grave'],
    ['me', 'Who is it?'],
    ['akihito', 'He borrowed some library books. They are due.', 'book'],
    ['akihito', 'I should have told you over the soup. I had the spoon in my hand.', 'grave', 'seen_akihito_4'],
    ['akihito', 'I have known since your first day. I wanted to see first what you would do with the others.', 'grave'],
    ['', 'He puts it on my desk, and turns it round, so that I can read it. There is a stamp on the last page, and a signature.'],
    ['', 'It is a very good hand. It has hardly changed.'],
  ],
});
