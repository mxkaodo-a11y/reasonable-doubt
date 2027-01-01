/* THE DAYS BETWEEN. Who can be met on a free evening, what is said there, and what everybody remembers.
   Lines are written as in js/story.js. Everybody in here is an adult; their ages are in docs/storyline.md.

   MEETS     one entry for each person:
     where, scene      what it says under the photograph, and the place behind the talk (a name from js/scenery.js, or a list
                       of [when, name], where the first that fits is used)
     free              only there if this is true (a `when`), `from`: only after that day
     or                another set of evenings instead of these: { when, where, scene, meets }
     meets             the evenings, in order: { t, talk, choose, after, fact, from, flag }
                       Every option of `choose` has a `flag` that is remembered for good, and a `bond`: what it does to the
                       two of them. A flag that ends in _heart turns a friendship into something more. There can be one of those:
                       asking somebody else ends it. So lines ask for syuri*, never for syuri_heart
     sorry             what is said instead, once, if they have a reason to be careful around the player
     morning, court    what a friend does for the player: { friend, heart }
     gallery           where they sit when they come to watch. Friends can be looked at once in every trial

   TREAT     what other things in the game do to people: flag -> { person: points }
   REPUTE    the same for the court and for the city
   In a `when`:  syuri+  a friend or better   syuri++  close   syuri*  something more   syuri-  careful around the player
                 city+ city- court+ court-    what they think of the player there       love  the player has somebody */
const TREAT = {
  agreed_1: { sayaka: 1 }, agreed_2: { orr: 1, saal: 1 }, agreed_3: { twins: 1, akihito: 1 }, agreed_4: { chiyo: 1, takahashi: 1 }, agreed_5: { kei: 1, akihito: 1 },
  cloth: { takahashi: 2 }, nocloth: { takahashi: -1 }, upstairs: { takahashi: 1 }, shouted: { takahashi: -2 }, warm: { takahashi: 1 }, shouted2: { takahashi: -2 },
  unread: { syuri: 2 }, limp: { syuri: 1 }, readout: { syuri: 1 }, washed: { kei: 1 }, margin: { kei: 1 }, hummed: { kei: 1 },
  notguilty1: { sayaka: 3, akihito: 1 }, guilty1: { sayaka: -4, akihito: -1, hinata: 1 }, pending1: { sayaka: -1 },
  nobow: { saal: 1 }, bellknown: { saal: 1, orr: 1 }, hands: { orr: 1 }, where: { hinata: -1 }, notguilty2: { orr: 3, saal: 2, akihito: 1 }, guilty2: { orr: -4, saal: -2, akihito: -1, hinata: 1 }, pending2: { orr: -1 },
  sisters: { twins: 1 }, scars: { twins: 1 }, real: { twins: 1 }, coatleft: { twins: 1 }, mended: { twins: 2, mizuki: 1 }, trust: { mizuki: 2 }, exposed: { mizuki: -3 }, notguilty3: { twins: 3, akihito: 1 }, guilty3: { twins: -4, akihito: -2, hinata: 1 }, pending3: { twins: 1 },
  named: { chiyo: 2 }, coffee: { hinata: 2 }, askedjudge: { akihito: 1 }, notguilty4: { takahashi: 3, akihito: 1, chiyo: 1 }, guilty4: { takahashi: -5, akihito: -2, chiyo: -2, hinata: 1 }, pending4: { takahashi: -1 },
  whygate: { hinata: -1, akihito: 1 }, robe: { hinata: 3 }, cotknown: { mizuki: 1 }, coatword: { akihito: 1 }, parcel: { takahashi: 2 }, coatsent: { syuri: 1 }, notguilty5: { akihito: 1, kei: 1, syuri: 1 }, guilty5: { akihito: -1, hinata: 2, kei: -1 },
  agreed_6: { akihito: 1, mizuki: 1 }, booksdue: { akihito: 1 }, firste: { mizuki: 1 }, sorry6: { akihito: 1 }, stood: { akihito: 2 }, commas: { twins: 2, mizuki: 1 }, boxgiven: { akihito: 2 }, boxback: { hinata: 2, akihito: -1 }, notguilty6: { akihito: 5, kei: 1, sayaka: 1 }, guilty6: { akihito: -7, hinata: 1, mizuki: -1 }, pending6: { akihito: -1 },
  handon: { hinata: 2 }, howlong: { hinata: 1 },
  /* set by the trial: a cruel question, and calling somebody honest a liar */
  hurt_syuri: { syuri: -2 }, hurt_kei: { kei: -1 }, hurt_takahashi: { takahashi: -2 }, hurt_saal: { saal: -2 }, hurt_orr: { orr: -2 }, hurt_ada: { twins: -1 }, hurt_ida: { twins: -2 }, hurt_chiyo: { chiyo: -2 },
};
const REPUTE = {
  court: {
    guilty1: 1, guilty2: 1, guilty3: 1, guilty4: 1, notguilty1: -1, notguilty2: -1, notguilty3: -1, notguilty4: -1, exposed: 1, coffee: 1, where: -1, order: -1, mended: -1, keptlate: -1, askedjudge: -2, burned: -1, guilty6: 2, notguilty6: -2, boxgiven: -1, boxback: 1, guilty5: 1, notguilty5: -1, whygate: -1, writtenin: -1, hinata_yes: 1, hinata_no: -1,
    say: [[3, 'A treasure. They have it in writing.'], [1, 'Reliable.'], [0, 'Promising.'], [-2, 'Being looked at.'], [-99, 'A worry. They have it in writing.']],
    morning: { good: 'Somebody has oiled the hinges of my door. They have also had a second key made. The clerk tells me that it is an honor.', bad: 'There is a new clerk outside my door. He writes down when I come in. He has asked me how to spell it.' },
  },
  city: {
    guilty1: -1, guilty2: -1, guilty3: -1, guilty4: -1, notguilty1: 1, notguilty2: 1, notguilty3: 1, notguilty4: 1, unread: 1, cloth: 1, named: 1, mended: 1, notguilty5: 1, guilty5: -1, notguilty6: 2, guilty6: -2, commas: 1, coatword: 1, coatsent: 1, shouted: -1, shouted2: -1, nocloth: -1,
    hurt_syuri: -1, hurt_kei: -1, hurt_takahashi: -1, hurt_saal: -1, hurt_orr: -1, hurt_ada: -1, hurt_ida: -1, hurt_chiyo: -1, takahashi_parcels: 1, kei_lamp: 1, chiyo_tea: 1,
    say: [[4, 'They keep a seat for you on the tram.'], [1, 'They nod, if nobody is looking.'], [0, 'They haven\'t made up their minds.'], [-3, 'They stop talking when you come in.'], [-99, 'They cross the road.']],
    morning: { good: 'The tram was full this morning. Somebody got up. I said that it wasn\'t necessary, and he said that he knew.', bad: 'The tram was full this morning, except for the two seats next to me.' },
    match: [['', 'Somebody in the gallery strikes a match, comes down the steps, and lights one of my candles again. Nobody tells them to sit down.']],
    jeer: [['', 'Somebody in the gallery laughs. It isn\'t the kind that you join in.']],
  },
};
/* what they call the player: the first that fits */
const CALLED = [
  { any: ['guilty1', 'guilty2', 'guilty3', 'guilty4', 'guilty5', 'guilty6'], n: 2, t: 'the quick stamp' },
  { any: ['shouted', 'shouted2', 'exposed', 'hurt_syuri', 'hurt_takahashi', 'hurt_ida', 'hurt_saal'], n: 2, t: 'the loud one' },
  { any: ['upstairs', 'warm', 'trust', 'coffee', 'watched', 'robe', 'stood'], n: 2, t: 'the one who waits' },
  { any: ['notguilty1', 'notguilty2', 'notguilty3', 'notguilty4', 'notguilty5', 'notguilty6'], n: 2, t: 'the one who reads' },
  { any: [], n: 0, t: 'the new one' },
];

const MEETS = {
  syuri: {
    where: 'Her window, Cooper Street', scene: 'atelier',
    meets: [
      { t: 'A button', fact: 'Sews with her eyes closed. There is a letter on her sill that she can\'t read.', talk: [
        ['', 'A button has come off my sleeve. I could sew it on myself. I go to Cooper Street.'],
        ['syuri', 'Sit. Not there. That one is pins.', 'neutral'],
        ['', 'She threads the needle with her eyes closed. The good one, too.'],
        ['syuri', 'It goes faster if I don\'t watch. The thread knows where it is going.', 'warm'],
        ['', 'There is a letter on the sill, under the scissors. It has been lying there so long that the wood around it has gone darker.'],
        ['syuri', 'That is from my sister. I haven\'t had time to read it.', 'calm']],
        choose: [
          { t: 'Offer to read it to her', x: 'She hasn\'t asked.', flag: 'syuri_letter', bond: 2, talk: [['me', 'I have time. Shall I?'], ['syuri', 'Would you? My hands are full.', 'warm'], ['', 'Her sister has had a girl, in October. They have called her Syuri. I am asked to read that part again. Then I am asked to read it again.']] },
          { t: 'Talk about the button', x: 'It is a safe subject.', flag: 'syuri_button', bond: 1, talk: [['me', 'That is a very good button.'], ['syuri', 'It\'s a terrible button. I\'ll give you a better one.', 'warm'], ['', 'It doesn\'t match the others. I find that I don\'t mind.']] },
          { t: 'Ask how long she hasn\'t had time', x: 'I am an examiner.', flag: 'syuri_caught', bond: -1, talk: [['syuri', 'Since October.', 'sad'], ['', 'She sews the button on. It takes her fewer stitches than it should.']] }] },
      { t: 'The book', fact: 'Takes a book to court for courage. It is about steam boilers.', talk: [
        ['syuri', 'I take it with me for courage. People are so polite to you if you have a book.', 'warm'],
        ['', 'She lets me hold it. It is heavy, and it smells of somebody else\'s cellar. It is called "Steam Boilers: Their Care and Inspection".'],
        ['syuri', 'I have always thought that it would be poems.', 'quiet']],
        choose: [
          { t: 'Tell her what it is', x: 'She would want to know.', flag: 'syuri_boilers', bond: 2, talk: [['me', 'It is about boilers.'], ['syuri', 'Boilers!', 'shock'], ['', 'She laughs until she has to hold on to the table. I hadn\'t heard anybody in Varn do that all the way to the end.'], ['syuri', 'All those people, being so polite to me. Because of a boiler!', 'warm']] },
          { t: 'Read it to her as if it were poems', x: 'Chapter four.', flag: 'syuri_poem', bond: 2, talk: [['me', '"Never leave the water low. Listen, before you open. What sings is safe. What has gone quiet has something to say."'], ['syuri', 'Oh.', 'quiet'], ['syuri', 'That is about people.', 'warm'], ['', 'I look at the page again. I am no longer certain that it isn\'t.']] },
          { t: 'Say that it is a very fine book', x: 'It is.', flag: 'syuri_fine', bond: 0, talk: [['syuri', 'You looked at it for a long time before you said that.', 'calm'], ['', 'She takes it back, and holds it a little differently.']] }] },
      { t: 'The letter S', fact: 'Has bought a slate. It isn\'t for the children next door.', talk: [
        ['', 'There is a slate on her table, and a piece of chalk that has never been used.'],
        ['syuri', 'I bought it for the children next door.', 'calm'],
        ['', 'There are no children next door.'],
        ['me', 'Which letter would they like to begin with?'],
        ['syuri', 'The one that my name begins with. They thought.', 'quiet'],
        ['', 'I draw it. She goes over it with a fingertip, and then again, as if it were a seam.'],
        ['syuri', 'It\'s a hook. No. It\'s a snake that has changed its mind.', 'warm']],
        choose: [
          { t: 'Show her the other four', x: 'Y, U, R, I.', flag: 'syuri_name', bond: 2, talk: [['', 'It takes until the lamps go on. When I leave, her name is on the slate, and on the window, and on the edge of the table.'], ['syuri', 'Now I can sign something, and know who it was.', 'warm']] },
          { t: 'Ask her to come out on Sunday', x: 'Without needles.', when: '!love', flag: 'syuri_heart', bond: 3, talk: [['me', 'There is a tram on Sunday. It goes to the end, and then it comes back.'], ['syuri', 'What does one do at the end?', 'calm'], ['me', 'I don\'t know. I have never had anybody to ask.'], ['syuri', 'I shall need something to wear. I know somebody who sews.', 'warm']] },
          { t: 'Leave her the chalk', x: 'It isn\'t my lesson.', flag: 'syuri_chalk', bond: 1, talk: [['', 'I put it into her hand, and close her fingers around it. She doesn\'t open them until I am out of the door.']] }] },
      { t: 'To the end of the line', scene: 'tram', fact: 'Has been to the end of the line. There is a wall there, and a bench.', talk: [
        ['syuri', 'S. There. And there! They are everywhere, once you know about them.', 'warm', 'syuri_name'],
        ['', 'She has the window seat. She reads me the shop signs, one letter at a time.', null, 'syuri_name'],
        ['', 'She has the window seat. I read her the shop signs. She tells me what the people are wearing, and what is wrong with it.', null, '!syuri_name'],
        ['', 'At the end of the line there is a wall, and a bench. It turns out that this is enough.'],
        ['syuri', 'I have never had a friend who wasn\'t also a customer.', 'warm', '!syuri*'], ['me', 'You still owe me a button.', null, '!syuri*'], ['syuri', 'I owe you nothing. That is what is so nice about it.', 'warm', '!syuri*'],
        ['syuri', 'Give me your hand. I want to measure it.', 'calm', 'syuri*'], ['', 'She does it with her own. It takes a good deal longer than a glove would need.', null, 'syuri*'], ['syuri', 'Cold. And you bite this one.', 'warm', 'syuri*'], ['', 'I don\'t get it back until Cooper Street. I don\'t ask for it.', null, 'syuri*']],
        choose: [
          { t: 'Go home', x: 'It is late.', flag: 'syuri_home', bond: 1, talk: [['syuri', 'I\'ll remember the way. I counted the bends.', 'quiet']] },
          { t: 'Go round once more', x: 'The conductor doesn\'t mind.', flag: 'syuri_round', bond: 2, talk: [['', 'The conductor punches the same two tickets again. He makes the holes in the shape of a small bird. I hadn\'t known that they could do that.']] }] },
    ],
    sorry: { talk: [['syuri', 'Is it about my statement? I haven\'t got another one.', 'sad'], ['', 'She doesn\'t ask me to sit down. She doesn\'t tell me which chair is pins.']], choose: [
      { t: 'Say that you are sorry', x: 'I was hard on her.', flag: 'syuri_sorry', bond: 3, talk: [['me', 'I asked you things that I had no business asking.'], ['syuri', 'Yes.', 'calm'], ['syuri', 'You\'re the first one who has come up the stairs to say it.', 'quiet'], ['', 'She moves the pins to another chair.']] },
      { t: 'Explain that it was necessary', x: 'It was.', flag: 'syuri_needed', bond: 0, talk: [['syuri', 'That is what the person with the form said, too.', 'sad']] }] },
    morning: { friend: [['', 'There is a button on my desk. It belongs to my own coat. I hadn\'t noticed that it was gone. Somebody else had.']], heart: [['', 'A thread has been tied around the handle of my drawer, in a very small bow. It doesn\'t hold anything. It is only there so that I find it.']] },
    gallery: { say: 'Syuri is in the third row, with her head on one side, listening.', does: 'she shakes her head', turn: 'She turns her work over in her lap, and shows me the other side of it.' },
  },

  kei: {
    where: 'City infirmary, night ward', scene: 'ward',
    meets: [
      { t: 'Eleven', fact: 'Always has eleven patients. There are twelve beds.', talk: [
        ['', 'Twelve beds. He is standing at the end of the last one, asleep.'],
        ['kei', 'I\'m not asleep.', 'neutral'],
        ['kei', 'Are you hurt? If you aren\'t hurt, hold this.', 'neutral'],
        ['', 'It is a lamp. I hold it. He goes from bed to bed, and counts under his breath, and stops at eleven.'],
        ['', 'The twelfth bed has clean sheets on it. There is a book on the pillow, open, face down.']],
        choose: [
          { t: 'Go on holding the lamp', x: 'He hasn\'t asked for anything else.', flag: 'kei_lamp', bond: 2, talk: [['', 'We go round three times. At the end of it he says thank you, to the lamp.'], ['kei', 'You have steady hands. Most people look at what I am doing.', 'neutral']] },
          { t: 'Ask about the twelfth bed', x: 'There is a book on it.', flag: 'kei_twelfth', bond: 1, talk: [['kei', 'He wanted to know how it ended.', 'hollow'], ['', 'So it has been left open at the page. I don\'t ask whether he has looked.']] },
          { t: 'Tell him to go to bed', x: 'Somebody should.', flag: 'kei_bed', bond: 0, talk: [['kei', 'Which one?', 'stern'], ['', 'It is a fair question.']] }] },
      { t: 'A door', fact: 'Walked into a door. The door had a form in its hand.', talk: [
        ['', 'The bandage on his cheek is coming off. By the look of it he has put it on in the dark.'],
        ['kei', 'I walked into a door.', 'neutral'], ['me', 'Which door?'], ['kei', 'It had a form in its hand.', 'stern']],
        choose: [
          { t: 'Change the bandage for him', x: 'He can\'t see that side.', flag: 'kei_bandage', bond: 2, talk: [['', 'He sits down on the edge of a bed, and holds still very badly. Doctors are terrible at it.'], ['kei', 'You don\'t have to be so careful.', 'flustered'], ['me', 'I know.']] },
          { t: 'Ask what was on the form', x: 'It is my profession.', flag: 'kei_form', bond: 1, talk: [['kei', 'A cause. They had filled it in already. They only needed a doctor.', 'hollow'], ['kei', 'I said that I would like to see him first. That was the door.', 'stern']] },
          { t: 'Leave it at the door', x: 'He would like me to.', flag: 'kei_letbe', bond: 1, talk: [['me', 'You should have that door looked at.'], ['kei', 'Yes. I have been thinking so for years.', 'neutral']] }] },
      { t: 'Nineteen small notebooks', fact: 'Writes down what people really died of. The notebooks are behind the linen.', talk: [
        ['kei', 'Behind the linen. Nobody ever looks there. Nobody in this building has ever changed a sheet of their own free will.', 'neutral'],
        ['', 'Nineteen small notebooks. One line for each. A name, a date, and what it really was.'],
        ['kei', 'I sign what they give me. Then I come up here, and write it down again.', 'hollow'],
        ['me', 'Does anybody know?'], ['kei', 'You do.', 'worried']],
        choose: [
          { t: 'Offer to keep one of them', x: 'In case of doors.', flag: 'kei_notebook', bond: 2, talk: [['', 'He gives me January. It is thinner than I had thought. Then I see how small he writes.'], ['kei', 'If anybody asks, you found it on a tram.', 'stern']] },
          { t: 'Ask him to supper', x: 'Somewhere without beds.', when: '!love', flag: 'kei_heart', bond: 3, talk: [['kei', 'I have eleven...', 'flustered'], ['me', 'Kei. Supper.'], ['kei', 'I don\'t know what one talks about. I only know what one dies of.', 'flustered'], ['me', 'Then we will start with that.']] },
          { t: 'Tell him that it isn\'t enough', x: 'It isn\'t.', flag: 'kei_notenough', bond: -1, talk: [['kei', 'No.', 'hollow'], ['', 'He puts them back, one at a time. He has known it for nineteen notebooks.']] }] },
      { t: 'Soup', scene: 'supper', fact: 'Has slept in front of somebody.', talk: [
        ['', 'A small place behind the tram depot. There are three things on the menu, and two of them are soup.'],
        ['kei', 'That man over there has a liver.', 'neutral'], ['me', 'Everybody has a liver.'], ['kei', 'Not like that.', 'neutral'],
        ['', 'He lasts until the soup comes. Then he puts his head down next to the plate, quite neatly, and is gone.']],
        choose: [
          { t: 'Let him sleep', x: 'I can eat two soups.', flag: 'kei_slept', bond: 2, talk: [['', 'I eat two soups. The waiter brings a blanket without being asked, so I suppose that it happens.']] },
          { t: 'Wake him, before it gets cold', x: 'He hasn\'t eaten, either.', flag: 'kei_woken', bond: 1, talk: [['kei', 'How many?', 'hollow'], ['me', 'None. It is only soup.'], ['kei', 'It\'s good soup.', 'worried']] }],
        after: [
          ['', 'On the way home he falls asleep again, on the tram, against my shoulder. We go round twice. I don\'t see why anybody should have to know.', null, 'kei*'], ['kei', 'You should have woken me.', 'flustered', 'kei*'], ['me', 'I was counting. I got to twelve.', null, 'kei*'],
          ['kei', 'I haven\'t slept in front of anybody since the war.', 'worried', '!kei*'], ['me', 'How was it?', null, '!kei*'], ['kei', 'Short.', 'neutral', '!kei*']] },
    ],
    sorry: { talk: [['kei', 'I have eleven people waiting. Are you one of them?', 'stern']], choose: [
      { t: 'Say that you are sorry', x: 'He was only telling the truth.', flag: 'kei_sorry', bond: 3, talk: [['me', 'No. I came to say that I am sorry.'], ['kei', 'There is no treatment for that.', 'neutral'], ['kei', 'It goes away by itself, if you hold a lamp.', 'worried']] },
      { t: 'Ask whether he is busy', x: 'He is.', flag: 'kei_busy', bond: 0, talk: [['kei', 'Yes.', 'stern']] }] },
    morning: { friend: [['', 'There is a note on my desk, in a very small hand. "Eat something. K."']], heart: [['', 'There is a note on my desk, in a very small hand. "Slept five hours. Thought that you would want it for the file. K."']] },
    gallery: { say: 'Kei is standing at the very back. If he sat down, he would fall asleep.', does: 'he shakes his head', turn: 'He takes a page of his report, and turns it round.' },
  },

  sayaka: {
    where: 'The bakery, Cooper Street', scene: 'bakery',
    or: { when: '!notguilty1', where: 'A cell, lower level', scene: 'cells', meets: [
      { t: 'Visiting hour', fact: 'Wakes up at four, wherever she is.', talk: [
        ['sayaka', 'A visitor! Sit down. There is only the floor, but it\'s a good floor.', 'smile'],
        ['', 'I haven\'t brought anything. I notice it when I see her looking at my hands, to find out what it is.']],
        choose: [
          { t: 'Promise her some flour', x: 'I can do that much.', flag: 'sayaka_flour', bond: 3, talk: [['sayaka', 'And a pinch of salt? And a window?', 'grin'], ['', 'I can do the flour.']] },
          { t: 'Tell her that you are sorry', x: 'I put her here.', flag: 'sayaka_sorry', bond: 2, talk: [['sayaka', 'What for?', 'smile'], ['', 'She really wants to know. I had hoped that one could say it without that part. I say it with that part.'], ['sayaka', 'Oh.', 'quiet'], ['sayaka', 'Well, you had a lot of papers.', 'sad']] },
          { t: 'Ask whether they treat her well', x: 'There is a form for that.', flag: 'sayaka_treated', bond: 0, talk: [['sayaka', 'They were surprised that I\'m so clean!', 'smile'], ['', 'I write down "yes".']] }] },
      { t: 'The radiator', fact: 'Bakes on a pipe. Twenty minutes for each side.', talk: [
        ['sayaka', 'Feel this. It goes up to ninety, behind the pipe. Twenty minutes a side!', 'grin'],
        ['', 'It is a roll. It is gray, and a little square, and there is a thumbprint on it.'],
        ['sayaka', 'The guards want one each now. So I have to get up at four again. It\'s wonderful.', 'quiet']],
        choose: [
          { t: 'Eat it there', x: 'While it is warm.', flag: 'sayaka_roll', bond: 2, talk: [['', 'It tastes of iron, and a little of raspberries. I don\'t know how she has done that.']] },
          { t: 'Take it home', x: 'For the desk.', flag: 'sayaka_rollhome', bond: 1, talk: [['', 'It is on my desk. It has gone quite hard. I can\'t eat it, and I can\'t stop looking at it.']] }] },
    ] },
    meets: [
      { t: 'Four in the morning', fact: 'Bakes at four. It really is jam.', talk: [
        ['sayaka', 'You came! Nobody ever comes at four. Here, hit this.', 'grin'],
        ['', 'It is dough. I hit it. I am told that I hit it like somebody who is filling in a form.'],
        ['sayaka', 'Harder! It won\'t tell anybody.', 'grin'],
        ['', 'There is something very red in a bowl, next to the knives. She sees me looking at it.']],
        choose: [
          { t: 'Taste it', x: 'One has to trust somebody.', flag: 'sayaka_jam', bond: 2, talk: [['', 'It is raspberry. It is the best thing that has happened to me since I came to Varn.'], ['sayaka', 'You didn\'t even ask what it was.', 'quiet']] },
          { t: 'Look at it through the magnifier', x: 'Eight checks.', flag: 'sayaka_lens', bond: 2, talk: [['me', 'Seeds. Sugar. No motive.'], ['sayaka', 'Case closed!', 'grin']] },
          { t: 'Ask what it is', x: 'Purely for the record.', flag: 'sayaka_asked', bond: 0, talk: [['sayaka', 'Jam! Why does everybody ask?', 'knife'], ['', 'She is holding the big knife. She has forgotten that she is holding the big knife.']] }] },
      { t: 'A smaller smile', fact: 'Practices a smaller smile in the back of a spoon.', talk: [
        ['sayaka', 'In my first week a lady screamed. I had only said good morning.', 'smile'],
        ['', 'She looks at herself in the back of a spoon: the burn, the smile, the red on her chin.'],
        ['sayaka', 'I\'ve been practicing a smaller one. Look.', 'sad'],
        ['', 'It is a perfectly ordinary smile. I can\'t bear it.']],
        choose: [
          { t: 'Ask her to put the old one back', x: 'Please.', flag: 'sayaka_smile', bond: 2, talk: [['sayaka', 'Really? This one?', 'grin'], ['', 'Outside the window a man crosses the road.'], ['me', 'That one.']] },
          { t: 'Ask about the burn', x: 'She has never hidden it.', flag: 'sayaka_burn', bond: 1, talk: [['sayaka', 'My first loaf! I went in after it.', 'smile'], ['me', 'Did you get it out?'], ['sayaka', 'It was delicious!', 'grin']] },
          { t: 'Say that the small one is safer', x: 'It is, in Varn.', flag: 'sayaka_small', bond: -1, talk: [['sayaka', 'Yes. I thought so, too.', 'sad'], ['', 'She wears it until I have gone.']] }] },
      { t: 'For no reason', fact: 'Bakes a cake for nobody, now and then.', talk: [
        ['', 'There is a cake in the window, with a star on top. There is no name on it.'],
        ['sayaka', 'It\'s for nobody. I just thought that it was a day for one.', 'smile'],
        ['sayaka', 'When they let me go I came home, and there was the whole evening, and I didn\'t know what to do with it. So I made a cake. This is the ninth.', 'quiet']],
        choose: [
          { t: 'Help her eat it', x: 'It would only go dry.', flag: 'sayaka_cake', bond: 2, talk: [['', 'We eat all of it, out of the tin, with the two big knives. It is the most dangerous supper of my life.']] },
          { t: 'Ask whether it could be for two', x: 'Not for nobody.', when: '!love', flag: 'sayaka_heart', bond: 3, talk: [['sayaka', 'Which two?', 'smile'], ['me', 'Well.'], ['', 'It takes her a moment. Then she goes as red as the jam.'], ['sayaka', 'That one\'s for nobody. I\'ll have to make a new one, for us!', 'grin']] },
          { t: 'Put a name on it', x: 'Hers.', flag: 'sayaka_star', bond: 2, talk: [['', 'I do it with the back of a knife. It is quite crooked. She looks at it for a long time.'], ['sayaka', 'I\'ve never sold myself anything.', 'quiet']] }] },
      { t: 'After closing', fact: 'Dances between the sacks. Counts in buns.', talk: [
        ['', 'She has put the chairs up, and a record on. Half of it is scratches.'],
        ['sayaka', 'You\'ve got flour on you.', 'smile'], ['me', 'Where?'],
        ['', 'She puts one hand flat on the front of my coat, and takes it away again.', null, 'sayaka*'], ['sayaka', 'There.', 'grin', 'sayaka*'], ['', 'We dance between the sacks. She leads. She counts out loud, and she counts in buns.', null, 'sayaka*'], ['', 'I haven\'t had the coat cleaned since.', null, 'sayaka*'],
        ['sayaka', 'There. And there. Now you work here.', 'grin', '!sayaka*'], ['', 'There is a new bun in the window. The sign next to it has my name on it. She has spelled it right.', null, '!sayaka*'], ['sayaka', 'It\'s a bit hard on the outside. People come back for it, though.', 'smile', '!sayaka*']],
        choose: [
          { t: 'Stay until four', x: 'Somebody has to hit the dough.', flag: 'sayaka_stayed', bond: 2, talk: [['', 'I hit it a good deal better than the first time.']] },
          { t: 'Do the washing up', x: 'There are a great many knives.', flag: 'sayaka_dishes', bond: 1, talk: [['sayaka', 'Careful. That one\'s the friendly one.', 'smile']] }] },
    ],
    morning: { friend: [['', 'There is a bun on my desk, with my name on it. It has been written in jam.']], heart: [['', 'There is a bun on my desk. It has the shape of a heart, or of a bun that has been dropped. I don\'t ask.']] },
    gallery: { free: 'notguilty1', say: 'Sayaka is in the front row, waving. The seats on both sides of her are empty.', does: 'she shakes her head so hard that a pin comes out of her hair', turn: 'She turns an invisible loaf upside down, and knocks on it.' },
  },

  takahashi: {
    where: 'The stairs, on his round', scene: 'stairs',
    or: { when: 'guilty4', where: 'A cell, lower level', scene: 'cells', meets: [
      { t: 'No post today', fact: 'Asks every morning whether there is any post.', talk: [
        ['takahashi', 'Oh! Is there any post?', 'smile'],
        ['', 'There isn\'t. He looks at my hands anyway, as people do.'],
        ['takahashi', 'It\'s all right. I\'m not used to being the end of it. I only know the middle.', 'worried']],
        choose: [
          { t: 'Bring him the letters to sort', x: 'They have been lying about since Friday.', flag: 'takahashi_sorting', bond: 4, talk: [['', 'It is against four regulations. He has them in order before I have finished counting the regulations.'], ['takahashi', 'Thank you.', 'smile'], ['', 'There it is again.']] },
          { t: 'Tell him that you are sorry', x: 'I stamped it.', flag: 'takahashi_regret', bond: 2, talk: [['takahashi', 'You were very busy.', 'tired'], ['', 'I had been ready for anything but that.']] },
          { t: 'Write to him', x: 'So that there is some.', flag: 'takahashi_wrote', bond: 3, talk: [['', 'I post it on the way home. It will be with him tomorrow. He will know who carried it, and which stairs they took.']] }] },
    ] },
    meets: [
      { t: 'The round', fact: 'Twenty-two. Says please to a door.', talk: [
        ['takahashi', 'You can walk with me, if you like. I have to go quite fast.', 'worried'],
        ['', 'A hundred and forty steps, and nine doors. He says good evening to each of them.'],
        ['takahashi', 'I\'m twenty-two, by the way. People always ask me whose little brother I am.', 'tired'],
        ['takahashi', 'The trick is the third door. It opens if you say please. The others just open.', 'smile']],
        choose: [
          { t: 'Carry half of the parcels', x: 'I have two hands.', flag: 'takahashi_parcels', bond: 2, talk: [['takahashi', 'Oh no, you can\'t, you\'re...', 'shock'], ['me', 'Going the same way.'], ['', 'He gives me the light ones. He thinks that I haven\'t noticed.']] },
          { t: 'Give him a message', x: 'For himself.', flag: 'takahashi_note', bond: 2, talk: [['', 'I write it on the back of a form. "To Takahashi. Thank you for the post."'], ['takahashi', 'Who\'s it for?', 'neutral'], ['me', 'You.'], ['', 'He reads it twice. Then he signs for it.']] },
          { t: 'Ask why he dots every i twice', x: 'I have wondered since the first day.', flag: 'takahashi_dots', bond: 1, talk: [['takahashi', 'Somebody once told me that I had forgotten one. I hadn\'t. But then how do you prove it?', 'worried']] }] },
      { t: 'Weather', fact: 'Kei thinks that the eye will come back. He writes it down in pencil.', talk: [
        ['', 'He is sitting on the stairs. I have never seen him sit.'],
        ['takahashi', 'It\'s only the patch. It itches when there\'s weather.', 'tired'],
        ['takahashi', 'Kei says that it will come back. The eye. He writes it down every month. He does it in pencil.', 'neutral']],
        choose: [
          { t: 'Sit down next to him', x: 'There is room on the step.', flag: 'takahashi_sat', bond: 2, talk: [['', 'We sit there for nine minutes. Somewhere above us a bell is ringing for him. He lets it ring.'], ['takahashi', 'I\'ve never not gone before.', 'smile']] },
          { t: 'Ask how it happened', x: 'If he wants to say.', flag: 'takahashi_eye', bond: 1, talk: [['takahashi', 'I ran around a corner with a letter. Somebody was running around it the other way, with another one.', 'smile'], ['takahashi', 'They said the same thing. The letters did.', 'tired']] },
          { t: 'Tell him that he is being rung for', x: 'He is.', flag: 'takahashi_rung', bond: -1, talk: [['takahashi', 'Yes! Sorry. Yes.', 'worried'], ['', 'He is gone before I have finished being right.']] }] },
      { t: 'The ribbon', fact: 'Ties his ribbon with one hand and no mirror.', talk: [
        ['takahashi', 'It\'s come undone, hasn\'t it? I can\'t see that side.', 'worried'],
        ['', 'It is a white ribbon. He ties it with one hand and without a mirror, and it looks like it.']],
        choose: [
          { t: 'Tie it for him', x: 'I have never tied one.', flag: 'takahashi_ribbon', bond: 2, talk: [['', 'It isn\'t a good bow. He holds perfectly still for it, as if he were being stamped.'], ['takahashi', 'Is it straight?', 'smile'], ['me', 'No.'], ['takahashi', 'Good. It never is.', 'smile']] },
          { t: 'Ask him to go somewhere', x: 'Without a parcel.', when: '!love', flag: 'takahashi_heart', bond: 3, talk: [['takahashi', 'Where to?', 'neutral'], ['me', 'Nowhere. With me. There would be nothing to deliver.'], ['takahashi', 'How would I know when I\'d arrived?', 'smile']] },
          { t: 'Tell him that it looks fine', x: 'It is kindly meant.', flag: 'takahashi_fine', bond: 0, talk: [['takahashi', 'Oh, good.', 'smile'], ['', 'It is hanging down his back. Somebody else will tell him. I walk a little faster.']] }] },
      { t: 'Nothing to deliver', scene: [['guilty2', 'pointdark'], ['', 'point']], fact: 'Has been to the harbor a hundred times. Has seen the sea once.', talk: [
        ['', 'The harbor wall. He has been here a hundred times, and he has never turned round.'],
        ['takahashi', 'Oh. There\'s a sea on this side.', 'shock'], ['takahashi', 'It goes all the way along!', 'smile'],
        ['', 'He puts both hands into his pockets. Then he takes one out again and looks at it, and then he looks at mine.', null, 'takahashi*'], ['takahashi', 'Does one sign for it?', 'worried', 'takahashi*'], ['me', 'No. One just holds it.', null, 'takahashi*'], ['', 'He is very good at it. He has carried things all his life, and he has never dropped one.', null, 'takahashi*'],
        ['takahashi', 'What do people do, when they\'ve arrived?', 'neutral', '!takahashi*'], ['me', 'They stay for a bit.', null, '!takahashi*'], ['', 'He stays for a bit. I can see him learning it.', null, '!takahashi*']],
        choose: [
          { t: 'Throw a stone', x: 'It is what one does.', flag: 'takahashi_stone', bond: 1, talk: [['', 'He looks for a long time until he has found the right one. Then he can\'t throw it. He has got used to it. He still has it.']] },
          { t: 'Say nothing for a while', x: 'It goes all the way along.', flag: 'takahashi_while', bond: 2, talk: [['takahashi', 'You\'re good at that.', 'smile']] }] },
    ],
    sorry: { talk: [['takahashi', 'Did I do something?', 'worried'], ['', 'He has stopped two steps above me. It is the distance that one keeps from a dog.']], choose: [
      { t: 'Say that you are sorry', x: 'For the noise.', flag: 'takahashi_sorry', bond: 3, talk: [['me', 'I was loud. You had done nothing at all.'], ['takahashi', 'Oh! No, it\'s... people are. It\'s all right.', 'worried'], ['', 'He comes down one step.']] },
      { t: 'Say that it is only your job', x: 'It is.', flag: 'takahashi_job', bond: 0, talk: [['takahashi', 'Yes. Mine, too.', 'tired']] }] },
    morning: { friend: [['', 'The first letter of the day is for me, in a hand that dots every i twice. "Good morning," it says. That is the whole letter.']], heart: [['', 'The first letter of the day is for me. "Good morning," it says. And under it: "There wasn\'t any other post. I just wanted to come up."']] },
    gallery: { free: '!guilty4', say: 'Takahashi is by the door, in case somebody needs something carried.', does: 'he shakes his head, and then he looks around to see if that was allowed', turn: 'He holds up a letter, and turns it so that I see the back.' },
  },

  mizuki: {
    where: 'The stacks, lower level', scene: 'stacks',
    meets: [
      { t: 'What color it is', fact: 'Knows people by their shoes.', talk: [
        ['mizuki', 'You are the one with the left shoe.', 'neutral'], ['me', 'I have two.'], ['mizuki', 'The left one is louder.', 'smile'],
        ['', 'She is sorting cards. She runs a thumb along the edge of each of them, and puts it where it belongs.'],
        ['mizuki', 'They have painted the front door. I asked what color it was. I was told that it was new.', 'neutral']],
        choose: [
          { t: 'Describe it to her', x: 'It takes a moment.', flag: 'mizuki_door', bond: 2, talk: [['me', 'Green. Like a bottle that somebody has kept, because it was too nice to throw away.'], ['', 'She stops sorting.'], ['mizuki', 'Thank you. Now I shall know where I am.', 'smile']] },
          { t: 'Offer to take her to it', x: 'It is only two floors.', flag: 'mizuki_led', bond: 1, talk: [['mizuki', 'That is kind. I know where it is. I wanted to hear what you would say.', 'smile']] },
          { t: 'Say that it is green', x: 'It is.', flag: 'mizuki_green', bond: 0, talk: [['mizuki', 'I see.', 'neutral'], ['', 'I am not sure whether that was a joke.']] }] },
      { t: 'The mirror', fact: 'Can see perfectly well. That is what the cloth is for.', talk: [
        ['', 'There is a small mirror down here, on a nail. It is turned to the wall.'],
        ['mizuki', 'You would like to ask about the cloth. People breathe in, and then they don\'t.', 'neutral']],
        choose: [
          { t: 'Don\'t ask', x: 'I breathe out again.', flag: 'mizuki_unasked', bond: 2, talk: [['mizuki', 'Thank you.', 'smile'], ['mizuki', 'I can see perfectly well, you know. It isn\'t that.', 'neutral']] },
          { t: 'Ask', x: 'She has brought it up herself.', flag: 'mizuki_cloth', bond: 1, talk: [['me', 'Can you see?'], ['mizuki', 'Perfectly well. That is what it is for.', 'uneasy'], ['mizuki', 'If one has seen what one puts away, one has to have known about it.', 'worried']] },
          { t: 'Turn the mirror round', x: 'It is only a mirror.', flag: 'mizuki_mirror', bond: -1, talk: [['mizuki', 'Please turn that back. It was quieter before.', 'worried']] }] },
      { t: 'Something true', from: 3, fact: 'Gives the machine something true to do, at the end of the day.', talk: [
        ['', 'She is typing. It limps a little. She has heard me on the stairs, and she hasn\'t stopped.'],
        ['mizuki', 'It is only a list. What I had for lunch. What the rain sounded like. I like to give it something true to do, at the end of the day.', 'smile'],
        ['', 'Every "e" leans to the right. I look at the list. I don\'t look at anything else.']],
        choose: [
          { t: 'Add a line to it', x: 'With two fingers.', flag: 'mizuki_line', bond: 2, talk: [['', 'It takes me a while. She reads it with a fingertip, from the back of the page, where the letters stand out.'], ['mizuki', '"Somebody came down."', 'smile'], ['', 'She leaves it in.']] },
          { t: 'Ask her to come upstairs', x: 'There is weather up there.', when: '!love', flag: 'mizuki_heart', bond: 3, talk: [['mizuki', 'One hears so much about it.', 'smile'], ['me', 'There is a roof.'], ['mizuki', 'I would need somebody with a loud left shoe.', 'smile']] },
          { t: 'Ask what else it types', x: 'I know what else it types.', flag: 'mizuki_else', bond: -1, talk: [['', 'The machine stops.'], ['mizuki', 'It was such a nice list.', 'worried']] }] },
      { t: 'The roof', from: 3, scene: 'roof', fact: 'Has seen Varn, once, from above.', talk: [
        ['', 'Nobody comes up here. One can see all of Varn, and for once it isn\'t looking back.'],
        ['mizuki', 'Would you turn round, please? You may look at the city.', 'neutral'],
        ['*', 'alone'],
        ['', 'I look at the city. Behind me there is the sound of a knot, and then of some cloth.'],
        ['mizukiback', 'Oh.'], ['mizukiback', 'It is so much bigger than it sounds.'],
        ['mizukiback', 'And now you. Stand still, please.', null, 'mizuki*'], ['', 'I stand still, and keep my eyes on the lights. Somebody is looking at me, for quite a long time, from very near.', null, 'mizuki*'], ['mizukiback', 'You look just as you sound. I was a little afraid that you wouldn\'t.', null, 'mizuki*'], ['', 'When I may turn round again, the cloth is back, and she is holding on to my sleeve.', null, 'mizuki*'],
        ['mizukiback', 'There are four hundred and twelve windows with a light in them. I have had something in my hands from every one.', null, '!mizuki*'], ['', 'She stays like that until the trams have stopped. I don\'t turn round. It is the easiest promise that I have ever kept.', null, '!mizuki*']],
        choose: [
          { t: 'Ask what she will remember', x: 'From up here.', flag: 'mizuki_remember', bond: 1, talk: [['mizuki', 'The door. It is just as you said.', 'smile', 'mizuki_door'], ['mizuki', 'That somebody has left a light on for each of them.', 'smile', '!mizuki_door']] },
          { t: 'Walk her down again', x: 'One step at a time.', flag: 'mizuki_down', bond: 2, talk: [['mizuki', 'You needn\'t make the left one louder. I can hear it.', 'smile']] }] },
    ],
    sorry: { talk: [['mizuki', 'I heard you on the stairs. You stopped twice.', 'uneasy'], ['', 'Her right hand is on the table. She takes it off the table.']], choose: [
      { t: 'Say that you are sorry', x: 'I pointed at her, in the dark.', flag: 'mizuki_sorry', bond: 3, talk: [['me', 'I asked what the work was. I should have looked at something else.'], ['mizuki', 'One does, usually.', 'neutral'], ['mizuki', 'It has nearly healed. Thank you for coming all the way down.', 'smile']] },
      { t: 'Ask about the hand', x: 'It is bandaged.', flag: 'mizuki_hand', bond: 0, talk: [['mizuki', 'A drawer.', 'worried']] }] },
    morning: { friend: [['', 'Somebody has put back the clock in my office by half an hour. There is an inky thumbprint on the glass. I have one more check today.']], heart: [['', 'Somebody has put back the clock in my office by half an hour, so I have one more check today. There is a card next to it, with a word on it that has been pricked with a pin. I read it with my finger. It takes me a while. "Loud shoe."']] },
    gallery: { say: 'Mizuki is in the last row, facing the wrong way. She doesn\'t need to face the right one.', does: 'she shakes her head', turn: 'She turns over a card, and reads the back of it with her thumb.' },
  },

  akihito: {
    where: 'The reading room', scene: 'library',
    meets: [
      { t: 'The wrong chair', fact: 'Brings terrible soup to the reading room.', talk: [
        ['akihito', 'That\'s my chair.', 'neutral'],
        ['', 'There are sixty chairs in the reading room. There is nobody in any of the others.'],
        ['akihito', 'It\'s the one that doesn\'t creak. Never mind. Stay there.', 'book'],
        ['', 'He eats soup out of a flask, behind a book that he has stood up on the table, so that the librarian can\'t see it. The librarian is watching him do it.']],
        choose: [
          { t: 'Ask for some of the soup', x: 'I haven\'t eaten.', flag: 'akihito_soup', bond: 2, talk: [['akihito', 'It\'s terrible soup.', 'neutral'], ['', 'It is terrible soup. He watches me finish it.'], ['akihito', 'Nobody has ever done that before.', 'warm']] },
          { t: 'Give him the chair', x: 'It doesn\'t creak.', flag: 'akihito_chair', bond: 1, talk: [['akihito', 'I said never mind.', 'shy'], ['', 'He sits down in it. He turns a page that he hasn\'t read yet.']] },
          { t: 'Ask why he does this work', x: 'He always used to lose.', flag: 'akihito_why', bond: 1, talk: [['me', 'Before this winter you had never won one.'], ['akihito', 'No. But there was always somebody standing next to them while they lost it.', 'grave']] }] },
      { t: 'Overdue', fact: 'Renews three library books every month. They aren\'t his.', talk: [
        ['', 'He puts three books on the counter. The librarian stamps them in. Then she stamps them out again, and gives them back to him.'],
        ['akihito', 'They\'re my brother\'s.', 'grave'], ['akihito', 'He borrowed them nine years ago. He always worried so much about being late with things.', 'book'],
        ['', '"Railways of the North." "How to Keep Bees." Something with a horse on it.']],
        choose: [
          { t: 'Ask whether he has read them', x: 'A hundred times by now.', flag: 'akihito_bees', bond: 2, talk: [['akihito', 'I know a great deal about bees.', 'warm'], ['akihito', 'They don\'t have a prosecutor.', 'warm']] },
          { t: 'Hold the door for him', x: 'He has his hands full.', flag: 'akihito_quiet', bond: 1, talk: [['akihito', 'You didn\'t ask.', 'neutral'], ['me', 'No.'], ['akihito', 'You usually do.', 'shy']] },
          { t: 'Ask where his brother is', x: 'It seems the natural question.', flag: 'akihito_brother', bond: 0, talk: [['akihito', 'You could look it up. It\'s a very tidy file.', 'neutral'], ['', 'He says it quite lightly. I have the feeling that I have stepped on something in the dark, and that it is mine.']] }] },
      { t: 'Rain', fact: 'Has an umbrella that is broken on one side.', talk: [
        ['', 'It is raining. He is standing under the arch with an umbrella, and he isn\'t opening it.'],
        ['akihito', 'It\'s broken on one side. One can stay dry, or one can be polite.', 'neutral']],
        choose: [
          { t: 'Walk on the broken side', x: 'It is only water.', flag: 'akihito_rain', bond: 2, talk: [['akihito', 'You\'re getting wet.', 'shock'], ['me', 'I\'m being polite.'], ['', 'He tilts it. After that we are both wet, and neither of us mentions it.']] },
          { t: 'Ask him to supper', x: 'It has a roof.', when: '!love', flag: 'akihito_heart', bond: 3, talk: [['me', 'There is a place behind the depot. They have soup.'], ['akihito', 'Is this about a case?', 'book'], ['me', 'No.'], ['akihito', 'Oh.', 'shy'], ['', 'He opens the umbrella. We are still indoors.']] },
          { t: 'Offer to have it repaired', x: 'I know somebody who sews.', flag: 'akihito_mend', bond: 1, talk: [['akihito', 'It was like that when he gave it to me.', 'neutral'], ['', 'He closes it very carefully, on the side that is broken.']] }] },
      { t: 'A good soup', scene: 'supper', fact: 'Knows what a good soup is, by now.', talk: [
        ['akihito', 'This is a good soup.', 'shock'], ['akihito', 'I had no idea that it could do that.', 'neutral'],
        ['', 'He has taken his glasses off, because of the steam. He looks like somebody who has been let out early.', null, 'akihito*'], ['akihito', 'I ought to tell you something. I have been meaning to since your first day.', 'grave', 'akihito*'], ['', 'I wait. He turns his spoon over, and then he turns it back.', null, 'akihito*'], ['akihito', 'Not tonight. Tonight I would like to have had soup with you.', 'warm', 'akihito*'],
        ['akihito', 'I used to come home and tell him about my cases. He never asked whether I had won. He asked what they had had for lunch.', 'warm', '!akihito*'], ['me', 'What did yours have today?', null, '!akihito*'], ['akihito', 'I didn\'t ask.', 'neutral', '!akihito*'], ['akihito', 'I will ask tomorrow.', 'warm', '!akihito*']],
        choose: [
          { t: 'Let him pay', x: 'He would like to.', flag: 'akihito_paid', bond: 2, talk: [['', 'He counts it out in very small coins. It takes so long that we have to order another one.']] },
          { t: 'Pay for both', x: 'I know what he earns.', flag: 'akihito_treated', bond: 1, talk: [['akihito', 'I shall have to object to that.', 'book'], ['me', 'Overruled.'], ['akihito', 'I am used to it.', 'warm']] }] },
    ],
    sorry: { talk: [['akihito', 'The chair is taken.', 'neutral'], ['', 'There are sixty chairs in the reading room. He means all of them.']], choose: [
      { t: 'Say that you are sorry', x: 'He had read the file, and I had not.', flag: 'akihito_sorry', bond: 3, talk: [['me', 'You told me to read it first.'], ['akihito', 'I tell everyone.', 'book'], ['akihito', 'Nobody has ever come back to talk about it.', 'grave'], ['', 'He moves his bag off the chair that doesn\'t creak.']] },
      { t: 'Sit down anyway', x: 'It creaks.', flag: 'akihito_creak', bond: 0, talk: [['', 'It creaks for two hours. Neither of us says a word.']] }] },
    morning: { friend: [['', 'There is a flask on my desk. It is terrible soup. I finish it.']], heart: [['', 'There is an umbrella next to my door. It is broken on one side. I leave mine at the office.']] },
    court: { friend: [['akihito', 'Let the record show that the examiner was thinking aloud.', 'book'], ['', 'The clerk looks at him, and crosses something out. The candle stays lit.']], heart: [['akihito', 'Let the record show that the examiner was thinking aloud.', 'book'], ['', 'The clerk crosses something out, and the candle stays lit. He doesn\'t look at me. His ears have gone quite red.']] },
  },

  hinata: {
    where: 'The small room behind the robes', scene: 'office',
    meets: [
      { t: 'How one makes it', fact: 'Washes every cup twice.', talk: [
        ['hinata', 'You want to see how I make it? Nobody has ever wanted to see how I make it!', 'laugh'],
        ['', 'He weighs the beans. He washes the cup. He holds it up to the light, and washes it again.'],
        ['hinata', 'One has to do it oneself. That is the whole secret.', 'smile']],
        choose: [
          { t: 'Make one for him', x: 'It is only fair.', flag: 'hinata_cup', bond: 2, talk: [['hinata', 'For me?', 'shy'], ['', 'It is a terrible cup of coffee. He drinks all of it, standing up, like somebody who is being given a medal.']] },
          { t: 'Count the cups on the shelf', x: 'It is a habit.', flag: 'hinata_cups', bond: 1, talk: [['me', 'You have five cups.'], ['hinata', 'There used to be more examiners.', 'neutral'], ['hinata', 'At the same time, I mean! We had such a busy year.', 'laugh']] },
          { t: 'Ask him what he means by that', x: 'By "oneself".', flag: 'hinata_secret', bond: 0, talk: [['hinata', 'By what?', 'smile'], ['', 'He is still smiling. The other eye is behind the glass.']] }] },
      { t: 'The dark glass', fact: 'Wears a dark glass, because of the glare.', talk: [
        ['hinata', 'It\'s because of the glare.', 'smile'], ['me', 'There isn\'t any sun in Varn.'], ['hinata', 'Then it is working!', 'laugh']],
        choose: [
          { t: 'Laugh', x: 'I hadn\'t planned to.', flag: 'hinata_laughed', bond: 2, talk: [['', 'He looks at me as if I had given something back to him that he had left on a tram, years ago.'], ['hinata', 'You should do that more often. You look like somebody who sleeps.', 'smile']] },
          { t: 'Ask what he sees with it', x: 'I would like to know.', flag: 'hinata_eye', bond: 1, talk: [['hinata', 'The same as you, only darker.', 'neutral'], ['hinata', 'It is a very good way to look at a courtroom. I recommend it.', 'smile']] },
          { t: 'Ask him to take it off', x: 'Only for a moment.', flag: 'hinata_takeoff', bond: -1, talk: [['hinata', 'No.', 'neutral'], ['', 'It is the shortest thing that he has ever said to me.']] }] },
      { t: 'Are you happy here?', fact: 'Hums while he works. Always the same tune, and always a little out of it.', talk: [
        ['', 'He hums while he puts his papers away. It is always the same tune, and he is always a little out of it.'],
        ['hinata', 'Are you happy here, {name}? I ask everybody. I do like to know.', 'smile']],
        choose: [
          { t: 'Tell him the truth', x: 'Not really.', flag: 'hinata_no', bond: 2, talk: [['hinata', 'No.', 'weary'], ['hinata', 'Nobody has ever answered that one honestly. Thank you.', 'weary'], ['hinata', 'Please don\'t do it anywhere else.', 'neutral']] },
          { t: 'Say yes', x: 'It is what one says.', flag: 'hinata_yes', bond: 1, talk: [['hinata', 'Oh, good. Oh, I am glad.', 'shy'], ['', 'I think that he really is. It makes it worse.']] },
          { t: 'Ask him to show you the roof', x: 'I have heard that there is one.', when: '!love', flag: 'hinata_heart', bond: 3, talk: [['hinata', 'There is nothing up there but the city.', 'neutral'], ['me', 'I know.'], ['hinata', 'I\'ll bring the coffee.', 'shy'], ['', 'He has stopped humming. He looks as if he had been caught doing something, and it is the first time that I have seen him like it.']] }] },
      { t: 'All of them asleep', scene: 'roof', fact: 'Was fourteen when the war came over the bridge.', talk: [
        ['', 'Every light in Varn. And then one less, and then one less.'],
        ['hinata', 'Listen. That is two hundred thousand people, not being afraid. I do that. You help me.', 'smile'], ['me', 'And if they woke up?'],
        ['hinata', 'I was here when they were awake. I was fourteen. I would rather not tell you how I got over the bridge.', 'weary'],
        ['', 'He is standing quite close. He smells of coffee, and a little of sealing wax.', null, 'hinata*'], ['hinata', 'If I ever ask you to go home early, {name}, would you just go? Without asking me why?', 'neutral', 'hinata*'], ['me', 'I ask why for a living.', null, 'hinata*'], ['hinata', 'I know. It is my favorite thing about you. It is going to be so difficult.', 'shy', 'hinata*'],
        ['hinata', 'You are the only one who comes up here with me and looks at the same thing.', 'smile', '!hinata*'], ['', 'We aren\'t looking at the same thing. I don\'t say so. I think that he knows.', null, '!hinata*']],
        choose: [
          { t: 'Drink the coffee', x: 'He has carried it up six floors.', flag: 'hinata_drank', bond: 2, talk: [['', 'It is very good. It is always very good. He watches me until the cup is empty.']] },
          { t: 'Ask what the tune is', x: 'The one that he hums.', flag: 'hinata_tune', bond: 1, talk: [['hinata', 'Do I hum?', 'neutral'], ['', 'He thinks about it for a long time.'], ['hinata', 'My mother did, on the bridge. So that we would know where she was.', 'weary']] }] },
    ],
    sorry: { talk: [['hinata', 'You\'ve come to see me! And I thought that you were cross.', 'smile'], ['', 'He hasn\'t offered me any coffee. I hadn\'t known that he could do that.']], choose: [
      { t: 'Say that it wasn\'t about him', x: 'It wasn\'t.', flag: 'hinata_sorry', bond: 3, talk: [['hinata', 'It never is. That is what is so tiring about it.', 'weary'], ['hinata', 'Milk?', 'smile']] },
      { t: 'Say that it was about him', x: 'It was.', flag: 'hinata_was', bond: 0, talk: [['hinata', 'Well. One does like to be thought of.', 'neutral']] }] },
    morning: { friend: [['', 'The coffee is already there. He has drawn a small gavel on the napkin. It looks like a mushroom.']], heart: [['', 'The coffee is already there. There is something written on the napkin. "I washed it three times."']] },
    court: { friend: [['', 'He has shaken his head, very slightly, at one of the things that I was about to say. Then he looks at the ceiling.']], heart: [['', 'He has shaken his head at one of the things that I was about to say. "Not that one," say his lips. The one eye that I can see is quite worried.']] },
  },

  saal: {
    where: 'The harbor wall', scene: [['guilty2', 'pointdark'], ['', 'point']], from: 2,
    meets: [
      { t: 'Dry land', fact: 'Has a desk now. It doesn\'t move.', talk: [
        ['saal', 'It doesn\'t move. I keep waiting for it to.', 'calm'],
        ['', 'He is standing on the harbor wall with his feet a little apart, as people do on a deck.'],
        ['saal', 'They\'ve given me a desk. Coal, incoming. I count it.', 'uneasy']],
        choose: [
          { t: 'Ask about Holm and Reeve', x: 'Nobody else does.', flag: 'saal_names', bond: 2, talk: [['saal', 'Holm sang. Reeve was learning the accordion. Nobody had the heart to say anything.', 'calm'], ['', 'He talks for an hour. It is the most that I have ever heard him say, and all of it is about somebody else.']] },
          { t: 'Ask whether he will go out again', x: 'There are other ships.', flag: 'saal_again', bond: 0, talk: [['saal', 'There was only the one.', 'uneasy']] },
          { t: 'Stand next to him', x: 'With my feet a little apart.', flag: 'saal_stood', bond: 1, talk: [['saal', 'You\'d fall over at the first wave.', 'calm'], ['', 'He puts my left foot right. After that I can nearly feel it.']] }] },
      { t: 'Two knots', fact: 'Knows two knots. One holds, and one lets go.', talk: [
        ['saal', 'This one holds. And this one lets go, when you ask it to. People mix them up.', 'calm'],
        ['', 'He does both of them in the time that it takes me to find the end of the rope.'],
        ['saal', 'You only need one. Which?', 'calm']],
        choose: [
          { t: 'The one that holds', x: 'It holds.', flag: 'saal_holds', bond: 2, talk: [['saal', 'Good. Somebody has to.', 'calm']] },
          { t: 'The one that lets go', x: 'When you ask it to.', flag: 'saal_letsgo', bond: 2, talk: [['saal', 'That\'s the harder one.', 'wave'], ['', 'He gives me the piece of rope. I have it in my pocket. I practice under the bench.']] }] },
    ],
    gallery: { say: 'Captain Saal is on the left, on his feet, holding on to the rail.', does: 'he shakes his head', turn: 'He makes a turn with one hand, the way you would turn a wheel.' },
  },

  orr: {
    where: 'Varn Point, all the way up', scene: 'point', from: 2, free: 'notguilty2',
    meets: [
      { t: 'Two hundred and six', fact: 'Keeps a chair for visitors. Its cushion has a ship on it.', talk: [
        ['orr', 'It\'s two hundred and six. People stop counting at a hundred and fifty, and then they say two hundred.', 'calm'],
        ['', 'The lamp room is very bright, and very quiet. He has put out a chair for me. There is a cushion on it, with a ship on the cushion.'],
        ['orr', 'That\'s the Marit.', 'uneasy']],
        choose: [
          { t: 'Ask him to introduce you', x: 'To the lamp.', flag: 'orr_lamp', bond: 2, talk: [['orr', 'She likes it if you say good evening.', 'proud'], ['', 'I say good evening to a lamp. It seems to go well.']] },
          { t: 'Ask how he sleeps', x: 'He looks tired.', flag: 'orr_sleep', bond: 1, talk: [['orr', 'In the daytime. With the window open, for the bell.', 'calm'], ['orr', 'I hear it when it doesn\'t ring, too.', 'grief']] }] },
      { t: 'Somebody he knows', fact: 'Waves at every ship. Knows somebody on the shore now.', talk: [
        ['', 'A ship goes out at dusk. He gets up in the middle of a sentence, and waves.'],
        ['orr', 'I used to think that they couldn\'t see it. I just did it in case.', 'wave'],
        ['', 'Far below us, on the harbor wall, there is one small person with his feet apart. He has put up a hand.']],
        choose: [
          { t: 'Wave, too', x: 'In case.', flag: 'orr_waved', bond: 2, talk: [['orr', 'Not so fast. They think that something\'s on fire.', 'proud']] },
          { t: 'Leave it to the two of them', x: 'I sit down on the ship.', flag: 'orr_left', bond: 1, talk: [['', 'It goes on for some time. Twelve seconds, and then twelve seconds.']] }] },
    ],
    gallery: { free: 'notguilty2', say: 'Orr has come in from the Point. He is humming, twelve seconds at a time.', does: 'he stops humming', turn: 'He draws a slow circle in the air with one finger, like a lamp going round.' },
  },

  twins: {
    who: ['ada', 'ida'], name: 'Ada and Ida', where: 'The Sunday tram', scene: 'tram', from: 3, free: 'notguilty3',
    meets: [
      { t: 'Breakfast', fact: 'Had never had breakfast together. Ada eats loudly.', talk: [
        ['ada', 'We had breakfast! At the same time!', 'smile'], ['ida', 'She eats so loudly. I never knew.', 'neutral'], ['ada', 'She reads. At the table!', 'worried'],
        ['', 'Nine years of one life between them, and they had never met over an egg.'],
        ['ida', 'And there is only one window seat.', 'neutral']],
        choose: [
          { t: 'Give up your own seat', x: 'It has a window, too.', flag: 'twins_window', bond: 2, talk: [['', 'They both have a window now. They both turn round to tell each other what they can see.']] },
          { t: 'Suggest that they take turns', x: 'It is only fair.', flag: 'twins_turns', bond: -1, talk: [['ida', 'We have done that.', 'neutral'], ['ada', 'For nine years.', 'worried']] }] },
      { t: 'A second birthday', fact: 'Have one birthday between them, and would like two.', talk: [
        ['ida', 'The registry has given us one birthday. It is in November.', 'neutral'], ['ada', 'It rains.', 'worried'], ['ida', 'I would like one in the summer.', 'smile'], ['ada', 'Then I\'ll come to it!', 'smile'],
        ['', 'They look at me, both at once. I am the only person they know who has a stamp.']],
        choose: [
          { t: 'Write her one', x: 'On the back of a tram ticket.', flag: 'twins_june', bond: 2, talk: [['me', 'Lund, Ida. The ninth of June.'], ['', 'I sign it. It is the second document that I have ever made up. I find that I am getting better at it.'], ['ida', 'It\'s going to be so warm.', 'smile']] },
          { t: 'Tell them which form it is', x: 'There is one.', flag: 'twins_form', bond: 1, talk: [['ada', 'Is it long?', 'worried'], ['me', 'Eleven pages.'], ['ida', 'We have time now.', 'smile']] }] },
    ],
    gallery: { free: 'notguilty3', say: 'Both Lunds have come. They have brought one cushion, and they are arguing about it.', does: 'they both shake their heads', turn: 'They change seats with each other, and look at me to see whether I have understood.' },
  },

  chiyo: {
    where: 'The canteen, after hours', scene: 'hatch', from: 4,
    meets: [
      { t: 'Thirty dry cups', flag: 'named', fact: 'Nobody asks her for tea any more.', talk: [
        ['me', 'I never asked you for your name.', null, '!named'], ['chiyo', 'Oh! It\'s Chiyo.', 'calm', '!named'],
        ['chiyo', 'There\'s soup. There\'s water. Nobody has asked for tea.', 'sad'],
        ['', 'There are thirty cups on the shelf, and all of them are dry.']],
        choose: [
          { t: 'Ask her for a cup of tea', x: 'Plain, please.', flag: 'chiyo_tea', bond: 4, talk: [['chiyo', 'For you?', 'shock'], ['', 'Her hands are shaking. She makes it very slowly, where I can see all of it. I drink it very slowly, where she can see all of it.'], ['me', 'It is a good cup of tea.'], ['chiyo', 'It\'s the good cup.', 'smile']] },
          { t: 'Help her with the washing up', x: 'There isn\'t any.', flag: 'chiyo_dishes', bond: 2, talk: [['chiyo', 'They\'re clean.', 'calm'], ['me', 'I know.'], ['', 'We wash thirty clean cups. It takes until the lamps go off.']] },
          { t: 'Ask whether she had never wondered', x: 'About the tin.', flag: 'chiyo_wondered', bond: -2, talk: [['chiyo', 'No.', 'sad'], ['', 'She has wondered about nothing else since. I could have seen that from here.']] }] },
      { t: 'This side of the hatch', fact: 'Likes coffee. It is a secret.', talk: [
        ['', 'She has come out. She is sitting at one of her own tables, and doesn\'t know where to put her hands.'],
        ['chiyo', 'It looks so small from here.', 'calm']],
        choose: [
          { t: 'Bring her something', x: 'I know where the tray is.', flag: 'chiyo_served', bond: 2, talk: [['', 'I go behind the hatch. I find the soup, and a bowl, and a spoon, and I bring it to her on the tray.'], ['chiyo', 'Nobody has ever...', 'shock'], ['chiyo', 'It needs salt.', 'smile']] },
          { t: 'Ask what she likes', x: 'To drink, I mean.', flag: 'chiyo_likes', bond: 2, talk: [['chiyo', 'Coffee.', 'smile'], ['chiyo', 'Please don\'t tell anybody.', 'calm']] }] },
    ],
    gallery: { free: '!guilty4', say: 'Chiyo is in the second row, with a flask that she isn\'t offering to anyone.', does: 'she shakes her head', turn: 'She turns a cup upside down on her knee.' },
  },
};
/* said when there is nothing new to say yet */
const AGAIN = {
  syuri: 'She sews. I hold the end of something. It gets dark.', kei: 'I hold the lamp. We go round. He counts.', sayaka: 'She talks, and I listen, and there is something in the oven.', takahashi: 'We do the round. The third door opens at once. He says that it has got used to me.',
  mizuki: 'She sorts. I sit. Now and then she tells me what my shoes are thinking.', akihito: 'We read. He turns the pages louder when something annoys him.', hinata: 'He tells me a story about a clerk. I laugh in the right place. He looks pleased for the rest of the evening.',
  saal: 'We stand on the wall with our feet apart.', orr: 'Two hundred and six. I counted.', twins: 'They tell me about their week. They tell it twice.', chiyo: 'We have soup, on this side of the hatch.',
};
