// The words on the case studies. One block per project, everything here comes from what is on the designs themselves.
// hero: which picture opens the page   peel: the story   slip: the receipt   compare: drag slider   pins: [x %, y %, title, note] on one picture
// juice: [picture, small label, title, what is there, why]   colours: [hex, name, job, share of the pixels in %]   pips: small things   stuck: takeaways
// order + cols: gallery pictures and [columns on desktop, on phone]   caps: picture title + one line, shown under it and in the preview
export default {
  shoplamy: {
    title: 'SHOPLAMY, TAKE TWO.', accent: 'TAKE TWO.',
    intro: 'Four ads for one jewellery sale. The first two came out polite. The client wanted Y2K, so I went and got the denim, the disco ball and the chrome.',
    peel: ['I started white. The client wanted Y2K.', [
      'Round one was clean: lots of white, soft green type, two big glassy bangles and a small yellow sticker saying “Your sign to stack up”. Neat. Also far too well behaved, because the client needed more Y2K vibes.',
      'So round two kept the sale and lost the manners. Same headline, same dates, even the same photos, but now there is acid yellow gingham, blue and pink letters with fat black shadows, a denim patch holding the date and a disco ball supervising from the corner.']],
    slip: ['Sale tag', [['Ads', '4'], ['Rounds', '2'], ['Discount', '40% off'], ['Sale days', '10th to 13th Dec'], ['Disco balls', '1'], ['Denim patches', '1'], ['Chrome cursors', '2']], ['Good manners', '0'], 'Make it Y2K'],
    compare: ['02', '03', 'Round one', 'Round two', 'Drag it', 'Same photos, different attitude.'],
    juice: [
      ['01', 'Round one', 'Let the bangles talk', 'Two giant bangles, one green, one amber, stacked on plain white. The yellow sticker gives the only instruction: “Your sign to stack up”.', 'When the product already looks like candy, you don’t need to decorate the shop.'],
      ['03', 'Round two', 'A denim patch for a date', 'The dates sit on an oval of stitched blue denim with a red star pinned to it. “Big” goes pink and italic while the rest stays blue, and a loose pink ring circles 40% off.', 'Y2K was about stuff: denim, chrome, glitter. So the information is made of stuff too.'],
      ['04', 'Round two', 'Then I turned the lights off', '“The big sale is live” is the night version. Dark hands stacked with gold and stones, lime letters with a deep green shadow, and 40% OFF running off both edges as a thin outline.', 'The yellow one shouts. This one glows. Same sale, two moods.'],
    ],
    colours: [['#EEEE79', 'Acid lemon', 'The gingham. You see it before you know what it is selling.'], ['#FD5DD5', 'Bubblegum', 'Only for “big” and the button. The two things you must not miss.'], ['#49C6F1', 'Pager blue', 'The rest of the headline, holding hands with a black shadow.'], ['#598D6D', 'Polite green', 'All of round one. Lovely. Sent home early.'], ['#1A1716', 'Lights off', 'The live-sale ad, so the gold can show off.']],
    pips: ['A chrome arrow is about to click the web address on both Y2K ads.', '“Shop Lamy” is signed by hand, right on the black outfit.', 'The same ribbed yellow bangle sneaks into three of the four ads.'],
    order: ['01', '02', '03', '04'], cols: [4, 2],
    stuck: [['“More Y2K” is a real brief', 'It just needs translating into things: a patch, a shadow, a disco ball.'], ['Keep the bones', 'The headline, dates and photos stayed. Only the outfit changed.'], ['Version one is not wasted', 'Without the polite one, the loud one has nothing to rebel against.']],
    caps: { cover: ['The whole set', 'White round, Y2K round, all on one grid.'], '01': ['Stack up', 'Round one: two bangles and a lot of silence.'], '02': ['The polite one', 'Round one: soft green, white space, best behaviour.'], '03': ['The loud one', 'Round two: gingham, denim and one disco ball.'], '04': ['The night one', 'Round two: the sale is live and the lights are off.'] },
  },

  'fresh-cookie-lab-ads': {
    hero: '06', title: 'PINK, LOUD AND ON SALE.', accent: 'ON SALE.',
    intro: 'Fifteen ads for a women’s wellness brand that isn’t shy, from 40% off everything to free wipes that hadn’t even launched yet.',
    peel: ['How many ways can you say “add to cart”?', [
      'Fresh Cookie Lab makes gummies, supplements and wipes for women. The kind of topics people whisper about. These ads don’t whisper. They are pink, close up and straight to the point.',
      'In this set there is a sale, a free shipping push, product intros, reviews and ingredient explainers. Every one had to stop a thumb on its own and still look like it came from the same house.']],
    slip: ['Shopping basket', [['Ads', '15'], ['Products with their own ad', '4'], ['Biggest discount', '40%'], ['Free wipes to give away', '1,000'], ['Free shipping from', '₦38,500'], ['Stars used in reviews', '0']], ['Promo codes needed', '0'], 'Add to cart'],
    pins: ['06', 'The 40% one, taken apart.', [
      [10, 21.500, '“Up to”, stuck on', 'A tilted pink label sitting on the shoulder of the 4. The honest bit gets said first.'],
      [33, 38, 'One red squiggle', 'A tiny zigzag inside the zero. A number this pretty needed something to misbehave.'],
      [66, 42.500, 'All Products', 'A dark berry pill right under the number, so nobody has to ask “40% off what?”'],
      [50, 64, 'Three bottles, three colours', 'Pink Recharge, mint Sleep Well, lilac Sweet Cookie. The bottles bring the colour, so the background can stay quiet.'],
      [39, 93, '7 days only', 'The loudest red on the page is saved for the deadline.'],
    ]],
    juice: [
      ['11', 'Free shipping', 'Not a kobo', '“Buy what you want and don’t pay a kobo for shipping.” One hand holds up a full pink basket by its ribbon, another waits underneath.', '“Free delivery” is a policy. “Not a kobo” is your friend telling you to buy it.'],
      ['cover', 'Recharge', 'Served like dinner', 'A silver dome lifts off a plate of fruit and there is a bottle of gummies where the chicken should be. It is also the only ad in the set that goes fully orange.', 'Vitamins are boring. Room service is not.'],
      ['04', 'Reviews', 'Flowers, not stars', 'Helen and Janet rate their gummies with five little pink flowers, on chunky brown cards with hard shadows.', 'Everybody has stars. Even the rating should look like Fresh Cookie Lab.'],
      ['10', 'The giveaway', 'Do the maths', 'Six bottles, a plus sign, one pack of wipes. The green ribbon says 1,000 WIPES in case you skipped the sum.', 'If an offer reads like a sum, you don’t have to explain it.'],
    ],
    colours: [['#FAEEF0', 'Blush', 'The quiet room everybody else shouts in.', 24], ['#F382AD', 'Cookie pink', 'Tells you who is talking before the logo does.', 12], ['#BE4A68', 'Berry', 'For the ads that need to look you in the eye.', 11], ['#EE275F', 'Alarm', 'Deadlines and big hellos only.', 5], ['#EC7930', 'Gummy orange', 'One full orange ad, and every jar of Recharge.', 5]],
    pips: ['White scribbles float around the photos, like somebody doodled on the screen.', 'Two of these are slides from longer carousels. The round badge tells you where you landed.', 'Headlines pair a heavy font with a thin italic, so every line has a loud friend and a soft one.'],
    order: ['06', 'cover', '01', '02', '03', '04', '05', '07', '08', '09', '10', '11', '12', '13', '14'], cols: [5, 3],
    stuck: [['Talk like a person', 'The best headline here has the word “kobo” in it.'], ['Give the deadline its own colour', 'If everything is urgent, nothing is.'], ['Let one be the odd child', 'One orange ad makes fourteen pink ones look planned.']],
    caps: { cover: ['Room service', 'A dome, a fruit plate, a jar of gummies.'], '01': ['You deserve good things', 'A hand, a basket, no code needed.'], '02': ['Meet Fresh all day', 'One Cookie Wipes say hello.'], '03': ['Uti Be Gone', 'Red room, white podium, big hello.'], '04': ['Small habit', 'Reviews rated in flowers.'], '05': ['Womb Cleanse', 'Same hello, softer light.'], '06': ['40% off', 'All products, seven days, one squiggle.'], '07': ['Leaving soon', 'A trolley so full it is making a point.'], '08': ['Two hands', 'Pink bangles, one bottle, four bubbles.'], '09': ['18 nutrients', 'Slide 3 of a carousel, jar lying down on the job.'], '10': ['1,000 wipes', 'Bottles plus wipes equals free wipes.'], '11': ['Not a kobo', 'The basket does the explaining.'], '12': ['Not launched yet', 'You could have it before 2027 did.'], '13': ['Real women', 'Two reviews, two purple cards.'], '14': ['What’s inside', 'Three ingredients and very long pink nails.'] },
  },

  'platter-bistro': {
    title: 'PLATTER BISTRO, SERVED HOT.', accent: 'SERVED HOT.',
    intro: 'Fifteen posters for a bistro that sells noodles, grills and a little bit of drama. One of them is a newspaper. One of them is a sad pot.',
    peel: ['Hungry people don’t read.', [
      'They scroll, they stop at the chicken, then they look for the price. So that is the order I design in: food first, one big line, one number.',
      'Then do it again next week, because Platter always has something to say. Hot bowl Friday. December sales. A gym campaign. A campus manifesto. A kitchen going on Christmas break. Same red kitchen, different dish every time.']],
    slip: ['Order ticket', [['Posters', '15'], ['Newspapers', '1'], ['Sad pots', '1'], ['Santa hats on the logo', '4'], ['Small pack from', '₦1,999'], ['Hot bowl from', '₦7,000'], ['Shrimp fried rice & snail', '₦8,800']], ['Posters with no words at all', '1'], 'Order up'],
    pins: ['03', 'I made them a newspaper.', [
      [79, 8.500, 'The masthead', 'Old newspaper lettering, a date, an issue number. Platter Times Daily, issue 001.'],
      [57, 21, 'The scoop', '“Student claims she’s not hungry, orders ₦10k worth of food 20 minutes later.” Her name is Deola. We all know a Deola.'],
      [89, 51, 'MAILSSSSS', 'A letter to the kitchen: “why did you make me addicted to your singapore noodles?”'],
      [45, 52, '66 years of being us', 'The Independence story, with a small flag and three bowls standing in for national unity.'],
      [31, 89, 'Back-to-school checklist', 'Course registration, new timetable, find your classes, pretend you studied, order Platter.'],
      [71, 84, 'Most wanted', 'Spicy delish pasta, “guilty of ridiculously being good”.'],
    ]],
    juice: [
      ['07', 'The question', 'A pot with feelings', '“If you could add one meal..” needed somebody to ask it. So: one black cooking pot, side eye, a very flat mouth and an empty thought cloud waiting for your answer.', 'It is hard to ignore a question when the pot looks this let down.'],
      ['cover', 'Hot bowl Friday', 'The yellow sign', 'A yellow board with a thick black outline and one teal dot in the corner. It holds the headline on five of the posters, including the newspaper.', 'Hang that sign up and it is a Platter poster before you find the logo.'],
      ['10', 'Christmas', 'Santa does delivery now', 'White cuffs, black gloves and a tray of spaghetti on a checkered cloth. The logo has a Santa hat on too, obviously.', 'You only need the hands. Your brain draws the rest of him.'],
      ['11', 'Holiday notice', 'Bad news, nicely wrapped', 'Kitchen closes 22nd December, reopens 4th January. It comes on a stamp-edged card with baubles on top and the food still peeking out from behind.', 'Even “we’re closed” should leave you hungry.'],
    ],
    colours: [['#D90537', 'Pepper red', 'The front of house. Loud, sweet and first to arrive.', 23], ['#82150C', 'Stew red', 'Pepper red after two hours on the fire.', 15], ['#22140E', 'Burnt pot', 'Trays, shadows and one emotional pot.', 12], ['#EEBD0B', 'Sign yellow', 'If it is yellow, read it.', 5], ['#124F58', 'Teal, a little', 'The dot, the badges, the weekly menu. It cools the pepper.', 5]],
    pips: ['Onion rings and pepper slices float through almost everything, all drawn in vector.', 'The Christmas tray has “decembizzy @platter” stuck to it.', 'The gym buddy’s thought bubble just says “....platter fitness meals”.'],
    order: ['cover', '07', '03', '10', '01', '02', '04', '05', '06', '08', '09', '11', '12', '13', '14'], cols: [5, 3],
    stuck: [['One dish per poster', 'Two messages on one plate and nobody finishes either.'], ['A joke is a layout', 'The newspaper wasn’t decoration. It was the idea.'], ['Keep the kitchen, change the menu', 'Red, a yellow sign, close-up food. The rest can go wild.']],
    caps: { cover: ['Hot bowl Friday', 'Two hands, one bowl, a whole corn.'], '01': ['December Sales', 'A date sticker that says “Date coming soon”.'], '02': ['Yummy Platter Love', 'Wings, sticks and a yellow bow.'], '03': ['Platter Times Daily', 'Breaking news: Deola was hungry.'], '04': ['Platter × BAMSSA OOU', 'An announcement inside a yellow box.'], '05': ['Little Platter Love', 'The gift tray with everything in it.'], '06': ['No words', 'The drumstick said it already.'], '07': ['The sad pot', 'Room for one more meal. Please.'], '08': ['What’s cooking', 'The week, Wednesday to Sunday, on teal.'], '09': ['What’s your next Platter?', 'Four plates, four prices, one tapping finger.'], '10': ['Christmas on a platter', 'Santa, but only the useful parts.'], '11': ['Kitchen closes', 'The politest goodbye until January.'], '12': ['Gains are better shared', 'A dumbbell and a box of lunch.'], '13': ['Your next reward', 'Four prizes jumping out of one box.'], '14': ['Who’s your gym buddy?', 'He lifts, he thinks about food.'] },
  },

  '100-days-of-illustration': {
    title: '100 DAYS OF ILLUSTRATION.', accent: '100 DAYS',
    intro: 'I knew graphic design. Illustration, not so much. So I gave myself 100 days of vectors and nowhere to hide.',
    peel: ['It started with cubes. It ended with a glowing sword.', [
      'I was comfortable with layouts and type, but drawing was a skill I had barely touched. So the rule was simple: a hundred days in a row, starting with cubes, spheres and a Pen Tool that clearly didn’t like me.',
      'Then the shapes turned into people. People in giant trousers. People in heart sunglasses. A woman sitting on a pill. By day 100 there was a soldier with a glowing sword, standing where the cubes used to be.']],
    slip: ['Attendance register', [['Days', '100'], ['Finished pieces', '80+'], ['First thing drawn', 'Shapes'], ['Heart sunglasses', '1 pair'], ['Pawns lost', '1'], ['Biggest enemy', 'The Pen Tool']], ['Days I felt ready', '0'], 'Present'],
    pins: ['12', 'A chess poster, move by move.', [
      [66, 45, 'The pawn is the star', 'The cheapest piece on the board gets the biggest spot on the poster.'],
      [80, 22, 'The king, at the back', 'Small, far away, letting other people do the work. Accurate.'],
      [25, 67, 'Man down', 'One pawn is already on the floor, with the other one’s shadow falling right across to it.'],
      [66, 26, 'Medieval game, medieval letters', 'The title is in blackletter, like it was written by a monk with strong opinions.'],
      [61, 15, 'The small print', 'A whole paragraph explaining what chess is, set tiny, for the one person who will read it.'],
    ]],
    juice: [
      ['03', 'Day 62', 'Mostly trousers', '“MOVING.” is a small person inside a very large pair of trousers, stepping out in red boots.', 'Exaggerate one thing and the drawing does the talking.'],
      ['04', 'On pills', 'Sit on it', 'A woman sits cross-legged on a red and white capsule, hand on her cheek, completely at home. The title is two words. The drawing is exactly those two words.', 'One idea drawn literally beats three ideas drawn nicely.'],
      ['10', 'Take your time', 'The clock is the blurry one', 'Somebody reads on a black couch while an alarm clock goes out of focus beside them.', 'If the poster says slow down, the clock doesn’t get to be sharp.'],
      ['08', 'Day 94', 'GBAM!!!', 'A delivery man has just dropped a box marked MAKEUP. There is a small note pointing at him that says “in soup”, and it is printed on his trousers too, in case he hasn’t noticed.', 'In Nigeria, “you’re in soup” is a full sentence. I only drew the subtitles.'],
    ],
    colours: [['#A62019', 'Boot red', 'The most used colour in this set. I have a type.', 14], ['#ECE4A4', 'Paper cream', 'For when white is too clean.', 11], ['#6FBCC7', 'Door teal', 'Delivery accidents and ATM trips.', 9], ['#5480F5', 'Handstand blue', 'Loud skies behind bent bodies.', 7], ['#DF551F', 'Orange', 'Of course.', 7]],
    pips: ['Day 67 is one green building and one word: “up.”', 'Day 93 puts it in writing: “Comparing day 1 fundamentals with day 93 execution.”', 'Day 88 is the quiet one: a lamp, a prayer mat and “Ramadan Mubarak”.'],
    order: ['12', '03', '07', '04', '05', '08', '10', '02', '06', '09', '01', '11'], cols: [6, 3],
    stuck: [['Ready is a myth', 'I started on the day I couldn’t do it. That was the point.'], ['Boring reps, loud results', 'Cubes and spheres are hiding inside every single person I drew.'], ['The Pen Tool can be tamed', 'It takes about a hundred days.']],
    caps: { cover: ['Day 100', 'A soldier, a glowing sword, the finish line.'], '01': ['Day 65', 'At the ATM, with a shoulder massage.'], '02': ['Day 67', 'A green building going “up.”'], '03': ['Day 62', 'MOVING. In very big trousers.'], '04': ['On pills', 'The most comfortable capsule in town.'], '05': ['Aramide', 'A handstand in pink.'], '06': ['Day 51', 'Thigh-high boots on red.'], '07': ['Day 48', 'Heart sunglasses, orange wall.'], '08': ['Day 94', 'GBAM!!! There goes the makeup.'], '09': ['Day 88', 'Ramadan Mubarak.'], '10': ['Take your time', 'The clock can wait.'], '11': ['Day 93', 'One big building, to see what 93 days had done.'], '12': ['The game of chess', 'The pawn finally gets the lead role.'] },
  },

  afrika: {
    title: 'AFRIKA, OUT LOUD.', accent: 'OUT LOUD.',
    intro: 'Ten posters in two volumes. Volume one is what Africa sounds like. Volume two is who comes out when the drums start.',
    peel: ['Can a poster make noise?', [
      'No client, no deadline. I made this one for myself: a small exploration of African culture through dance, music and masquerade festivals, almost all of it in posters.',
      'Volume one is sound: the Gangan, the Sekere, the Djembe and the rattles on a dancer’s ankles. Volume two is masquerade: Egúngún, Eyo and Zangbeto. Each one gets its own poster, its own colour and its own weather.']],
    slip: ['Programme', [['Posters', '10'], ['Volumes', '2'], ['Instruments', '4'], ['Masquerades', '3'], ['Languages on poster one', '2'], ['Times one dancer falls down one page', '4']], ['Volume', 'Up'], 'Turn it up'],
    pins: ['cover', 'Reading the Gangan.', [
      [15, 32, 'Burnt white', 'The drum skin is pushed until it glows. That is where the hand lands, so that is where the light goes.'],
      [48, 51, 'Leopard and wood', 'Everything else keeps its detail: leopard print, rope, red trim. You can nearly feel it.'],
      [88, 67, 'The bells', 'A row of small brass bells along the edge. Even the drum has jewellery.'],
      [82, 72.500, 'The caption', 'It says the talking drum copies human speech and carries messages. Small text, big job.'],
      [50, 87, 'GAN GAN', 'The name is stretched right off both sides, and the edges split into colour like a speaker turned up too far.'],
    ]],
    juice: [
      ['01', 'Vol 1, dance', 'Feet first', '“SOUNDS OF THE ANKLE RATTLES.” in heavy black on hot pink, with the Yoruba just under it: Ohùn ti Afirika. The photo at the bottom is mostly legs.', 'The sound comes from the ankles, so that is where the picture goes.'],
      ['04', 'Vol 1, sound', 'Beads like stage lights', 'On the Sekere, the beads burn so white that the whole gourd looks like it is being shaken while you look at it.', 'I can’t put audio on a poster. I can overexpose it.'],
      ['08', 'Vol 2, Eyo', 'White on white on white', 'White cloth, white background, and three giant letters fading into the floor. The only colour is a thin split of blue and orange on the edges.', 'The cloth is the whole point, so nothing is allowed to be louder than it.'],
      ['09', 'Vol 2, Zangbeto', 'Guardian of the night', 'The costume is blurred outwards in long streaks until it looks like it is spinning towards you, letters and all.', 'Nobody remembers a masquerade standing still.'],
    ],
    colours: [['#25221C', 'Stage black', 'So the drum is the only thing with the lights on.', 18], ['#EBE7E5', 'Eyo cloth', 'A whole poster made of it.', 15], ['#F56597', 'Festival pink', 'Dancers and the opening of volume two.', 9], ['#CE3155', 'Egúngún red', 'Velvet, beads, ancestors.', 9], ['#F8EE9F', 'Burnt light', 'What happens when a drum gets too bright.', 6]],
    pips: ['MA / SQ / UER / AD / E. The word is broken over five lines, with four tiny costumes hiding between the letters.', 'Little Eyos in black hats are standing around inside the O of EYO.', 'The dancer on the white poster is one move, four times, dropping down the page.'],
    order: ['cover', '01', '02', '03', '04', '05', '06', '07', '08', '09'], cols: [5, 2],
    stuck: [['Make the name huge', 'If people leave knowing the word Sekere, the poster worked.'], ['Overexpose the important bit', 'Light is the closest thing a poster has to volume.'], ['Short captions, long respect', 'These are living traditions. Say it right, then get out of the way.']],
    caps: { cover: ['Gangan', 'The drum that talks back.'], '01': ['Ankle rattles', 'Hot pink and mostly legs.'], '02': ['Four steps', 'One dancer in raffia, four times.'], '03': ['AFRIKA', 'The dancer who steals the whole volume.'], '04': ['Sekere', 'Shaken, twisted, overexposed.'], '05': ['Djembe', 'Lit like it is about to sing.'], '06': ['Masquerade', 'Volume two walks in, in pink.'], '07': ['Egúngún', 'Spirit of the ancestors, in velvet and beads.'], '08': ['Eyo', 'White on white on white.'], '09': ['Zangbeto', 'Guardian of the night, mid-spin.'], '10': ['In print', 'Djembe, sitting pretty in a magazine.'] },
  },

  'koma-wa-ooo': {
    title: 'KOMA WA OOO', accent: 'OOO',
    intro: 'A food brand for people who like their amala local and their signage modern. Plates from ₦2,200, attitude included.',
    peel: ['“Mama put? Yes, but we’re cooler.”', [
      'That line is on one of the posters and it is basically the brief. Koma takes everyday Lagos food, the buka, the street-side craving, and cleans it up without pretending it came from anywhere else.',
      'So the letters are wide and cheeky, the food is enormous, and the logo goes on the things you would really find in a buka: the plastic chairs, the cooking pots, the broom, the lace tablecloth.']],
    slip: ['Price list', [['Ofada, sauce, egg & offals', '₦4,000'], ['Semo + cold Coca-Cola', '₦3,400'], ['Amala, ewedu, gbegiri & goat meat', '₦2,400'], ['Ewa agoyin + agege bread', '₦2,200']], ['Everything', '₦12,000'], 'No credit today'],
    pins: ['cover', 'What is on the ofada poster?', [
      [59, 7, '₦4000, top corner', 'The price is bigger than the logo. Hungry people check that first, so I saved them the search.'],
      [43, 25, '“Local but modern”', 'Three words, and the whole brand is explained.'],
      [16, 71, 'The egg', 'Front row, oily, shining. It knows.'],
      [50, 75, 'The question', '“What is ofada without offals?” There is only one right answer.'],
      [3.500, 50, 'Stamp edges', 'Every plate gets framed like a postage stamp. Local food, worth sending somewhere.'],
    ]],
    juice: [
      ['08', 'On the road', 'Put it on a danfo', '“Amala ati ewedu wa oooo” and “Of course, there is amala” ride side by side on a yellow bus.', 'Lagos traffic gives you all the reading time you need.'],
      ['12', 'In the shop', 'The plastic chairs', 'The logo is pressed into the back of every chair in the stack.', 'Every buka has these chairs. Only one buka has these chairs.'],
      ['13', 'Soft life', 'Even the lace', 'Somebody’s good tablecloth, with Koma worked into the lace.', 'Branding you find with your elbow.'],
      ['06', 'On the feed', 'Then I drew the semo', '“Semo lovers are welcome at Koma.” The semo and jollof posters swap the photo for flat vector bowls. Same letters, no camera.', 'Ofada photographs like a celebrity. Semo needed an illustrator.'],
    ],
    colours: [['#271C12', 'Bottom of the pot', 'The dark frame round every stamp.', 16], ['#D41710', 'Ata rodo', 'Heat, straight away.', 11], ['#E9D337', 'Danfo yellow', 'The logo, the bus, the mood.', 9], ['#6BEDEC', 'Cold drink blue', 'The one that wakes up the brown food.', 9], ['#E4420C', 'Jollof orange', 'No debate. It is on the poster.', 9]],
    pips: ['Three little strokes rise off the K, like steam off a hot plate.', '“We also sell jolof and shikin” is spelled exactly how you say it.', 'The takeaway bag says “We satisfy local cravings” and the man carrying it is dressed to match.'],
    order: ['cover', '01', '02', '03', '04', '05', '06', '07', '09', '10', '11', '12'], cols: [6, 3],
    stuck: [['Say the price', 'Hiding it only makes people nervous.'], ['Brand the chairs', 'A logo works hardest on something you already recognise.'], ['Local is not a filter', 'It is the food, the words and the plastic furniture.']],
    caps: { cover: ['Ofada, ₦4000', 'What is it without offals?'], '01': ['Amala, ₦2400', 'With a free Coca-Cola and a bit of shade.'], '02': ['Ewa agoyin, ₦2200', 'Pair this one with agege bread.'], '03': ['No intro needed', 'Ofada on a leaf, on yellow.'], '04': ['Hope you like agege bread', 'It isn’t really a question.'], '05': ['Of course, there is amala', 'Were you worried?'], '06': ['Semo lovers', 'Welcome. We drew you something.'], '07': ['Jolof and shikin', 'For your friend who doesn’t do swallow.'], '08': ['The danfo', 'Free delivery to everyone in traffic.'], '09': ['The front door', 'Modern local food, open late.'], '10': ['The bag', 'We satisfy local cravings.'], '11': ['Pots and brooms', 'A gourd, two pots and a broom, all branded.'], '12': ['The chairs', 'You have sat on one of these.'], '13': ['The lace', 'The good tablecloth is out.'], '14': ['The plate', 'Orisirisi, on enamel, with the logo served last.'], '15': ['The app', 'Splash and welcome. Even the loading screen is spicy.'] },
  },

  'fresh-cookie-lab-packaging': {
    title: 'FRESH COOKIE LAB, PACKAGED.', accent: 'PACKAGED.', heroAr: true,
    intro: 'A pink box that talks to you before you open it, after you open it, and once more from the side.',
    peel: ['This box has something to say.', [
      '“This box was made for the woman who gives everything to everyone and forgets to save something for herself.” That is printed under the lid. It is the first thing you read when it opens, and everything else in the kit is built around it.',
      'I worked on this with MILLZ. Inside there are four bottles in four rooms. Then there is One Cookie Wipes, the little sister, who got her own mint and pink outfit.']],
    slip: ['Packing list', [['Bottles', '4'], ['Rooms in the tray', '4'], ['Gummies per bottle', '15'], ['Wipes per pack', '10'], ['Promises on the lid', 'Energy, balance, desire, rest'], ['Pep talks under the lid', '1']], ['Clinical white boxes', '0'], 'Handle with love'],
    pins: ['01', 'The box, before it is a box.', [
      [70, 14, 'The lid', '“Your First Essential Kit”, with all four bottles standing on little steps like a podium finish.'],
      [26, 25, 'Four promises', 'Energy, balance, desire, rest. One word each, with a line to its bottle.'],
      [77, 58, 'The wobbly ribbon', 'One loose curvy line runs round the whole box, over the folds, so no side is the boring side.'],
      [70, 86, 'Upside down on purpose', '“You’re Worth The Effort” looks wrong here and lands the right way up when the box is folded.'],
    ]],
    juice: [
      ['02', 'Open it', 'The lid keeps talking', 'Under the message there is a card: “Inside are four things your body will really thank you for”, with every bottle on a winding pink path.', 'The best moment of a box is the opening. So that is where the words are.'],
      ['04', 'The tray', 'Everybody gets a room', 'Four cut-outs, each with its name printed above it between two small flowers.', 'Even empty, the tray tells you what goes where.'],
      ['06', 'The labels', 'One colour each', 'Lilac for Sweet Cookie, mint for Sleep Well, pink for Recharge. The names climb up the side in fat letters.', 'Half asleep, you don’t read labels. You grab a colour.'],
      ['08', 'The wipes', 'The little sister', 'Tall italic letters, lilies in thin pink line, a wave of mint and one very clear DO NOT FLUSH.', 'The kit lives on a shelf. This one lives in a handbag, so it had to look good next to lipstick.'],
    ],
    colours: [['#FE8665', 'Peach', 'Where the gradient starts.'], ['#FD4675', 'Hot pink', 'Where it ends up.'], ['#6FC49D', 'Mint', 'The wipes. Cool, clean, a bit smug.'], ['#FE79B2', 'Lily pink', 'The flowers and the wave on the wipes.']],
    pips: ['The pattern inside the tray is made from the two leaf-shaped Os in the logo.', 'Small cream flowers do the job of bullet points everywhere.', 'The back of the wipes carries a little letter from the founder, signed “With love”.'],
    order: ['cover', '01', '02', '04', '05', '06', '07', '08'], cols: [4, 2], galAr: '1/1',
    stuck: [['Put words where hands go', 'Lid, flap, side. Every fold is a page.'], ['Flat first, folded always', 'Half of the artwork is upside down until it isn’t.'], ['Soft can still be loud', 'Care doesn’t have to come in a white box.']],
    caps: { cover: ['The kit', 'Four bottles and a very pink box.'], '01': ['Outer layer', 'The box lying flat, half of it upside down.'], '02': ['Under the lid', 'The pep talk.'], '03': ['The side', 'You’re Worth The Effort.'], '04': ['The tray', 'Four rooms, all named.'], '05': ['Open and closed', 'Both sides of the story.'], '06': ['The labels', 'Lilac, mint, pink and one wild card.'], '07': ['Wipes, flat', 'The whole pack before it is a pack.'], '08': ['One Cookie Wipes', 'Front and back. Do not flush.'] },
  },

  'naija-nostalgia': {
    title: 'NAIJA NOSTALGIA, PLUGGED IN.', accent: 'PLUGGED IN.', heroAr: true,
    intro: 'A send-off for the small generator. Gone, but you can still hear it.',
    peel: ['“i better pass my nebo”', [
      'If you grew up in Nigeria you know the machine, you know the name and you know the sound. The light goes, somebody shouts, a cord gets pulled, and the whole street finds out who has fuel.',
      'This series treats that little machine like a late uncle everybody loved: noisy, a bit smoky, always there when the light went. Four posters, a set of speech bubbles in pidgin and a fact sheet that reads like an obituary.']],
    slip: ['In loving memory', [['Name', 'The small generator'], ['Also known as', 'I better pass my neighbour'], ['Last words', 'GRR GRRR'], ['Posters', '4'], ['Survived by', 'The neighbour']], ['Cause of death', 'See fact sheet'], 'Rest in grrr'],
    pins: ['cover', 'Listen to this one.', [
      [18, 38, 'The smoke', 'It leaves the back in soft purple puffs. Prettier than it ever was in real life.'],
      [76, 38, 'GRR GRRR', 'The label is where the brand name would be. Everybody already knows the brand.'],
      [78, 9, 'Sparks', 'Pink, mint and cream lightning off the handle, because it is alive.'],
      [21, 80, 'nebo', 'Wobbly handwriting, each word its own colour, spelled the way the street says it.'],
    ]],
    juice: [
      [null, 'The words', 'It speaks pidgin', '“E don on?” “yeeEE!” The speech bubbles tell the whole story before any caption does.', 'Nobody ever greeted the return of light in proper English.'],
      [null, 'The texture', 'Grain you can feel', 'A halftone dot sits over flat vector colour, like it was peeled off an old wall.', 'Memory is never in high resolution.'],
      [null, 'The fact sheet', 'An obituary for a machine', 'Peak era, main job, cause of death, legacy. All of it with a straight face.', 'The more serious the layout, the funnier the generator.'],
    ],
    colours: [['#3B098C', 'No-light purple', 'The colour of the room when the power goes.', 61], ['#332123', 'Engine brown', 'Dust, oil and years of service.', 14], ['#4C60AC', 'Tank blue', 'The top half everybody recognises.', 8], ['#C03C4C', 'Switch red', 'Tiny, and in charge of everything.', 2]],
    pips: ['The sound effect is written on the machine and again beside the title, in case you missed it.', 'It is spelled “nebo”, because that is what it sounds like when you are shouting it.', 'On my Work page the same poster is printed on a spinning disc.'],
    stuck: [['A joke people recognise is the best hook', 'You don’t explain this one. You just hear it.'], ['Texture is a colour', 'The grain works as hard as the purple.'], ['Write like people talk', 'Pidgin did what perfect English couldn’t.']],
    caps: { cover: ['i better pass my nebo', 'GRR GRRR.'] },
  },

  pako: {
    title: 'PAKO, FURNITURE RENEWED.', accent: 'RENEWED.',
    intro: 'Pako means rough, raw, unfinished wood. We named a furniture brand after the problem, on purpose.',
    peel: ['“It’s not vintage. It’s old. Let’s fix it.”', [
      'Pako takes tired furniture and gives it another life, or tells you honestly that it won’t make it. One of the posters offers three outcomes: fixable, refinishable, or let it rest in peace.',
      'That honesty runs through everything the four of us made, from the name to the app: send a photo, hear the truth, follow your chair home. Nothing here pretends to be more polished than it is, except the furniture.']],
    slip: ['Repair tag', [['Customer', 'Mr Bolu'], ['Item', 'One wardrobe'], ['Complaint', 'Scratches, worn shelves, mismatched handles'], ['Turnaround', '7 days'], ['Cost against buying new', '30%'], ['Kept out of the landfill', '1']], ['Same wardrobe', 'New everything'], 'Duty: revamp'],
    compare: ['13', '14', 'Sanding', 'Done', 'Mr Bolu’s wardrobe', 'He wasn’t ready to replace it. Drag to see why.', 'small'],
    pins: ['cover', 'This wardrobe has seen things.', [
      [50, 32, 'The witness', 'One old wardrobe, alone on orange, photographed like a suspect.'],
      [89, 38, 'Duty: Revamp', 'It is wearing a name tag. It has a job to do now.'],
      [90, 68, 'The statement', '“This wardrobe has seen things. Marriages. Relocations. We’re not judging, we’re just here to fix it.”'],
      [20, 8, 'Two chairs, one loop', 'The mark sits quietly in the corner. Look again: two chairs sharing one infinity sign.'],
    ]],
    juice: [
      ['01', 'The mark', 'Infinity, but you can sit on it', 'Infinity plus two chairs plus a restore arrow. Add them up and you get the logo.', 'Old becomes new becomes old becomes new. The shape never stops either.'],
      ['02', 'The colours', 'The palette is a chair', 'Wood, orange and rust make the backrest, sand is the seat, olive and ochre are the legs. Six colours, and you could almost sit on them.', 'A row of squares would have been fine. Fine is not the job.'],
      ['03', 'The line', 'Obioma, but furniture', 'An obioma is the tailor who walks the street with a sewing machine on his head, mending clothes at your door.', 'Three words, and every Nigerian knows what Pako does.'],
      ['11', 'The app', '“Got something that needs fixing?”', 'Take a photo, get a free estimate, follow the repair, shop ready-made pieces. Every item in the Transformations tab started as somebody’s “maybe we should just throw it out.”', 'You shouldn’t have to carry a sofa to a shop to find out what it costs.'],
    ],
    colours: [['#2A211B', 'Pako wood', 'The backrest. Holds everything up.'], ['#EB6228', 'Pako orange', 'The one that calls you over.'], ['#7A3420', 'Rust deep', 'Buttons, and anything you should press.'], ['#F2E9D8', 'Pako sand', 'The seat. Everybody else rests on it.'], ['#6E7A4E', 'Pako olive', 'Left leg.'], ['#DDA53B', 'Ochre pop', 'Right leg, slightly more fun.']],
    pips: ['Another poster says “Your next favourite chair dey here.”', 'The demo user in the app is called Hassan, and he has one tired leather seat in progress.', '“From Pako to Polished” is half tree stump, half chair, joined exactly in the middle.'],
    order: ['cover', '03', '04', '05', '06', '07', '08', '12'], cols: [4, 2],
    stuck: [['Name the problem', 'Calling it Pako did half of the marketing.'], ['Honest is funnier than clever', '“Let it rest in peace” is a real service option.'], ['Four people, one voice', 'Brand, posters and app only work if they all tell the same joke.']],
    caps: { cover: ['It has seen things', 'Marriages. Relocations.'], '01': ['The logo sum', 'Infinity plus chairs plus restoration.'], '02': ['The colour chair', 'Six colours, two of them legs.'], '03': ['Obioma, but furniture', 'The tailor explains the carpenter.'], '04': ['It’s not vintage', 'It’s old. Let’s fix it.'], '05': ['Pako by name', 'Never by nature.'], '06': ['Sitting at home doing nothing', 'The chair. Not you.'], '07': ['Without us, with us', 'One sofa, two lives.'], '08': ['From Pako to Polished', 'Half stump, half chair.'], '09': ['Before', 'Mr Bolu’s wardrobe, tired.'], '10': ['After', 'Mr Bolu’s wardrobe, reborn.'], '11': ['The app', 'Estimates, projects and transformations.'], '12': ['The website', '“Your furniture isn’t done yet.”'], '15': ['On the wall', 'The mark, resting on a ledge like it lives there.'], '16': ['The shop', 'Quality furniture, modern living, big sign.'], '17': ['The type', 'Bring it in.'], '18': ['The kerb', 'Everything here still has a future.'], '19': ['The feed', 'Before, after, and a little bit of drama.'] },
  },
};
