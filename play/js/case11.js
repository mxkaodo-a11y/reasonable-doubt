/* PART TWO, THIRD CASE: THE WINDOW SEAT.

   WHAT REALLY HAPPENED
     Two years ago   In bed twelve of the infirmary Kei took the wrong ampoule, at four in the morning. The patient was Sayaka's mother. He wrote
                     "fever" on the form, and the truth on a slip of paper, and sewed the slip into his coat.
     14 March        Syuri mends that coat, and finds it. She has only just learned to read. There is her letter on it, twice. She asks Kei what it says.
                     He says: "Starch." She practices with Fumi. By tomorrow she is going to be able to read it, and then she will tell Sayaka.
     15 March        Ida oils the sewing machine, and tightens the hinge. Her hands are red.
     16 March 18:30  Everybody is at supper. Kei takes out the two pins that hold the arm of the machine. He only wants it to break, he tells himself.
                     He wipes everything with spirit, and ruins the brushes for the fingerprints.
              18:50  He comes to supper, late. 19:00 to 21:05 he is with Sayaka, in the linen room. Nobody could have a better alibi.
              21:05  Syuri has only one good eye, and so she leans in very close. The arm comes down. The radio next to her falls over, and calls him.
     Nobody finds out that it was him. Only that it was done before supper, and so that Sayaka's alibi for him is worth nothing. She thinks about that. */
CASES.push({
  title: 'The Window Seat', accused: 'Ida Lund', day: 'third', date: 75, dock: 'idadock', part: 2, free: 2, busy: [],
  before: ['cloth', 'named', 'guilty9', 'guilty10', 'end_open', 'syuri_name'],
  morning: {
    prologue: { kind: 'yesterday', words: '16 March', steps: [
      { days: { from: 73, days: 2, label: 'Two days go by. There is nobody left to do the paperwork. Akihito and I do it, and don\'t talk.' } },
      { scene: 'atelier', talk: [
        ['', 'It is cold in here at night. Syuri has taken down the Judge\'s curtain, and is making coats out of it. There are twelve of us. She has finished nine.'],
        ['syuri', 'I sewed this shut once. Nobody told me why. Now I\'m taking out my own stitches. They were very good stitches.', 'warm'],
        ['', 'She has a slate next to her, and a small field radio. Kei has given her that, in case her eye hurts. He has the other one.']] },
      { scene: 'office', talk: [
        ['', 'It is a few minutes past nine in the evening. I am copying a list. Somebody opens my door without knocking.'],
        ['kei', 'Emergency.', 'worried'],
        ['', 'I have never seen him frown like that. Not in panic.'],
        ['', 'I follow him. Somewhere behind us there are other steps. Sayaka is buttoning her collar while she runs.']] },
      { scene: 'atelier', talk: [
        ['', 'The arm of the sewing machine has come down. She always leans in so close, because of her eye.'],
        ['', 'There is a lot of blood. I don\'t look at her face. I am going to remember that I didn\'t.'],
        ['', 'She is whimpering, very softly, like somebody who doesn\'t want to be a bother.'],
        ['kei', 'Hold the lamp. Higher. Hold it.', 'hollow'],
        ['', 'Akihito and Hinata have come after us. Hinata stands in the door. I have never seen him terrified before. He is fourteen years old.'],
        ['hinata', 'Is she... Somebody should hum something. So that she knows where we are.', 'weary'],
        ['', 'Akihito looks at the wall. He looks as if he were disgusted, and a little afraid, and as if he were ashamed of both.']],
        choose: [
          { t: 'Hold her hand', x: 'The one without the needle.', flag: 'p2_hand', tie: { syuri: [10, 0], kei: [5, 0] }, talk: [['', 'She moves one finger in my palm. Slowly, like a seam. First one way, and then the other.'], ['', 'It is a hook. No. It is a snake that has changed its mind.'], ['', 'S.']] },
          { t: 'Hum something', x: 'Hinata can\'t.', flag: 'p2_hum', tie: { hinata: [10, 10] }, talk: [['', 'I hum his tune. I get it a little wrong, and so it is right. After a while he joins in.'], ['', 'With one finger she draws something on the table. It is a hook, or a snake. It is an S.']] },
          { t: 'Hold Sayaka back', x: 'She shouldn\'t see it.', flag: 'p2_back', tie: { sayaka: [10, 0] }, talk: [['sayaka', 'I know her! I know her, let me go, she\'s at the window every morning!', 'sad'], ['', 'Over her shoulder I can see one finger move on the table. It draws an S. Then it stops.']] }] },
      { scene: 'atelier', talk: [['', 'At twenty past nine Kei takes his hand away from her neck. He couldn\'t save her. He sits on the floor for a while.'], ['kei', 'She wanted to read me something tomorrow.', 'hollow'],
        ['', 'She has measured my hand so often that she could have cut a glove for it with her eyes shut. It is the same size as before. I keep looking at it.', null, 'syuri_heart']] },
    ] },
    before: [['', 'It is the seventeenth of March. The library has lent us a box with brushes and powder, for taking fingerprints. Somebody has poured spirit over all of it.'], ['hinata', 'So it wasn\'t an accident.', 'weary']],
    after: [
      ['akihito', 'Somebody made sure that we can\'t find out who. Nobody is going to help us with this one.', 'grave'],
      ['', 'He has said a whole sentence. It is the first one in three days. Neither of us mentions it.'],
      ['hinata', 'We did find one thing. On the hinge of the machine there is a red thumb.', 'neutral'],
      ['me', 'Blood?'],
      ['hinata', 'Dye.', 'neutral'],
      ['ida', 'I repaired it. I oiled it. That was two days ago.', 'neutral'],
      ['ada', 'She repairs everything! She\'s good at it!', 'worried'],
      ['', 'Everybody has taken a step back from her. In this building that is how one gets accused.'],
      ['', 'I am on my own this time.'],
    ],
  },
  brief: { what: 'Last night the arm of a sewing machine came down on Syuri, and killed her. Somebody had loosened it. All fingerprints have been wiped off, except for one, in red dye. Kei and Sayaka were together when it happened.',
    who: [['ida', 'Accused. It is her thumb.'], ['syuri', 'The seamstress. She leaned in close.'], ['kei', 'He was called by radio.'], ['sayaka', 'She was with him.'], ['ada', 'Ida\'s sister.']], ask: 'When was it done?' },
  docs: {
    A: { name: 'Repairs', w: 250, cls: 'log', html: `<h3>Sewing room</h3><p class="row hand"><b>15 March</b> Belt: new</p><p class="row hand">Hinge: oiled, two pins, tight</p><p class="row hand">It sings now.</p><p class="sign"><i class="hand">Ida Lund</i></p><p><small>There is a red thumb on the paper, too.</small></p>` },
    B: { name: 'Kei\'s report', w: 250, cls: 'medical slip', photo: 'kei', html: `<h3>City infirmary</h3><p><small>Syuri, 16 March, 21:20</small></p><p class="hand">The arm came down. It weighs about thirty pounds. She was close to it. She always was.</p><p class="hand">Time: 21:05. Kei</p><p><small>The margin is empty.</small></p>` },
    C: { name: 'Supper list', w: 240, cls: 'receipt', html: `<h4>16 March, soup</h4><p class="hand">18:15 Everybody, 12 plates</p><p class="hand">18:20 Fumi, Syuri, same bench</p><p class="hand">18:50 Kei (late. Kept it warm)</p><p class="hand">19:00 Washed up. Twice. H.</p>` },
  },
  notes: {
    pins: { t: 'Two pins', x: 'The two pins that hold the arm of the machine were lying in the button drawer, sorted by size. They aren\'t broken. Somebody has unscrewed them.', from: 'The sewing room' },
    wiped: { t: 'It smells of the sickroom', x: 'Everything on the table has been wiped with spirit: the wheel, the drawer, the lamp. There isn\'t a single finger on it. Not even Syuri\'s.', from: 'The sewing room' },
    under: { t: 'Under the oil', x: 'The red thumb on the hinge is under the oil, and dry. It is two days old. Whoever took the pins out came later, and wore it thin.', from: 'The sewing room' },
    radio: { t: 'The radio fell over', x: 'The radio has a dent on one side. When it falls over, the button goes down, and it calls by itself. Nobody else has to be there.', from: 'The sewing room' },
    empty: { t: 'The margin is empty', x: 'In nine years Kei has never written a report with nothing in the margin. This one has nothing.', from: 'The sickroom' },
    slate: { t: 'S, twice', x: 'Syuri was practicing letters with Fumi. On her slate it says: "S. MOTHER. NOT THE". The rest is wiped off.', from: 'The sewing room' },
    linen: { t: 'Two hours', x: 'Kei and Sayaka were in the linen room from seven until five past nine. They were not folding any linen.', from: 'The canteen' },
  },
  magnify: {}, compare: [], rules: [],
  walk: {
    intro: [['', 'No fingerprints, no Archivist, no messenger. There is nobody left who brings me things.'], ['', 'If somebody was with somebody else all evening, then it wasn\'t them. That is what everybody thinks. I would like to know about the hours before.']],
    with: {
      akihito: [['akihito', 'I couldn\'t look. I am a grown man. I looked at the wallpaper.', 'grave'], ['me', 'So did I.'], ['akihito', 'It is very ugly wallpaper.', 'neutral']],
      hinata: [['hinata', 'The bridge looked like that. Afterward. I don\'t want to talk about it. I want to walk next to somebody.', 'weary']],
      toma: [['toma', 'She sewed my ribbon back together. She said, "It\'s crooked. I left it crooked. I thought you\'d mind, otherwise."', 'over']],
      fumi: [['fumi', '(She was a very good pupil. She read the way she sewed. She didn\'t let go of a word before it was tight.)', 'shock']] },
    suspects: ['Who do I think it was?', 'ida ada kei sayaka silas'],
    goals: [['pins', 'Was it an accident?'], ['under A', 'What about the red thumb?'], ['wiped', 'Who has wiped everything off?'], ['C linen', 'Where was everybody, and when?'], ['B', 'When did she die?'], ['slate', 'What was she doing that evening?']],
    rooms: {
      robing: { things: [
        { id: 'machine', t: 'The machine', x: .44, y: .66, p: 'machine', gives: 'wiped', talk: [['', 'The arm is made of iron. It folds back on a hinge, so that one can oil it. Two pins keep it from coming down.'], ['', 'The pins are gone.'], ['', 'I breathe on the metal, and hold it against the light. Nothing. It has been polished like a spoon. It smells of spirit.'], ['', 'I know that smell. I have been smelling it for five days, in the sickroom.']] },
        { id: 'hinge', t: 'The hinge', x: .58, y: .46, p: 'lock', gives: 'under', needs: 'wiped', no: [['', 'There is something red on the hinge. I should have a look at the whole machine first.']], talk: [['', 'The red thumb. I have a little powder left that hasn\'t got wet.']], game: { kind: 'rub', look: 'dust', q: 'What is on the hinge?', tip: 'Brush the powder over it.', under: '<span class="thumb"></span>' }, after: [['', 'It is a whole thumb, and it is dry. The oil is on top of it. So first she touched it, and then she oiled it. That was on the fifteenth.'], ['', 'And over that there are scratches, from a small tool. Those are new.']], with: { toma: [['toma', 'I know what it is like if they find your fingers somewhere. They don\'t ask you when.', 'over']] } },
        { id: 'drawer', t: 'The button drawer', x: .3, y: .74, p: 'box', gives: 'pins', talk: [['', 'Hundreds of buttons, sorted by size. Nobody else would ever have noticed.'], ['', 'Two of them aren\'t buttons. They are pins, as long as my finger, with a thread. Somebody unscrewed them, and couldn\'t bring himself to throw them on the floor.'], ['', 'A tidy person. Somebody who is used to counting what he takes out of something.']] },
        { id: 'radio', t: 'The field radio', x: .74, y: .68, p: 'radio', gives: 'radio', talk: [['', 'It has a dent on one side. I put it on the table, and push it over.'], ['', 'Somewhere far away, in the other one, it crackles.'], ['', 'So nobody has to have pressed it. It fell, and it called him.']] },
        { id: 'slate', t: 'Her slate', x: .16, y: .62, p: 'slate', gives: 'slate', talk: [['', '"S. MOTHER. NOT THE". The letters are large, and lean against each other like people on a tram.'], ['', 'The rest has been wiped off. Not with a sleeve. With something that has left no dust at all.']], with: { fumi: [['fumi', '(She had copied it from somewhere. She wouldn\'t tell me where. "It\'s a surprise," she said. "I don\'t know yet who for.")', 'shock']] } }],
        people: {} },
      ward: { things: [
        { id: 'report', t: 'His report', x: .36, y: .62, p: 'paper', gives: 'B', talk: [['', 'The large hand, very tidy. Time, weight, distance. It is a good report.'], ['', 'I look for the small writing. I turn it over. I hold it against the light.'], ['', 'There isn\'t any.']] },
        { id: 'margin', t: 'The edge of the page', x: .5, y: .56, p: 'paper', needs: 'B', no: [['', 'A pile of reports. I should read the one that is on top.']], gives: 'empty', talk: [['', 'I have read forty of his reports. He has written something into the margin of every one of them. It is where he puts what he really thinks.'], ['', 'Either he didn\'t think anything last night, or he didn\'t want to see it written down.']], with: { akihito: [['akihito', 'Grief, perhaps. I didn\'t write anything for a year. I didn\'t speak for three days. You noticed.', 'neutral']] } },
        { id: 'coat', t: 'Kei\'s coat', x: .18, y: .7, p: 'coat', talk: [['', 'It hangs over the chair. Syuri has mended the lining. She has done it beautifully.'], ['', 'There is a small piece, at the hem, that she has left open. The needle is still in it.']] }],
        people: { kei: { x: .82, face: 'hollow', hi: [['', 'He is cleaning instruments. They are clean. He is cleaning them in the order in which he has just cleaned them.']], topics: [
          { q: 'You were the first one there', talk: [['kei', 'The radio went. I ran. It takes ninety seconds from the linen room. I know that because I have counted it.', 'neutral'], ['', 'I wonder when he counted it.']] },
          { q: 'You wiped the table', needs: 'wiped', talk: [['kei', 'I am a physician. I had blood up to the elbow. I clean things. It is the only thing that I am still good at.', 'hollow'], ['', 'It is a good answer. It is true, too. It doesn\'t explain the inside of the drawer.']] },
          { q: 'What was she going to read to you?', needs: 'slate', talk: [['kei', 'I don\'t know. She wanted to surprise me.', 'hollow'], ['', 'He picks up the next instrument. It is the first one again.']] }] } } },
      canteen: { things: [{ id: 'list', t: 'A list next to the hatch', x: .28, y: .5, p: 'paper', gives: 'C', talk: [['', 'Hinata writes down who has eaten. He began with it after Takahashi. He says that somebody should notice if one of us doesn\'t come.'], ['', 'Everybody was here at a quarter past six. Everybody but one.']], with: { hinata: [['hinata', 'I kept his soup warm. I put a plate on top of it. He said thank you, and didn\'t eat it.', 'weary']] } }],
        people: { sayaka: { x: .76, face: 'sad', hi: [['sayaka', 'I keep looking for her window. There isn\'t even a street.', 'sad']], topics: [
          { q: 'Where were you last night?', gives: 'linen', talk: [['sayaka', 'With Kei.', 'quiet'], ['me', 'Where?'], ['sayaka', 'In the linen room.', 'quiet'], ['me', 'What were you doing there?'], ['', 'She goes as red as her apron.'], ['sayaka', 'Inventory.', 'smile'], ['', 'They had been kissing. They have been doing it since January, as it turns out. Everybody in the building knew, except for Kei, who thought that nobody did.', null, '!kei_heart !sayaka_heart'], ['', 'They had been kissing. Since February. I had been somebody\'s, for a while, in the winter. We had ended it kindly, on a tram, and nobody had been to blame. I am surprised by how glad I am for them.', null, 'kei_heart'], ['', 'They had been kissing. Since February. I had been somebody\'s, for a while, in the winter. We had ended it kindly, over some dough, and nobody had been to blame. I am surprised by how glad I am for them.', null, 'sayaka_heart !kei_heart']] },
          { q: 'Was he with you the whole time?', needs: 'linen', talk: [['sayaka', 'From seven! Every minute! So it wasn\'t him, and it wasn\'t me. That\'s what one calls it, isn\'t it?', 'smile'], ['', 'From seven. She says it as if it were a present.']] },
          { q: 'Your hand is bleeding', talk: [['sayaka', 'The lamp broke, when I ran in. It\'s only glass. Kei is going to give me something for it, three evenings. He\'s very strict.', 'smile'], ['', 'For the first time in days she looks like somebody who is being looked after.']], choose: [
            { t: 'Tell her that you are glad for her', x: 'I am.', flag: 'p2_glad', tie: { sayaka: [15, 0] }, talk: [['sayaka', 'Me too. Is that terrible? It is, isn\'t it. Today of all days.', 'sad'], ['me', 'No.']] },
            { t: 'Help her with the bread', x: 'There are eleven of us to feed.', flag: 'p2_bread', tie: { sayaka: [10, 0] }, talk: [['', 'She shows me how to hit it. I think about somebody in particular. It rises very well.']] }] }] } } },
      cells: { things: [], first: [['', 'They have put Ida into a cell. Ada has gone in with her. It has one bunk. They are used to that.']],
        people: { ida: { x: .32, hi: [['ida', 'You only need one of us. They always say that.', 'neutral']], topics: [
          { q: 'You repaired the machine', gives: 'A', talk: [['ida', 'On the fifteenth. I wrote it down. We\'ve got the same one at the dye works. If you don\'t put the pins in tight, it takes your hand off.', 'neutral'], ['ida', 'I put them in tight.', 'shock']] },
          { q: 'Do you have enough blankets?', talk: [['ida', 'We have one.', 'neutral']], choose: [
            { t: 'Bring them a second one', x: 'And a second cup, and a second spoon.', flag: 'p2_second', tie: { twins: [15, 0] }, talk: [['ada', 'Two!', 'smile'], ['', 'They look at the two spoons for a long time. They hang on to them very tightly.']] },
            { t: 'Promise them a fair trial', x: 'I mean it.', flag: 'p2_fair', tie: { twins: [5, 0] }, talk: [['ida', 'We had one of those.', 'neutral']] }] }] },
          ada: { x: .68, face: 'worried', topics: [
            { q: 'Did you see anybody go in there?', talk: [['ada', 'At supper? We were eating. We got one plate, and then another one, so that was nice. Somebody came late.', 'worried']] },
            { q: 'Did you know Takahashi well?', talk: [['ada', 'We asked him to take a letter to the registry. Every morning, for a year. That we\'re two. He said that he only carries what he\'s given, and that it had to be stamped.', 'worried'], ['me', 'Did he tell anybody about it?'], ['ida', 'He said sorry.', 'neutral'], ['', 'She says it in a perfectly friendly voice. I write it down, and I don\'t know why.']] }] } } },
    },
    bell: [['', 'There are eleven of us left. We have taken out four rows of chairs, so that it doesn\'t look so empty.'], ['hinata', 'I ought to speak against her. I don\'t want to. I will do it badly.', 'weary']],
  },
  open: [
    ['judge', TAPES.open],
    ['', 'The chair in the last row is empty. I am the only one who looks at it.'],
    ['hinata', 'Syuri. Seamstress. She made me a button once, out of wood, because mine had been a different brown.', 'weary'],
    ['akihito', 'She told this court her own words, in January, when nobody had asked for them. I would like us to be that careful today.', 'grave'],
    ['idadock', 'I repaired it. I did it well.', 'neutral'],
    ['ada', 'She did! Ask me! I\'m her, on paper!', 'worried'],
  ],
  witnesses: [
  { id: 'sayaka', plate: 'Witness one', goal: 'What is an evening together worth?',
    finale: { kind: 'word', q: 'She believes that she is giving him something. What is it called?', a: 'ALIBI', after: [['me', 'You are giving him an alibi, Sayaka. But it only begins at seven.']] },
    enter: [['sayaka', 'Sayaka. I bake. I lived across the street from her for six years.', 'sad'], ['', 'She has a bandage around her hand. It is a very good bandage. There is a small bow on it that isn\'t medical.']],
    lines: [
      { id: 'linen', t: 'We were {folding sheets}.', face: 'smile', press: [['me', 'For two hours?'], ['sayaka', 'They\'re large sheets.', 'smile'], ['', 'Somebody coughs. It is Akihito. It is nearly a laugh, and he looks horrified by it.']] },
      { id: 'all', t: 'He was with me {all evening}.', face: 'smile', press: [['sayaka', 'I\'d swear it on a cake.', 'smile']] },
      { id: 'calm', t: 'And he {wasn\'t nervous} at all.', face: 'smile', press: [['sayaka', 'He only asked what time it was. Twice. He always does. He\'s got patients.', 'smile'], ['', 'He has got patients on the other side of a gate. I let it stand there for a moment.']] },
    ],
    wait: [{ talk: [['', 'I say nothing. She smiles at somebody behind me. He doesn\'t smile back. He is looking at the clock.']] }, { talk: [['', 'I say nothing. She turns the little bow on her bandage round and round.']] }],
    objections: [
      { id: 'linen', line: 'linen', with: ['linen'], show: 'C', talk: [['me', 'You told me that it was inventory.'], ['sayaka', 'It was that, too.', 'smile'], ['me', 'Sayaka.'], ['sayaka', 'We were kissing! All right? People still do that! Somebody has to!', 'grin'], ['', 'For about three seconds it is a very nice room to be in.']], becomes: { id: 'linen', t: 'We were {together}.', face: 'quiet', press: [['sayaka', 'He\'s different, when nobody is ill.', 'quiet']] } },
      { id: 'all', line: 'all', with: ['C'], show: 'C', rebut: { talk: [['hinata', 'From seven to nine. And it happened at five past. That is all evening enough for me.', 'neutral']], answers: [['It fell at five past nine. But it was undone before that, when everybody was at supper.', true], ['Two hours isn\'t an evening.'], ['They may have fallen asleep.']] },
        talk: [['me', 'Everybody sat down at a quarter past six. Kei came at ten to seven. You were with him from seven on.'], ['me', 'The pins had been out for a long time by then.'], ['sayaka', 'But... I don\'t know where he was at supper.', 'sad'], ['', 'She has said it before she has heard it.']], becomes: { id: 'all', t: 'He was with me {from seven}.', face: 'sad', press: [['sayaka', 'I thought that it was enough. I thought that I was helping.', 'sad']] } },
    ],
    soft: [{ line: 'calm', with: ['empty', 'B', 'radio', 'wiped'], talk: [['sayaka', 'He\'s just tired. You would be, too.', 'sad'], ['', 'I would. I can\'t stop anything with that.']] }],
    needs: ['linen', 'all'], breaks: ['sayaka', 'sad'],
    broken: [
      ['sayaka', 'He was late for supper because he\'s always late for supper. He counts pills. That\'s what he does. Isn\'t it?', 'sad'],
      ['', 'She asks me that. Then she turns round, and asks him. Kei is looking at the floor.'],
      ['sayaka', 'Kei? You only have to say it.', 'quiet'],
      ['kei', 'I was counting pills.', 'hollow'],
      ['sayaka', 'There you are.', 'smile'], ['', 'It is a smaller smile than the one that she practices with a spoon.'],
    ],
    leave: [['sayaka', 'I told everybody that it couldn\'t have been him. I was so proud of it.', 'quiet']],
  },
  { id: 'kei', plate: 'Witness two', goal: 'Was it an accident?',
    finale: { kind: 'who', q: 'The machine was undone before supper. Who was still missing at that table?', of: 'ada fumi kei akihito', a: 'kei', no: 'No. Hinata had already filled that plate.', after: [['me', 'There were twelve plates, and eleven people. Yours was the one with the lid on.']] },
    enter: [['kei', 'Kei. You know what I do. I am not doing it very well at the moment.', 'hollow'], ['', 'He has shaved. He has cut himself, and put on a plaster, perfectly.']],
    lines: [
      { id: 'accident', t: 'It was {an accident}. Old machines do that.', face: 'neutral', press: [['kei', 'I have seen eleven of them. Hands, mostly.', 'neutral']] },
      { id: 'fast', t: 'I came {as fast as I could}.', face: 'neutral', press: [['kei', 'The radio went at five past nine. I was there by seven minutes past.', 'neutral'], ['', 'I believe that. I think that he has never run so fast in his life. I think that he was hoping to be wrong.']] },
      { id: 'thought', t: 'That is {everything that I know}.', face: 'stern', press: [['kei', 'It is in the report.', 'stern']] },
    ],
    wait: [{ talk: [['', 'I say nothing. He counts something. His lips move. He gets to twelve, and begins again.']] }, { talk: [['', 'I say nothing. In the dock Ida holds up both of her red hands, and looks at them.']] }],
    objections: [
      { id: 'accident', line: 'accident', with: ['pins', 'under'], show: 'A', talk: [['me', 'The pins were in the drawer, among the buttons. Sorted by size. Machines don\'t do that.'], ['kei', 'No.', 'hollow'], ['kei', 'No. They don\'t.', 'hollow']], becomes: { id: 'accident', t: 'Somebody {loosened it}.', face: 'hollow', press: [['kei', 'Perhaps they only wanted it to break. Perhaps they wanted her to stop sewing for one evening. People don\'t always mean it.', 'hollow'], ['', 'It is the longest thing that he has said all day.']] } },
      { id: 'thought', line: 'thought', with: ['empty', 'B', 'wiped'], show: 'B', rebut: { talk: [['hinata', 'The man had just lost a patient, examiner. He may forget to write something into a margin.', 'weary']], answers: [['He has lost patients for eleven years. He has always written something.', true], ['He may have lost his pencil.'], ['It is a very narrow margin.']] },
        talk: [['me', 'There is nothing in the margin.'], ['kei', 'No.', 'neutral'], ['me', 'You have told me to look there. It is where you put what you think.'], ['kei', 'Then you can see what I think.', 'hollow'], ['', 'Nothing, as white as a sheet. I don\'t know what to do with it. It isn\'t evidence. One can\'t show somebody an empty place.']], becomes: { id: 'thought', t: 'That is {all that I can say}.', face: 'hollow', press: [['kei', 'Ask me tomorrow.', 'hollow']] } },
    ],
    soft: [{ line: 'fast', with: ['radio', 'linen', 'C', 'B'], talk: [['', 'It is true. He did run.']] }],
    needs: ['accident', 'thought'], breaks: ['kei', 'hollow'],
    broken: [
      ['kei', 'I was late because I was counting pills.', 'hollow'],
      ['me', 'How many were there?'],
      ['', 'He always knows that. He knows it in his sleep, if he had any.'],
      ['kei', 'I don\'t remember.', 'hollow'],
      ['', 'It is not a confession. It isn\'t anything. There are eleven people in this room, and every one of them has been alone for a quarter of an hour.'],
      ['kei', 'She read me the word "button" yesterday. She was so pleased.', 'worried'],
    ],
    leave: [['kei', 'It wasn\'t the girl. She did it properly. I would like that written down.', 'hollow'], ['', 'He says it to Ida. She nods, very politely.']],
  }],
  debate: { rule: 'smudge', people: 'hinata ada ida kei sayaka akihito', q: 'When was it done?',
    open: [['ada', 'You\'re all looking at her hands! She\'s always had those hands!', 'worried'], ['', 'Everybody talks, and nobody is quite sure what they have seen. It all runs together.']],
    lines: [
      { id: 'thumb', who: 'hinata', t: 'Her {thumb is on it}. It is the only one that there is.', face: 'neutral', press: [['hinata', 'I said that I would do it badly. That is the only thing that I have.', 'weary']] },
      { id: 'tight', who: 'ida', t: 'I left it {tight}.', face: 'neutral', press: [['ida', 'Two turns, and then a half. You could have danced on it.', 'neutral']] },
      { id: 'supper', who: 'akihito', t: 'It was done {during supper}. Nobody was in that room.', face: 'book', press: [['akihito', 'She went down at twenty past six, with Fumi. She came back at seven. It had been waiting for her since then.', 'grave']] },
      { id: 'who', who: 'ada', t: 'Somebody wanted it to {be us}.', face: 'worried', press: [['ada', 'They wiped off everybody\'s but hers! That isn\'t tidy. That\'s mean!', 'shock']] },
      { id: 'nothing', who: 'kei', t: 'There {is nothing} to find.', face: 'hollow', press: [['kei', 'I have looked. I have looked at it all night.', 'hollow']] },
      { id: 'love', who: 'sayaka', t: 'Can\'t it just {be over}?', face: 'sad', press: [['sayaka', 'I want to go home, and open the shop, and wave at a window.', 'sad']] },
    ],
    object: [{ id: 'old', line: 'thumb', with: ['under', 'A'], show: 'A', rebut: { talk: [['hinata', 'She has signed for the repair herself. She was there.', 'neutral']], answers: [['On the fifteenth. And the thumb is under the oil, not on top of it.', true], ['She has very large thumbs.'], ['Anybody can sign.']] },
      talk: [['me', 'It is two days old. First her thumb, then the oil, then the scratches. Whoever took out the pins came last, and wiped off everything that was wet.'], ['hinata', 'Good.', 'smile'], ['', 'It is the first time that he has been pleased to lose.']] }],
    agree: [{ id: 'early', line: 'supper', with: ['C', 'pins'], show: 'C', rebut: { talk: [['hinata', 'Twelve plates. Everybody was at supper. It says so.', 'neutral']], answers: [['It says so at a quarter past six. And then it says "late".', true], ['Somebody may have eaten two.'], ['It was only soup.']] },
      talk: [['me', 'So nobody\'s evening is worth anything. It doesn\'t matter who was with whom at nine o\'clock.'], ['', 'In the second row Sayaka has stopped moving.']] }],
    end: [['ida', 'Then it wasn\'t me.', 'shock'], ['', 'She sounds surprised. I think that she had begun to believe it.'], ['akihito', 'And we don\'t know who it was. We only know that it was one of us, and that they were late for something.', 'grave']] },
  closing: {
    none: [['hinata', 'Then it is the thumb. I am sorry. I have nothing else.', 'weary']], some: [['hinata', 'It is a start. It isn\'t an end.', 'weary']],
    all: [['akihito', 'Somebody is sitting here, and has heard all of that, and has said nothing. I would like them to know that it isn\'t too late.', 'grave'], ['', 'Nobody moves.']],
    always: [['judge', TAPES.end], ['sayaka', 'Could I talk to you tomorrow? After breakfast? It\'s probably nothing. I only want to ask him something first.', 'quiet'], ['', 'I say yes. I say that there is plenty of time. I have said that to somebody before, in January.']],
  },
  recon: { cards: [
    { at: '15 March', scene: 'atelier', who: 'ida', face: 'neutral', t: 'The hinge is oiled. Two pins, tight.' },
    { at: '18:15', scene: 'hatch', who: 'hinata', face: 'weary', t: 'Twelve plates, and eleven people.', gap: 1 },
    { at: '18:30', scene: 'atelier', t: 'Somebody takes out two pins, and wipes the table.', gap: 1 },
    { at: '18:50', scene: 'hatch', who: 'kei', face: 'neutral', t: 'Somebody is late for his soup.', gap: 1 },
    { at: '19:00', scene: 'ward', who: 'sayaka', face: 'smile', t: 'Two people don\'t fold any sheets.' },
    { at: '21:05', scene: 'atelier', who: 'syuri', face: 'calm', t: 'She leans in close, as she always does.', gap: 1 },
    { at: '21:06', scene: 'ward', who: 'kei', face: 'worried', t: 'A radio falls over, and calls.' }],
    wrong: [{ scene: 'atelier', who: 'ida', face: 'shock', t: 'Ida takes the pins out again, at night.' }, { scene: 'atelier', who: 'sayaka', face: 'knife', t: 'Somebody stands behind her, at nine.' }, { scene: 'library', who: 'fumi', face: 'calm', t: 'She borrows the box with the brushes.' }],
    end: [['', 'There is nobody in the third picture. I could draw somebody in. I don\'t want to. I am quite sure that I don\'t want to.']] },
  evening: {
    guilty: [{ scene: 'cells', talk: [['', 'It is a red thumb. I stamp what I have.'], ['ida', 'It\'s all right. We\'re used to it.', 'neutral'], ['ada', 'It is NOT all right.', 'shock'], ['', 'Ada goes back in with her. We leave the door open. It isn\'t much of a prison. I think that this makes it worse.']] }],
    notguilty: [{ scene: 'hall', talk: [['', 'Not guilty. Ida looks at the stamp, and then at me.'], ['ida', 'Is that for both of us?', 'neutral'], ['me', 'It is for you. Ada was never accused.'], ['ada', 'So there are two of us in there?', 'smile'], ['', 'I show them the file. I have written down two names. They read it twice each.']] }],
    pending: [{ scene: 'cells', talk: [['', 'I can\'t close it. I don\'t know who it was. Ida stays where she is, and we don\'t lock it.'], ['ida', 'How long is pending?', 'neutral'], ['', 'I know people for whom it has been nine years. I don\'t tell her that.']] }],
  },
  report: 'She wanted to read something to somebody. It was going to be a surprise. I do not know who did it. The file is closed.', leans: true,
  after: [['', 'I go and look at the slate once more. S. Mother. Not the.'], ['', 'I know four people whose name begins with an S.']],
});
/* after the trial: the soup. Mikado's scene, as it was written */
Object.values(CASES[CASES.length - 1].evening).forEach(e => e.push({ scene: 'hatch', talk: [
  ['', 'It is late when I come past the canteen. Somebody has left a lamp on.'], ['', 'Akihito is sitting there alone, in front of a bowl of soup. He is crying into it. He does it without any sound at all, like somebody who has had practice.'], ['', 'I am going to go away again. I already have my hand on the door.'], ['akihito', 'Stay.', 'grave'], ['', 'It is only the one word.']],
  choose: [
    { t: 'Share the soup', x: 'There is a second spoon.', flag: 'p2_soup', tie: { akihito: [10, 10] }, talk: [['', 'I sit down on the same side of the table. We eat out of the same bowl. It is much too salty now.'], ['akihito', 'It is better than usual.', 'warm'], ['', 'I don\'t know which of us begins to laugh. We stop very soon. He leaves his arm where it is, against mine.']] },
    { t: 'Pat his shoulder', x: 'I don\'t know what else one does.', flag: 'p2_shoulder', tie: { akihito: [10, 0] }, talk: [['', 'He holds quite still, the way one does for a bird. I stay until the bowl is empty.'], ['akihito', 'Thank you. I shall be rude to you again in the morning.', 'neutral']] },
    { t: 'Leave without a word', x: 'I can\'t. Not today.', flag: 'p2_left', tie: { akihito: [-10, 0] }, talk: [['', 'I shut the door very quietly. He will have heard it all the same. We have all become very good at hearing doors.']] }] }));
