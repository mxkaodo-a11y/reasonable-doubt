/* PART TWO: the evenings between two cases, inside the building. Who is there depends on who is still alive.
   Every meeting is one evening. { t, from, scene, talk, choose: [{ t, x, flag, tie: { who: [friendship, romance] }, talk }] }
   Whoever gets 40 points of romance, and more than anybody else, is the one. Only what the player chooses adds to that. */
const NIGHTS = {
  akihito: { where: 'The library, late', scene: 'library', meets: [
    { t: 'A list of things to say', talk: [
      ['', 'He has written down what he wants to say at the funeral. There isn\'t going to be one. He has crossed out everything but one line.'], ['akihito', '"She always knew where things were." That is all that is left. The rest was about me.', 'grave'], ['me', 'It is a good line.'], ['akihito', 'It is an ordinary line. I find that I like those.', 'neutral']],
      choose: [
        { t: 'Read the crossed-out ones', x: 'He hasn\'t hidden them very well.', flag: 'n_aki_read', tie: { akihito: [10, 10] }, talk: [['', '"I am frightened." "I am glad that Toma is here." "I am glad that the examiner is here." That one has been crossed out twice.'], ['akihito', 'You weren\'t supposed to be able to read that.', 'shy']] },
        { t: 'Add a line of your own', x: 'Under his.', flag: 'n_aki_line', tie: { akihito: [15, 0] }, talk: [['', '"She wiped a chair for somebody." He reads it, and nods, and folds the paper once.'], ['akihito', 'Now it is a speech.', 'warm']] },
        { t: 'Tell him to go to bed', x: 'It is past two.', flag: 'n_aki_bed', tie: { akihito: [5, 0] }, talk: [['akihito', 'You first.', 'neutral'], ['', 'Neither of us goes.']] }] },
    { t: 'Without a word', from: 10, when: '!night11', talk: [
      ['', 'He still doesn\'t speak. He moves his lamp a little, so that there is room on the table for another book.'], ['', 'We read. After an hour he pushes a piece of paper over to me. It says: "I should have said stop."'], ['', 'It is the first thing that he has said all day.']],
      choose: [
        { t: 'Write back: "You held on."', x: 'And push it over.', flag: 'n_aki_held', tie: { akihito: [15, 5] }, talk: [['', 'He reads it for much longer than three words take. Then he folds it up, and puts it into his law book, at page two hundred and twelve.']] },
        { t: 'Put your hand on the table', x: 'Palm up. He can do what he wants with it.', flag: 'n_aki_palm', tie: { akihito: [10, 15] }, talk: [['', 'For a while nothing happens. He turns a page. Then there is a hand in mine. It is ink-stained, and very cold, and it doesn\'t let go until the lamp does.']] },
        { t: 'Read on', x: 'That is what he has asked for.', flag: 'n_aki_readon', tie: { akihito: [10, 0] }, talk: [['', 'I don\'t understand a word of it. It is about drains. It is the best evening that I have had in here.']] }] },
    { t: 'What he would do differently', from: 11, scene: 'roof', talk: [
      ['', 'It is the one place where one can breathe. He has brought two blankets. He only holds one out to me after I have sat down.'], ['akihito', 'I have been alone since they took Toma. I had got used to it. I was nearly good at it.', 'neutral'], ['akihito', 'And now there is somebody in every room that I look into. I find that I look into all of them, until I have found you.', 'shy'], ['', 'He says it to a chimney.'], ['akihito', 'I am telling you that for the record.', 'neutral']],
      choose: [
        { t: 'Take the other half of the blanket', x: 'And stay under it.', flag: 'n_aki_heart', tie: { akihito: [10, 25] }, talk: [['me', 'I have been leaving my door open. In case somebody looks in.'], ['akihito', 'I thought that it was broken.', 'shock'], ['', 'He isn\'t good at it. He kisses me as if he were asking a question to which he has already prepared himself for the answer. I give him a different one.'], ['akihito', 'Oh.', 'shy']] },
        { t: '"So do I. You are my best friend."', x: 'It is true.', flag: 'n_aki_friend', tie: { akihito: [25, 0] }, talk: [['akihito', 'Am I? I haven\'t had one of those since school. It ended badly. It was about a pencil.', 'warm'], ['', 'He puts the blanket around my shoulders as well. It is a large blanket. We look at the chimney together.']] },
        { t: '"It is cold up here."', x: 'I can\'t, just now.', flag: 'n_aki_cold', tie: { akihito: [0, 0] }, talk: [['akihito', 'Yes. It is.', 'neutral'], ['', 'He gives me the thick one.']] }] },
    { t: 'Four books', from: 12, talk: [
      ['akihito', 'If we don\'t get out. I would like to have said that it wasn\'t wasted.', 'grave'], ['me', 'What?'], ['akihito', 'This. Eight days of it. I know that one can\'t say that. Six people.', 'grave', 'night13'], ['akihito', 'This. I know that one can\'t say that. With everything that has happened.', 'grave', '!night13'], ['akihito', 'I would give it back, all of it, if I could have them back. And I would mind. That is what I can\'t forgive.', 'grave']],
      choose: [
        { t: '"I would mind, too."', x: 'I would.', flag: 'n_aki_mind', tie: { akihito: [10, 15] }, talk: [['', 'He leans his forehead against mine. He smells of lamp oil, and of soup.'], ['akihito', 'Then there are two of us. They can take us to court together.', 'warm']] },
        { t: '"Say that to them, and not to me."', x: 'They are downstairs.', flag: 'n_aki_down', tie: { akihito: [15, 0] }, talk: [['', 'We go down together, with the lamp. He says it to every one of them. He uses their names. On the way back up he walks a little straighter.']] }] },
  ], again: 'We read. He turns the pages louder when something annoys him.' },
  hinata: { where: 'The canteen, washing up', scene: 'hatch', meets: [
    { t: 'Nobody laughs', talk: [
      ['hinata', 'They look at me, and wait for it. For the joke. I can hear it coming, and it doesn\'t come.', 'weary'], ['', 'He is washing a plate that is clean. He has been doing it since I came in.'], ['hinata', 'People like me because I am cheerful. I don\'t know what else I am. I have never looked.', 'weary']],
      choose: [
        { t: 'Dry the plate', x: 'Somebody has to end it.', flag: 'n_hin_dry', tie: { hinata: [15, 0] }, talk: [['', 'I take it out of his hands, and dry it, and put it away. He looks at the place where it was.'], ['hinata', 'That is all? One can just put it away?', 'shy']] },
        { t: '"I like you now."', x: 'Without the joke.', flag: 'n_hin_now', tie: { hinata: [10, 15] }, talk: [['hinata', 'Like this?', 'weary'], ['me', 'Like this.'], ['', 'He turns as red as a stamp. It is the first thing that he has done in front of me that he hadn\'t planned.'], ['hinata', 'You have terrible taste.', 'shy']] },
        { t: '"You lied to all of us."', x: 'He did. For six years.', flag: 'n_hin_lied', tie: { hinata: [0, 0] }, talk: [['hinata', 'Yes.', 'weary'], ['', 'He doesn\'t add anything. I had been waiting for the "but". It doesn\'t come. I think that this is new, too.']] }] },
    { t: 'The bridge', from: 10, scene: 'roof', talk: [
      ['hinata', 'You can see it from here. That one, with the lamps. There are more lamps on it than it needs. I asked for that.', 'weary'], ['hinata', 'She hummed, so that we would know where she was. And then there was a lot of noise. And I kept listening for it. I still do. In every room.', 'weary'], ['', 'I hadn\'t ever asked myself what he does when it is quiet. He waits.']],
      choose: [
        { t: 'Hum', x: 'I know how it goes, more or less.', flag: 'n_hin_hum', tie: { hinata: [10, 20] }, talk: [['', 'I am not musical. I get as far as the sixth note.'], ['hinata', 'I know where you are.', 'shy'], ['', 'He has closed his eyes. He takes my sleeve, between two fingers, as if it were something that one could break.']] },
        { t: 'Sit with him until it is light', x: 'He doesn\'t have to listen alone.', flag: 'n_hin_sit', tie: { hinata: [20, 0] }, talk: [['', 'We sit there. At some point he falls asleep, sitting up, with his mouth open. He snores. I am going to keep that to myself for the rest of my life.']] }] },
    { t: 'What he owes', from: 11, scene: 'stairs', talk: [
      ['hinata', 'Toma said good morning to me today. He always does. I brought him coffee, nine years ago, and a pen. He said thank you for the coffee.', 'weary'], ['hinata', 'If we get out I am going to say all of it. In front of everybody. I wanted to tell somebody, so that I can\'t take it back.', 'neutral'], ['hinata', 'And I wanted it to be you. I don\'t know whether you have noticed. It is usually you.', 'shy']],
      choose: [
        { t: 'Kiss him', x: 'Before he can make a joke.', flag: 'n_hin_heart', tie: { hinata: [10, 25] }, talk: [['', 'There isn\'t one. There is only somebody who holds quite still, as if a bird had landed on him.'], ['hinata', 'I don\'t deserve that.', 'shy'], ['me', 'No. That isn\'t what it is for.'], ['', 'He laughs. It is a small, crooked, ugly laugh. I have never heard it before. It is his.']] },
        { t: '"I will hold you to it."', x: 'As a friend.', flag: 'n_hin_hold', tie: { hinata: [25, 0] }, talk: [['hinata', 'Please. In writing, if you can.', 'weary'], ['', 'I write it down. He signs it. He uses his whole name. I hadn\'t known that he had one.']] },
        { t: '"You should tell Toma that, and not me."', x: 'He is two floors up.', flag: 'n_hin_toma', tie: { hinata: [5, 0], toma: [10, 0] }, talk: [['', 'He goes. I can hear them through the door. It is quiet for a long time. And then somebody says: "It was very good coffee."']] }] },
    { t: 'A quiet room', from: 12, talk: [
      ['', 'He has put out two cups. He washes them once.'], ['hinata', 'Listen.', 'neutral'], ['', 'I listen. There isn\'t anything.'], ['hinata', 'I know! And I am just sitting here!', 'smile'], ['', 'It is a real one. It doesn\'t go all the way up. It is much better like that.']],
      choose: [
        { t: 'Put your head on his shoulder', x: 'It is right there.', flag: 'n_hin_shoulder', tie: { hinata: [10, 15] }, talk: [['', 'He stops breathing, and then he remembers how it goes. We drink the tea when it is cold.']] },
        { t: 'Be quiet with him', x: 'It is rather nice.', flag: 'n_hin_quiet', tie: { hinata: [15, 0] }, talk: [['', 'A whole hour. He only says one thing in all that time.'], ['hinata', 'So that is what Akihito does all day.', 'neutral']] }] },
  ], again: 'He washes, and I dry. It goes faster, these days.' },
  toma: { where: 'The hall, on the bench', scene: 'hall', meets: [
    { t: 'How one is locked in', talk: [
      ['toma', 'You need something to count. Not days, days are bad. I counted good things. I got to four thousand.', 'calm'], ['me', 'In a cell?'], ['toma', 'A spider. A crust that was still soft. Somebody who coughed like Aki.', 'smile'], ['', 'He shows me where one sits so that there isn\'t a draft. He has found that out within an hour. He had nine years of practice.']],
      choose: [
        { t: 'Count with him', x: 'Begin with today.', flag: 'n_tom_count', tie: { toma: [15, 0] }, talk: [['me', 'Your ribbon.'], ['toma', 'Your shoes!', 'smile'], ['me', 'The soup was warm.'], ['toma', 'That\'s three. That\'s a very good day, for in here.', 'smile']] },
        { t: '"This. You. That is one."', x: 'It is.', flag: 'n_tom_you', tie: { toma: [10, 15] }, talk: [['toma', 'Me?', 'shock'], ['', 'He looks behind him. Then he goes pink, from the scar outward.'], ['toma', 'Four thousand and one.', 'smile']] }] },
    { t: 'Two bows', from: 10, scene: 'ward', talk: [
      ['', 'He has the ribbon in his hand, and no mirror. Somebody washed it for him. It took three tries until the water was clear.'], ['toma', 'I keep thinking that I shouted too loud. Or too late. If I knew which, I could be sorry for the right one.', 'over'], ['me', 'You can be sorry without a reason. People do that.'], ['toma', 'I know. I\'m the best at it.', 'over']],
      choose: [
        { t: 'Tie it for him', x: 'Slowly, this time.', flag: 'n_tom_ribbon', tie: { toma: [10, 15] }, talk: [['', 'His hair is very soft. He holds quite still. I can see his pulse in his neck. I make the second bow smaller than the first one, because that is how it goes.'], ['toma', 'You can take longer, if you want. I\'m not in a hurry. I don\'t think I\'ve ever said that before!', 'smile']] },
        { t: 'Forbid him to say sorry for an hour', x: 'By order of the examiner.', flag: 'n_tom_nosorry', tie: { toma: [20, 0] }, talk: [['toma', 'I can do that. Easily. Sor... Oh no.', 'shock'], ['', 'He manages eleven minutes. We both cheer.']] }] },
    { t: 'The fourth book', from: 11, scene: 'library', talk: [
      ['toma', 'Three are allowed. I always take one more. I used to think, if they come for it, then at least somebody comes.', 'calm'], ['', 'He says such things in the same voice in which he asks for the salt.'], ['toma', 'I was nineteen when I went in. I haven\'t done any of it. Any of the things. I don\'t even know if I\'m good at, you know. Somebody.', 'over'], ['toma', 'I\'m only saying that because it\'s you, and because it\'s dark. I\'m twenty-eight! It\'s ridiculous!', 'smile']],
      choose: [
        { t: 'Ask whether you may kiss him', x: 'Ask first. Nobody has ever asked him for anything.', flag: 'n_tom_heart', tie: { toma: [10, 25] }, talk: [['toma', 'Yes. Yes! Wait. Now? Yes.', 'shock'], ['', 'He bumps into my nose, and apologizes, and then he forgets to. He is very good at somebody.'], ['toma', 'I\'m not sorry at all.', 'smile']] },
        { t: '"You are good at people."', x: 'He is. All of them.', flag: 'n_tom_people', tie: { toma: [25, 0] }, talk: [['toma', 'Am I?', 'smile'], ['', 'I tell him about all the things that I have seen him do in here. It takes a long time. He holds on to his fourth book, and listens like a child.']] },
        { t: 'Lend him a fifth book', x: 'Four are not enough.', flag: 'n_tom_fifth', tie: { toma: [15, 0] }, talk: [['toma', 'FIVE?', 'shock'], ['', 'He looks around for Fumi. She is looking very hard in the other direction.', null, '!night13'], ['', 'He looks around for somebody who would forbid it. There isn\'t anybody. He puts one back.', null, 'night13']] }] },
    { t: 'The first thing outside', from: 12, scene: 'roof', talk: [
      ['toma', 'That\'s the harbor. That\'s the tram. That\'s where I lived. It\'s got a different roof.', 'calm'], ['toma', 'I\'m not afraid of being in here. I know how that goes. I\'m afraid of out there. Everybody else knows what to do with a whole day.', 'over']],
      choose: [
        { t: '"We can do it in pieces."', x: 'You begin with a morning.', flag: 'n_tom_pieces', tie: { toma: [10, 15] }, talk: [['toma', 'We?', 'smile'], ['', 'He has hold of my hand. He had it already, I think, since the harbor. He swings it a little.'], ['toma', 'I\'d like one with breakfast in it.', 'smile']] },
        { t: '"Nobody knows that, Toma."', x: 'It is a secret.', flag: 'n_tom_secret', tie: { toma: [15, 0] }, talk: [['toma', 'Nobody? They\'re all just pretending?', 'shock'], ['', 'He is quiet for a while. Then he begins to laugh, and can\'t stop, and I have to hold on to him so that he doesn\'t fall off the roof.']] }] },
  ], again: 'We count. We are at four thousand and sixty.' },
  fumi: { where: 'The library, last row', scene: 'library', meets: [
    { t: 'A hundred and eight visits', talk: [
      ['fumi', '(Your predecessor came in the evenings. He read travel books. He never took one out. He said that he would only have to bring it back.)', 'calm'], ['', 'I move my chair closer, so that I can hear her. She moves her lamp.'], ['fumi', '(You are the second examiner who has sat down.)', 'smile']],
      choose: [
        { t: 'Ask what you should read', x: 'She has been waiting for somebody to ask.', flag: 'n_fum_ask', tie: { fumi: [15, 5] }, talk: [['', 'She has it in her pocket. It is small, and green, and about the sea. I think that she has been carrying it around since January.'], ['fumi', '(There is no hurry. I mean that. It is the nicest thing about books.)', 'smile']] },
        { t: 'Whisper, too', x: 'It seems polite.', flag: 'n_fum_whisper', tie: { fumi: [10, 10] }, talk: [['me', '(Like this?)'], ['fumi', '(Lower. There. Now nobody can hear us but us.)', 'smile'], ['', 'I don\'t remember what we talked about. I remember that our heads were very close together.']] }] },
    { t: 'Lessons', from: 10, when: '!night11', talk: [
      ['', 'She is teaching Syuri to read. They sit at the far table, with a slate. They both look up when I come in, as if I had caught them at something.'], ['syuri', 'F. That one\'s a comb with a tooth missing.', 'warm'], ['fumi', '(It is the best alphabet that I have ever heard. I am writing it down.)', 'smile'], ['syuri', 'And then there\'s E, and V. What\'s that, E, V, E?', 'calm'], ['fumi', '(It depends on what comes before it.)', 'calm'], ['', 'I don\'t think anything of it. I am going to remember that.']],
      choose: [
        { t: 'Hold the slate', x: 'And learn the comb.', flag: 'n_fum_slate', tie: { fumi: [10, 0], syuri: [10, 0] }, talk: [['', 'B is two loaves of bread. T is a clothesline. I have been able to read for thirty years, and nobody ever told me.']] },
        { t: 'Leave them to it', x: 'They look happy.', flag: 'n_fum_leave', tie: { fumi: [5, 5] }, talk: [['', 'At the door I turn round once more. Fumi has looked up. She waves, with two fingers, where nobody else can see it.']] }] },
    { t: 'Something for the twins', from: 11, talk: [
      ['', 'She has taken out every law book that there is. They are standing around her like a small house.'], ['fumi', '(I am looking for one sentence. It must be in here somewhere. Somebody must have thought of it, in four hundred years.)', 'calm'], ['me', 'What does it say?'], ['fumi', '(That one is there if one says so.)', 'calm'], ['fumi', '(Don\'t tell them. I want it to be a surprise. I have never given anybody a surprise.)', 'smile']],
      choose: [
        { t: 'Look with her', x: 'I take A to C.', flag: 'n_fum_look', tie: { fumi: [15, 10] }, talk: [['', 'We don\'t find it that night. Toward morning she puts her head on the table, and then, by mistake, or not, a little on my arm.']] },
        { t: '"You should tell them that you are looking."', x: 'They might like to know.', flag: 'n_fum_tell', tie: { fumi: [5, 0] }, talk: [['fumi', '(And if I don\'t find it? They have been promised things before.)', 'shock'], ['', 'She is right. It is a good reason. I have thought about it every day since.']] }] },
  ], again: 'We whisper. It doesn\'t matter what about.' },
  syuri: { where: 'The sewing room', scene: 'atelier', meets: [
    { t: 'The curtain', talk: [
      ['', 'She has the Judge\'s curtain over her knees. It is enough for twelve coats, if nobody is fat.', null, 'night10'], ['', 'She has the Judge\'s curtain over her knees. It is enough for thirteen coats, if nobody is fat.', null, '!night10'], ['syuri', 'Hold that. Not there. That\'s pins.', 'neutral'], ['', 'It is heavy, and warm, and smells of dust. It has kept a good deal hidden. Now it is going to keep us warm.'], ['syuri', 'I\'ve seen your S on a lot of doors, in here. I go round and say hello to them.', 'warm']],
      choose: [
        { t: 'Ask her to read you something', x: 'A label. Anything.', flag: 'n_syu_read', tie: { syuri: [15, 5] }, talk: [['syuri', 'S, T, A. Starch! It says starch. I know that one. Kei read it to me.', 'warm'], ['', 'She holds up a slip of paper from the lining of a coat. I can only see that there is a good deal more on it than that. I think that she must have left out the rest.'], ['syuri', 'It\'s a long word, starch.', 'calm']] },
        { t: 'Let her measure you', x: 'I need a coat, too.', flag: 'n_syu_measure', tie: { syuri: [10, 15] }, talk: [['', 'She does it with her hands. She says that the tape is broken. It is lying right next to her.'], ['syuri', 'Hold still. You\'re breathing.', 'warm']] }] },
    { t: 'A slip of paper', from: 10, talk: [
      ['syuri', 'There was something in Kei\'s coat. In the lining. I do a lot of linings, people put the strangest things in there.', 'calm'], ['syuri', 'He said that it says "starch". But there\'s an S, and then a dot. Starch hasn\'t got a dot.', 'quiet'], ['syuri', 'I\'m not going to ask him again. He looks so tired. I\'ll learn it by myself, and then I\'ll surprise somebody.', 'warm']],
      choose: [
        { t: 'Offer to read it to her', x: 'It would be quick.', flag: 'n_syu_offer', tie: { syuri: [5, 0] }, talk: [['syuri', 'No!', 'shock'], ['syuri', 'No. I want to do that one myself. You\'ve no idea how nice it is, to be nearly there.', 'warm'], ['', 'I have offered. I can say that. I have said it to myself a number of times.']] },
        { t: '"You will do it."', x: 'She will. Tomorrow, or the day after.', flag: 'n_syu_will', tie: { syuri: [15, 5] }, talk: [['syuri', 'I know. That\'s what\'s so exciting.', 'warm'], ['', 'She sews on. She leans in very close. Her good eye isn\'t very good.']] }] },
  ], again: 'She sews. I hold the end of something.' },
  takahashi: { where: 'The corridors, on his round', scene: 'stairs', meets: [
    { t: 'The night round', talk: [
      ['takahashi', 'I thought that somebody should go round. In case anybody needs something. So that they don\'t have to get up.', 'worried'], ['', 'He has a tray with him. There is water on it, and a candle, and a biscuit that has been cut into six.'], ['takahashi', 'I walk on the outside of the steps. They don\'t creak there. I should have done that the other way round, shouldn\'t I? If I\'d creaked, he\'d have stopped.', 'tired']],
      choose: [
        { t: 'Carry the tray for him', x: 'For once.', flag: 'n_tak_tray', tie: { takahashi: [15, 5] }, talk: [['', 'He doesn\'t know what to do with his hands. In the end he puts them into his pockets, and walks next to me, and looks at everything.'], ['takahashi', 'There are pictures on the walls! Did you know that there are pictures?', 'smile']] },
        { t: '"It wasn\'t you. Say it."', x: 'Out loud.', flag: 'n_tak_say', tie: { takahashi: [20, 0] }, talk: [['takahashi', 'It wasn\'t me.', 'worried'], ['me', 'Louder.'], ['takahashi', 'It wasn\'t me! It was that rotten piano!', 'smile'], ['', 'It echoes all the way down to the cells. We hold our hands over our mouths, and laugh, and it is the last time.']] }] },
  ], again: 'We go round. He tells me which doors are polite.' },
  kei: { where: 'The sickroom', scene: 'ward', meets: [
    { t: 'The night ward', talk: [
      ['', 'There are two beds, and nobody is in them. He goes round all the same. He has a lamp with him.'], ['kei', 'One gets into the habit.', 'neutral'], ['me', 'When did you last sleep?'], ['kei', 'One makes mistakes if one doesn\'t sleep. And if one does, one dreams about them.', 'hollow'], ['', 'He has said it very lightly. I wait for the rest of it. He straightens a blanket.']],
      choose: [
        { t: '"What kind of mistakes?"', x: 'I am an examiner.', flag: 'n_kei_what', tie: { kei: [5, 0] }, talk: [['kei', 'The kind that one writes very small.', 'hollow'], ['', 'He looks at his coat. I thought that he was cold.']] },
        { t: 'Take the lamp, and send him to bed', x: 'I can walk past two beds.', flag: 'n_kei_lamp', tie: { kei: [15, 0] }, talk: [['', 'He lies down with his shoes on. He is asleep before I have got to the door. He looks about twelve years old.'], ['', 'He sleeps for twenty minutes. He tells me later that it was the best night of the year.']] }] },
    { t: 'Flour', from: 11, when: '!night12', talk: [
      ['', 'He is filling a cup with water, for Sayaka. Her hand has to be bandaged again. He has done it three times today. It only needed it once.'], ['kei', 'She wants to open a second shop. With a window toward the infirmary, so that she can see whether I am eating.', 'flustered'], ['kei', 'I have never told her anything that I would have had to write into a margin. She thinks that I am a good man. I go in there, and for an hour I am one.', 'hollow']],
      choose: [
        { t: '"Tell her."', x: 'Whatever it is.', flag: 'n_kei_tell', tie: { kei: [10, 0] }, talk: [['kei', 'Yes. Tomorrow.', 'worried'], ['', 'He says it like somebody who has made up his mind. I go to bed, and I think: that was well done.']] },
        { t: '"Is there something in your margin?"', x: 'There wasn\'t, yesterday.', flag: 'n_kei_margin', tie: { kei: [0, 0] }, talk: [['kei', 'You read very well. You always have.', 'hollow'], ['', 'He looks at me for so long that I think he is going to go on. Then Sayaka laughs, next door. His face shuts, like a book.']] }] },
  ], again: 'I hold the lamp. We go round two beds.' },
  sayaka: { where: 'The canteen, at four', scene: 'hatch', meets: [
    { t: 'Bread, all the same', talk: [
      ['sayaka', 'There\'s flour for eight days. If I make the buns smaller, for ten.', 'smile'], ['', 'It is four in the morning. She is the only person in the building who has somewhere to be.'], ['sayaka', 'People can\'t be murdered during breakfast. I\'ve decided that. So there\'s going to be breakfast.', 'grin']],
      choose: [
        { t: 'Learn how to braid', x: 'Left over right.', flag: 'n_say_braid', tie: { sayaka: [15, 0] }, talk: [['', 'Mine looks like an accident. She puts it in the middle of the tray.'], ['sayaka', 'That one\'s the best. That one has been through something!', 'grin']] },
        { t: 'Tell her that she can stop smiling', x: 'If she wants to. It is only me.', flag: 'n_say_stop', tie: { sayaka: [20, 0] }, talk: [['', 'It takes a moment. It goes out from the edges. Underneath there is somebody who is very tired, and very young.'], ['sayaka', 'Oh, that\'s nice.', 'quiet'], ['', 'We bake the rest of it with quite ordinary faces.']] }] },
  ], again: 'She talks, and I listen. It smells of bread.' },
  twins: { who: ['ada', 'ida'], where: 'The cells, one bunk', scene: 'cells', meets: [
    { t: 'Counting people', when: '!night13', talk: [
      ['ada', 'Hinata shared out the blankets. He gave us one.', 'smile'], ['ida', 'He said sorry when he noticed.', 'neutral'], ['ada', 'People always say sorry when they notice.', 'worried'], ['', 'They take it in turns with the blanket. They have a system. Each of them counts to a thousand.']],
      choose: [
        { t: 'Give them yours', x: 'Then it is two.', flag: 'n_twi_blanket', tie: { twins: [20, 0] }, talk: [['', 'They each put one around their shoulders. They sit there like two queens.'], ['ida', 'You\'ll be cold.', 'smile'], ['me', 'I have got a coat. Somebody left one in my office.'], ['', 'I don\'t go and get it. I don\'t know why. I lie awake, and I am cold.']] },
        { t: 'Ask for two, tomorrow', x: 'I will see to it.', flag: 'n_twi_ask', tie: { twins: [5, 0] }, talk: [['ida', 'Yes. Tomorrow.', 'neutral'], ['', 'She knows that word. She doesn\'t hold it against me.']] }] },
    { t: 'Who helps whom', from: 10, when: '!night12', talk: [
      ['', 'They have been talking before I came in. They stop, both at the same time.'], ['ada', 'Is it true that she knew all of it by heart? The laws?', 'worried'], ['me', 'Fumi? Yes. I was surprised, too.'], ['ida', 'All the time. She knew it all the time.', 'neutral'], ['', 'They look at each other. It is the kind of look that other people need a whole evening for.']],
      choose: [
        { t: '"She would help you if you asked."', x: 'She would.', flag: 'n_twi_would', tie: { twins: [10, 0] }, talk: [['ada', 'We\'ve asked so many people.', 'smile'], ['ida', 'It\'s always the same. They say sorry.', 'neutral'], ['', 'I say that I am going to talk to her. I mean it. It is on my list for tomorrow.']] },
        { t: 'Ask what they would like', x: 'If they could choose.', flag: 'n_twi_like', tie: { twins: [15, 0] }, talk: [['ada', 'Two cups! Two beds! Two birthdays!', 'smile'], ['ida', 'One line more in a book.', 'neutral'], ['', 'She holds up her thumb and her finger, to show me how small that is. It is about the height of a letter.']] }] },
    { t: 'Two doors', from: 13, talk: [
      ['', 'They have taken a cell each. There is a wall in between. I can hear them knock on it, one after the other.'], ['ada', 'I\'ve never been alone in a room before. It\'s very large.', 'worried'], ['', 'Ida doesn\'t say anything. She is holding the card up to the lamp, and moves her lips.']],
      choose: [
        { t: 'Read it out to her', x: 'The whole card. Also the number.', flag: 'n_twi_card', tie: { twins: [10, 0] }, talk: [['me', '"Ida Lund. Library card 1809. Valid everywhere in Varn."'], ['ida', 'Again, please.', 'neutral'], ['', 'I read it until the lamp goes out. I don\'t forgive them. I hadn\'t known that one can do both.']] },
        { t: 'Ask them why they didn\'t wait', x: 'One minute more.', flag: 'n_twi_why', tie: { twins: [0, 0] }, talk: [['ada', 'We\'ve always waited.', 'shock'], ['', 'It is an answer. It isn\'t a reason. I think that she knows that.']] }] },
  ], again: 'They tell me about their day. They tell it twice.' },
  silas: { where: 'The cells, behind some wood', scene: 'cells', meets: [
    { t: 'An ear', from: 10, talk: [
      ['', 'I don\'t know why I have come down here. I sit down on the other side of the planks.'], ['silas', 'You drag your left foot. She told me that. The girl. I asked her how she could tell people apart, and she told me.', 'closed'], ['silas', 'We\'d have got on, her and me. That\'s what\'s so stupid about it. We\'d have talked about noises.', 'closed']],
      choose: [
        { t: '"Tell me about Edgar."', x: 'He hasn\'t had anybody to tell.', flag: 'n_sil_edgar', tie: { silas: [20, 0] }, talk: [['silas', 'He couldn\'t play at all. He hit it like a door. He said, "But I hit it with conviction."', 'smile'], ['', 'It is almost a nice evening. Then I get up, and I see the steps, and remember which ones they are.']] },
        { t: 'Say nothing', x: 'Let him hear it.', flag: 'n_sil_quiet', tie: { silas: [5, 0] }, talk: [['', 'We sit there, and it is quiet. Somewhere upstairs a pen is ruling a line.'], ['silas', 'That\'s her. She\'s got a good ruler, that one.', 'calm'], ['me', 'Who?'], ['silas', 'I don\'t talk about clients.', 'smile']] }] },
  ], again: 'He hums one note, and waits until I have got it.' },
  gate: { where: 'The gate, at ten past six', scene: 'gate', meets: [
    { t: 'The window', talk: [
      ['', 'I go and stand in front of her. She looks at me until I have told her my name. Then she tells me that I have gone home.'], ['me', 'Are you locked in as well?'], ['gate', 'I\'m the gate.', 'calm'], ['', 'She has a cup of water, and a piece of bread. Nobody has brought it to her. I ask around, later. Nobody had thought of it.']],
      choose: [
        { t: 'Bring her some soup', x: 'It is Akihito\'s. I warn her.', flag: 'n_gat_soup', tie: { gate: [20, 0] }, talk: [['', 'She looks at it, and then into her book, and then at it.'], ['gate', 'There\'s no line for that.', 'wild'], ['', 'I leave it on the counter. In the morning the bowl is outside my door. It has been washed. There is a ruler-straight crease in the napkin.']] },
        { t: '"How can you do that?"', x: 'I shout it.', flag: 'n_gat_shout', tie: { gate: [-5, 0] }, talk: [['gate', 'Name?', 'grin'], ['', 'I am still shouting when I notice that she is writing it down.']] }] },
    { t: 'Somebody used to say that', from: 10, talk: [
      ['', 'It is ten past six. She has sat up straight. She is listening to the gate.'], ['me', 'What is it?'], ['gate', 'Nothing. It\'s only the time. It\'s always so quiet, at this time.', 'empty'], ['', 'I could swear that I can hear steps outside. She puts her hand flat on the page that is open in front of her.']],
      choose: [
        { t: '"Good evening."', x: 'One can at least say that.', flag: 'n_gat_evening', tie: { gate: [20, 0] }, talk: [['', 'The pen falls out of her hand. It rolls all the way to the edge.'], ['gate', 'There used to be somebody who said that.', 'empty'], ['', 'She doesn\'t say who it was. I know who it was. I go upstairs quickly.']] },
        { t: 'Ask what is on that page', x: 'She is hiding it.', flag: 'n_gat_page', tie: { gate: [0, 0] }, talk: [['gate', 'Nobody.', 'grin'], ['', 'It is the answer that she always gives. This time it has come a little late.']] }] },
    { t: 'Before the gate', from: 11, talk: [
      ['gate', 'They used to have a bell here. In the old days. Somebody rang, and one went and had a look.', 'calm'], ['gate', 'Then there was the book. It\'s much better. You don\'t have to look at anybody.', 'grin'], ['me', 'Do you like it?'], ['', 'I don\'t think that she has understood the question. She turns it over, the way one looks for the price.']],
      choose: [
        { t: 'Sit down with her for a while', x: 'There is a second stool. It has dust on it.', flag: 'n_gat_stool', tie: { gate: [20, 0] }, talk: [['', 'We look out of the window together. There is nothing out there but the hall. At nine she pushes half a peppermint across the counter. I know where she has got those from.'], ['gate', 'He always had some.', 'empty']] },
        { t: '"You could look at me."', x: 'I am right here.', flag: 'n_gat_look', tie: { gate: [15, 0] }, talk: [['', 'She does. It lasts for about three seconds. I have seen people look into the sun like that.'], ['gate', 'You\'re very thin.', 'wild']] }] },
  ], again: 'I say good evening. She drops her pen. It is a kind of conversation.' },
};

const Nights = {
  people() { return Object.keys(NIGHTS).filter(k => Tie.alive(k)); },
  /* what has happened by now: night9, night10... */
  told() { for (let d = 9; d <= G.day; d++) G.flags['night' + d] = 1; },
  next(k) { const n = NIGHTS[k].meets.findIndex((m, i) => !G.flags[`seen_n_${k}_${i + 1}`] && when(m.when) && G.day >= (m.from || 9)); return n < 0 ? null : { ...NIGHTS[k].meets[n], seen: `seen_n_${k}_${n + 1}` }; },
  photo: k => `<span class="shots">${(NIGHTS[k].who || [k]).map(id => `<img src="${pic(`photo/${id}.png`)}" alt="">`).join('')}</span>`,
  async run() {
    Stage.clear(); Sound.play('rain'); this.told(); const all = Case().free || 2; if (!G.done.nights) { G.done.nights = 1; G.free = all; Save.put(); }
    while (G.free > 0) { const who = await this.board(all); if (!who) break; if (who === '*') { await Dark.run(); continue; } await this.evening(who); G.free--; Save.put(); }
    G.flags['week' + G.day] = 1; await Stage.black(true); G.day++; G.dawn = null; return 'morning';
  },
  async board(all) {
    const w = $('#world'); w.className = 'week nights'; Scenery.set('verdict'); const left = ['', 'One evening', 'Two evenings', 'Three evenings'][G.free], gone = Object.entries({ ...Tie.gone }).filter(([, d]) => G.day >= d).map(([k]) => k);
    w.innerHTML = `<div class="board"><header><h2>Nobody can go home</h2><p>${left} <span class="moons">${Array.from({ length: all }, (_, i) => `<i class="${i < G.free ? 'lit' : ''}"></i>`).join('')}</span></p>${Dark.can() ? '<button class="lampwalk">Take the lamp, and walk<small>costs no evening</small></button>' : ''}</header>
      <div class="pins">${this.people().map((k, i) => `<button class="pin${this.next(k) ? ' new' : ''}${Tie.heart(k) ? ' dear' : ''}" data-who="${k}" style="--r:${[-1.4, 1, -.8, 1.6, -1.2, .8][i % 6]}deg"><i class="clip"></i>${this.photo(k)}<b>${esc(Tie.name(k))}</b><em>${Tie.word(k)}</em>${Tie.bars(k)}</button>`).join('')}</div>
      <aside class="varn"><h3>They are gone</h3><ul class="lost">${gone.map(k => `<li><img src="${pic(`photo/${k}.png`)}" alt=""><span>${esc(called(k))}</span></li>`).join('')}</ul><p class="fine">Friends help in court, and go along on a search. From 40 points of romance on it is something more.</p><p class="traces">Traces: ${Dark.left()} of 5</p><button class="tomorrow">Try to sleep</button></aside></div>`;
    await Stage.black(false);
    const who = await new Promise(done => {
      $('.tomorrow', w).onclick = async () => { Sound.click(); if (await Talk.ask([['Stay up', 'There is somebody I could see.'], ['Try to sleep', `${left} unused.`]])) done(null); };
      const lamp = $('.lampwalk', w); if (lamp) lamp.onclick = () => { Sound.click(); done('*'); };
      $$('.pin', w).forEach(b => b.onclick = () => { Sound.click(); this.card(b.dataset.who, () => done(b.dataset.who)); });
    });
    await Stage.black(true); return who;
  },
  card(k, go) {
    const n = this.next(k), id = (NIGHTS[k].who || [k])[0], s = el('div', 'sheet', `<div class="rulebook person"><button class="shut">Close</button><div class="face"><i class="clip"></i>${this.photo(k)}</div><h2>${esc(Tie.name(k))}</h2><p>${NIGHTS[k].where}</p><p class="hand">${Tie.word(k)}</p>${Tie.bars(k)}<p class="fine">${PERK[k] ? `If they come along: ${PERK[k].x}` : CAST[id].role}</p><button class="yes">Spend the evening<small>${n ? n.t : 'Nothing in particular'}</small></button></div>`);
    $('#world').append(s); Sound.paper(); $('.yes', s).focus({ preventScroll: true }); s.onclick = e => { if (e.target === s || e.target.closest('.shut')) s.remove(); else if (e.target.closest('.yes')) { Sound.click(); go(); } };
  },
  async evening(k) {
    const d = NIGHTS[k], m = this.next(k), w = $('#world'); w.innerHTML = ''; w.className = 'evening'; Scenery.set(m?.scene || d.scene); Talk.onspeak = (who, face) => Evening.person(who, face); await Stage.black(false); Tie.show(k);
    if (!m) { for (const id of d.who || [k]) Evening.person(id, CAST[id].face); await Talk.run([['', d.again]]); }
    else { await Talk.run(m.talk); await Talk.decide(m.choose); G.flags[m.seen] = 1; await wait(600); }
    Tie.show(null); Talk.onspeak = null; await Stage.black(true);
  },
};

/* ---------- once every night: a lamp with a little oil, a dark room, and somebody who goes round and tries the doors ----------
   Three things lie in every room. One of them is a `trace`: all five together tell who the gatekeeper is */
const ROUNDS = {
  9: { scene: 'hall', n: 'The entrance hall', intro: [['', 'I can\'t sleep. I take the lamp. There is enough oil in it for a short walk.'], ['', 'I am not the only one who is up. At night somebody goes round in here, and tries all of the doors.']], things: [
    { id: 'biscuit', t: 'A napkin', x: .14, y: .62, p: 'tray', talk: [['', 'A biscuit, cut into six pieces. There is a note next to it. "For whoever is up. Please!"'], ['', 'I take one. Somebody else has been here already. There are only four left.']] },
    { id: 'tickets', t: 'Two tickets', x: .84, y: .76, p: 'paper', talk: [['', 'Two tram tickets, to the end of the line. They haven\'t been used. On the back somebody has written "K. and S.", and has drawn a loaf of bread.']] },
    { id: 'trace', trace: 1, t: 'Scratches in the wood', x: .66, y: .84, p: 'slate', talk: [['', 'They are very low, no higher than my knee. I have to kneel down to see them.'], ['', 'It is a picture. A gate, and a window next to it, and a very small person in the window. She has buttons.'], ['', 'Below that it says "ME". The M is the wrong way round.']] }] },
  10: { scene: 'stairs', n: 'The lower stairs', intro: [['', 'I didn\'t want to come here. My feet have done that by themselves.']], things: [
    { id: 'pencil', t: 'A pencil', x: .3, y: .8, p: 'key', talk: [['', 'It has rolled under the third step. It is very short. He had sharpened it at both ends, so that he would never have to keep anybody waiting.']] },
    { id: 'stain', t: 'A spot on the floor', x: .56, y: .86, p: 'cup', talk: [['', 'They have scrubbed the floor, and have missed one spot. I go and get some water.'], ['', 'It takes me a while. I do it with my sleeve. Nobody has told me to.']] },
    { id: 'trace', trace: 1, t: 'Lines on a door frame', x: .8, y: .5, p: 'paper', talk: [['', 'Small pencil lines, one above the other. Somebody has been measured here.'], ['', '"E., 5 years." "E., 6 years." "E., 7." "E., 8." "E., 9."'], ['', 'Then there is only wood. Somebody went on growing, I suppose. There was only nobody left to hold the pencil.']] }] },
  11: { scene: 'chamber', n: 'The Judge\'s room', intro: [['', 'There is light under the door when I come up the stairs. When I open it there isn\'t any.']], things: [
    { id: 'tea', t: 'A cup of tea', x: .6, y: .62, p: 'cup', talk: [['', 'It is standing next to the robe, and it is still hot. Somebody has brought him his tea. He has been dead for six years.'], ['', 'The cup is very clean. I know only one person who washes them like that.']] },
    { id: 'notes', t: 'A sheet of music', x: .15, y: .56, p: 'paper', talk: [['', '"For E., who hits it like a door. Learn this one, and I will never have to hear you play anything else. S."'], ['', 'It has been folded, and unfolded, until there were holes in it.']] },
    { id: 'trace', trace: 1, t: 'An old letter', x: .84, y: .7, p: 'paper', talk: [['', 'It was behind the machine. It is thirty years old, and has the seal of the Judge before this one.'], ['', '"The gatekeeper has died. He leaves one child. The child may stay at the window until somebody has been found."'], ['', 'I turn it over. There is nothing on the back. There is no second letter.']] }] },
  12: { scene: 'gate', n: 'The gate', intro: [['', 'Her window is dark. She is on her round. I have never seen this place without her.']], things: [
    { id: 'tin', t: 'Something outside', x: .46, y: .82, p: 'box', talk: [['', 'On the other side of the bars somebody has put down a flask, and a tin. I can just read what it says on the lid: "For all of you. C."'], ['', 'I push my arm through, up to the shoulder. It is two fingers too far.'], ['', 'I stay there for a long time. Somebody has been here. Somebody knows that we aren\'t at home.']] },
    { id: 'line', t: 'A red line', x: .2, y: .88, p: 'paper', talk: [['', 'There is a line on the floor, from one wall to the other, in red. It has been drawn with a ruler. It is exactly where the building ends.'], ['', 'On this side of it the stone has been worn smooth. On the other side it hasn\'t.']] },
    { id: 'trace', trace: 1, t: 'A tin under the bench', x: .1, y: .72, p: 'box', talk: [['', 'Peppermint papers. Somebody has smoothed every one of them, and has put them on top of each other. There are nine.'], ['', 'There is a date on each, in red. The eighth of January. The ninth. The tenth.'], ['', 'He had given her one every evening. And she has kept them.']] }] },
  13: { scene: 'atelier', n: 'The sewing room', intro: [['', 'Nobody has been in here since. It still smells of wool. I walk on tiptoe, because of the pins.']], things: [
    { id: 'coat', t: 'The tenth coat', x: .3, y: .74, p: 'coat', talk: [['', 'Syuri had finished nine of them. Now there are ten. The last one has the most terrible stitches that I have ever seen, and there are two bows on it where there should be buttons.'], ['', 'I know who that was. I am going to wear it as if it were silk.']] },
    { id: 'card', t: 'A library card', x: .6, y: .66, p: 'paper', talk: [['', 'It was lying between the scraps of cloth, as a bookmark for a pattern. It is in Fumi\'s writing. I have to hold it very close to the lamp.'], ['', '"The examiner. One book, about the sea. To be returned: there is no hurry."']] },
    { id: 'trace', trace: 1, t: 'A very small coat', x: .82, y: .78, p: 'coat', talk: [['', 'It was at the bottom of the box for things that nobody has ever come to fetch. It is gray, with brass buttons. It would fit somebody who is nine.'], ['', 'I know that coat. I see it every day. Only larger.'], ['', 'There is a name in the collar. I won\'t say it out loud. I think that somebody else ought to do that first.'], ['', 'I take it with me.']] }] },
};
const Dark = {
  now: null,
  left: () => [9, 10, 11, 12, 13].filter(d => G.flags['trace' + d]).length,
  can: () => !!ROUNDS[G.day] && !G.flags['round' + G.day],
  async run() {
    const r = ROUNDS[G.day], w = $('#world'), got = new Set(), all = r.things; G.flags['round' + G.day] = 1;
    w.innerHTML = ''; w.className = 'evening'; Scenery.set('none'); await Stage.black(false); await Talk.run(r.intro);
    if (Settings.first('dark')) await Trial.lesson({ t: 'In the dark', x: ['You only see what your lamp is pointing at. <b>Move it</b>, and tap what you find. There are three things in every room.', 'The oil runs out. And now and then somebody comes by: when you hear steps, <b>cover the lamp</b>, and keep it covered until they are gone.'], b: 'Ready' });
    for (;;) {
      const how = await this.room(r, all, got); if (got.size === all.length) { await Talk.run([['', 'That was all. I go back to bed while there is still some light.']]); break; }
      if (how === 'caught') { Talk.onspeak = (who, face) => Evening.person(who, face); await Talk.run([['gate', 'You\'ve gone home.', 'grin'], ['', 'She holds her own lamp up to my face, and waits until I have turned round.']]); Talk.onspeak = null; } else await Talk.run([['', 'The flame gets small, and blue, and is gone. I find my way back with my hands.']]);
      const n = all.length - got.size; if (!await Talk.ask([['Go to bed', 'It was enough.'], ['Once more', `${n === 1 ? 'One thing is' : COUNT[n][0].toUpperCase() + COUNT[n].slice(1) + ' things are'} still lying there.`]])) break; await Stage.black(true);
    }
    await Stage.black(true); Save.put();
  },
  /* one lamp. Comes back with 'out', 'caught' or 'all' */
  room(r, all, got) {
    return new Promise(async done => {
      const w = $('#world'), D = this.now = { got, covered: false, over: false }, near = by(.17, .135, .11), oil = by(60, 42, 30) * 1000 / FAST, warn = by(4200, 3000, 2200) / FAST, pass = 2600 / FAST; w.innerHTML = ''; w.className = 'inroom evening bylamp'; Walk.dark = all.filter(o => !got.has(o.id)); Walk.place = r.scene; Scenery.set('searched');
      w.innerHTML = `<div class="seeks">${Walk.dark.map(o => `<button class="seek" data-o="${o.id}" style="left:${o.x * 100}%;top:${o.y * 100}%" aria-label="${esc(o.t)}"><i></i></button>`).join('')}</div><div class="night2"></div><h2 class="roomname">${r.n}</h2><div class="oil"><small>Oil</small><i></i></div><p class="steps2" role="alert"></p><div class="walkbar"><button data-d="cover"><b>Cover the lamp</b><small>${matchMedia('(hover:hover)').matches ? 'or hold the space bar' : ''}</small></button><button data-d="bed"><b>Go back to bed</b></button></div>`;
      let x = .5, y = .5, used = 0, last = performance.now(), busy = false, next = by(11000, 8000, 6000) / FAST, comes = 0, raf = 0, step = 0; const night = $('.night2', w), cover = $('[data-d=cover]', w), ratio = () => w.offsetWidth / w.offsetHeight;
      const end = how => { if (D.over) return; D.over = true; cancelAnimationFrame(raf); removeEventListener('keydown', key); removeEventListener('keyup', up); Walk.dark = null; this.now = null; $$('.seeks, .night2, .oil, .steps2, .walkbar', w).forEach(n => n.remove()); w.className = 'evening'; done(how); };
      const aim = (a, b) => { x = Math.max(0, Math.min(1, a)); y = Math.max(0, Math.min(1, b)); }, hide = on => { if (D.covered === on) return; D.covered = on; w.classList.toggle('covered', on); cover.classList.toggle('ready', on); $('b', cover).textContent = on ? 'Uncover the lamp' : 'Cover the lamp'; Sound.click(); };
      const close = o => Math.hypot((o.x - x) * ratio(), o.y - .03 - y) < near * (Stage.tall ? .8 : 1.15);
      w.onpointermove = w.onpointerdown = e => { if (e.target.closest?.('.walkbar')) return; const s = w.getBoundingClientRect(); aim((e.clientX - s.left) / s.width, (e.clientY - s.top) / s.height); };
      const key = e => { if ($('#panel') || $('.sheet') || busy) return; const d = { ArrowLeft: [-.035, 0], ArrowRight: [.035, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[e.key]; if (d) { aim(x + d[0], y + d[1]); e.preventDefault(); } if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) hide(true); } if (e.key === 'Enter') { const o = Walk.dark?.find(close); if (o) { e.preventDefault(); take(o); } } }, up = e => { if (e.key === ' ') { e.preventDefault(); hide(false); } };
      addEventListener('keydown', key); addEventListener('keyup', up);
      const take = async o => { if (busy || D.over || D.covered || got.has(o.id)) return; busy = true; got.add(o.id); w.classList.add('close'); Sound.found(); await Talk.run(o.talk); if (o.trace) { G.flags['trace' + G.day] = 1; toast(`A trace. ${this.left()} of 5.`, 2600, 'found2'); } Save.put(); w.classList.remove('close'); Walk.dark = all.filter(t => !got.has(t.id)); $(`[data-o="${o.id}"]`, w)?.remove(); last = performance.now(); busy = false; if (!Walk.dark.length) end('all'); };
      $$('.seek', w).forEach(b => { const o = all.find(t => t.id === b.dataset.o); b.onclick = e => { e.stopPropagation(); if (close(o) || e.detail === 0) take(o); }; b.onfocus = () => { if (b.matches(':focus-visible')) aim(o.x, o.y - .03); }; });
      cover.onclick = e => { e.stopPropagation(); hide(!D.covered); }; $('[data-d=bed]', w).onclick = e => { e.stopPropagation(); Sound.click(); end('out'); };
      const tick = now => {
        if (D.over) return; const d = Math.min(120, now - last); last = now;
        if (!busy && !$('#panel')) {
          if (!D.covered) used += d; night.style.setProperty('--x', x * 100 + '%'); night.style.setProperty('--y', y * 100 + '%'); night.style.setProperty('--r', near * w.offsetHeight * (1 + (calm() ? 0 : Math.sin(now / 170) * .018)) + 'px'); w.style.setProperty('--oil', Math.max(0, 1 - used / oil) * 100 + '%');
          Walk.dark.forEach(o => $(`[data-o="${o.id}"]`, w)?.classList.toggle('lit', !D.covered && close(o)));
          if (!comes) { next -= d; if (next <= 0) { comes = now; D.danger = true; $('.steps2', w).textContent = 'Steps! Somebody is coming.'; w.classList.add('danger'); } }
          else { const k = now - comes; if (now - step > 420 / FAST) { step = now; Sound.step(); } if (k > warn && !D.covered) { Sound.slam(); return end('caught'); } if (k > warn + pass) { comes = 0; D.danger = false; next = by(15000, 11000, 8000) / FAST; $('.steps2', w).textContent = 'They are gone.'; w.classList.remove('danger'); setTimeout(() => { if (!comes && !D.over) $('.steps2', w).textContent = ''; }, 1400 / FAST); } }
          if (used >= oil) return end('out');
        } else if (comes) comes += d;
        raf = requestAnimationFrame(tick);
      }; D.take = take; D.hide = hide; await Stage.black(false); last = performance.now(); raf = requestAnimationFrame(tick);
    });
  },
};
