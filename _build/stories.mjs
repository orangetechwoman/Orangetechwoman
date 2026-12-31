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
    intro: 'Ads and social media designs for a women’s wellness brand that isn’t shy, from 40% off everything to the questions people only ask in the DMs.',
    peel: ['How many ways can you say “add to cart”?', [
      'Fresh Cookie Lab makes gummies, supplements and wipes for women. The kind of topics people whisper about. These ads don’t whisper. They are pink (mostly), close up and straight to the point.',
      'There are sales, free shipping pushes, product hellos, reviews, Q&As and a swipe-through quiz for anyone who doesn’t know what they need. Every one had to stop a thumb on its own and still look like it came from the same house.']],
    pins: ['06', 'The 40% one, taken apart.', [
      [10, 21.500, '“Up to”, stuck on', 'A tilted pink label sitting on the shoulder of the 4. The honest bit gets said first.'],
      [33, 38, 'One red squiggle', 'A tiny zigzag inside the zero. A number this pretty needed something to misbehave.'],
      [66, 42.500, 'All Products', 'A dark berry pill right under the number, so nobody has to ask “40% off what?”'],
      [50, 64, 'Three bottles, three colours', 'Pink Recharge, mint Sleep Well, lilac Sweet Cookie. The bottles bring the colour, so the background can stay quiet.'],
      [39, 93, '7 days only', 'The loudest red on the page is saved for the deadline.'],
    ]],
    juice: [
      ['11', 'Free shipping', 'Not a kobo', '“Buy what you want and don’t pay a kobo for shipping.” One hand holds up a full pink basket by its ribbon, another waits underneath.', '“Free delivery” is a policy. “Not a kobo” is your friend telling you to buy it.'],
      ['cover', 'Recharge', 'Served like dinner', 'A silver dome lifts off a plate of fruit and there is a bottle of gummies where the chicken should be. The whole ad goes orange to match it.', 'Vitamins are boring. Room service is not.'],
      ['23', 'Moisture Boost', 'Don’t buy this pill', 'Four words, all caps, on an empty teal wall. The headline tells you to leave. The small italic line underneath tells you why you won’t.', 'Tell people not to press the button and watch what they do.'],
      ['44', 'What do I need?', 'A quiz you can swipe', 'Every slide starts with a feeling on the left, draws an arrow and lands on a product on the right. The colour changes with each one, so you always know you have moved.', 'Nobody reads a product list. Everybody wants to know which one is theirs.'],
      ['04', 'Reviews', 'Flowers, not stars', 'Helen and Janet rate their gummies with five little pink flowers, on chunky brown cards with hard shadows.', 'The ads can have gold stars. In the feed, even the rating should look like Fresh Cookie Lab.'],
      ['10', 'The giveaway', 'Do the maths', 'Six bottles, a plus sign, one pack of wipes. The green ribbon says 1,000 WIPES in case you skipped the sum.', 'If an offer reads like a sum, you don’t have to explain it.'],
    ],
    colours: [['#FBF7F8', 'Clean sheet', 'Mostly graph paper. It lets the bottles bring the colour.', 48], ['#F070A9', 'Cookie pink', 'Tells you who is talking before the logo does.', 12], ['#BE4A68', 'Berry', 'For the designs that need to look you in the eye.', 5], ['#5BA583', 'Sleep green', 'Bedtime. Lamp on, phone down.', 5], ['#EE275F', 'Alarm', 'Deadlines and big hellos only.', 4], ['#5FC4C0', 'Moisture teal', 'The pool the pink ads jump into.', 4], ['#9A93C9', 'Quiz lilac', 'Asks the questions nicely.', 2], ['#EC7930', 'Gummy orange', 'Every jar of Recharge, and the plate it was served on.', 2]],
    pips: ['White scribbles float around the photos, like somebody doodled on the screen.', 'The badges are slide numbers. Round and pink for Recharge, square and black for Sleep Tight.', 'Headlines pair a heavy font with a thin italic, so every line has a loud friend and a soft one.'],
    // the work, in the two chapters she uses on Behance. big = first picture of a wall, shown larger. posts = [title, line, slides]
    sets: [
      { head: 'ads', title: 'Ad designs', walls: [['', ['06', '23', 'cover', '17', '25', '11', '15', '22', '01', '02', '20', '24', '07', '10', '08', '19', '26', '12', '16', '21', '27']]] },
      { head: 'social', title: 'Social media designs', strip: ['What do I need?', 'Swipe it. That is what it was made for.', ['44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55']],
        posts: [['Recharge', 'A gummy that says hello first.', ['37', '38', '09', '39', '33']], ['Sleep Tight', 'Same brand, lights off.', ['40', '41', '42', '43']], ['Womb Cleanse', 'The serious one, in red.', ['05', '14', '36']], ['UTI Be Gone', 'Bright red. No whispering.', ['03', '34']]],
        walls: [['Reviews and hard questions', ['28', '29', '30', '04', '31', '13', '18', '35', '32']]] },
    ],
    stuck: [['Talk like a person', 'The best headline here has the word “kobo” in it.'], ['Give the deadline its own colour', 'If everything is urgent, nothing is.'], ['Let one be the odd child', 'A teal ad and an orange one make all that pink look planned.']],
    caps: { cover: ['Room service', 'A dome, a fruit plate, a jar of gummies.'], '01': ['You deserve good things', 'A hand, a basket, no code needed.'], '02': ['Meet Fresh all day', 'One Cookie Wipes say hello.'], '03': ['Uti Be Gone', 'Red room, white podium, big hello.'], '04': ['Small habit', 'Reviews rated in flowers.'], '05': ['Womb Cleanse', 'Same hello, softer light.'], '06': ['40% off', 'All products, seven days, one squiggle.'], '07': ['Leaving soon', 'A trolley so full it is making a point.'], '08': ['Two hands', 'Pink bangles, one bottle, four bubbles.'], '09': ['18 nutrients', 'Slide 3 of a carousel, jar lying down on the job.'], '10': ['1,000 wipes', 'Bottles plus wipes equals free wipes.'], '11': ['Not a kobo', 'The basket does the explaining.'], '12': ['Not launched yet', 'You could have it before 2027 did.'], '13': ['Real women', 'Two reviews, two purple cards.'], '14': ['What’s inside', 'Three ingredients and very long pink nails.'],
      '15': ['Finally met their match', 'Tiny devils running off the right side.'], '16': ['Mr Joel’s review', 'Two photo cards, held up with flowers.'], '17': ['Two months', 'An orange blob behind the 2, because the 2 is the point.'], '18': ['Loved by Nigerian women', 'A smile on top, the jars underneath.'], '19': ['Say goodbye to:', 'The list nobody reads out loud.'], '20': ['Get confident', 'Three bottles in one tower, holding up the headline.'], '21': ['A healthy one', 'The review sits on glass, bottles behind it.'], '22': ['Slippery elm', 'Yellow on teal, and very long legs.'], '23': ['Don’t buy this pill', 'Unless.'], '24': ['Get wet now', 'Water drops everywhere, on purpose.'], '25': ['87%', 'A number with its own pink shadow.'], '26': ['Worked like magic', 'The bottle lies down so the words can stand.'], '27': ['It works!', 'One open hand, one bottle.'], '28': ['Don’t take our word', 'Review cards thrown on the table.'], '29': ['New normal', 'Two black circles with a lot to say.'], '30': ['They stopped the cycle', 'Alarm red, on a grid.'], '31': ['Holy Grail reviews', 'Paper blocks with real thickness.'], '32': ['Let’s talk about it', 'Question in red, answer in pink.'], '33': ['Some questions', 'Speech bubbles with hard shadows.'], '34': ['For women only?', 'Asked big, answered small.'], '35': ['Fair question', 'A long answer that still looks light.'], '36': ['You probably want to know', 'One question in one box.'], '37': ['Say hello to Recharge', 'The jar has biceps.'], '38': ['This is for you if', 'Five tired little faces.'], '39': ['Why gummies', 'And not pills.'], '40': ['Say hello to Sleep Tight', 'A lamp, a bed, a jar.'], '41': ['How to use', 'Four steps on frosted glass.'], '42': ['Question 1', 'Turned down low, like the room.'], '43': ['Finally. Actual rest.', 'A small moon next to the headline.'], '44': ['What do I need?', 'The whole family lines up.'], '45': ['Holy Grail Bundle', 'Green for the three-piece.'], '46': ['UTI Be Gone', 'Three bottles deep.'], '47': ['A pair', 'Red and teal, leaning on each other.'], '48': ['Womb Cleanse', 'Bottles inside a porthole.'], '49': ['Both at once', 'Everybody in one frame.'], '50': ['Still itching?', 'The price runs off the page.'], '51': ['Trouble sleeping', 'With a moon leaning on the jar.'], '52': ['Low energy', 'Bring the whole pineapple.'], '53': ['Nothing specific', 'Just flowers and squiggles.'], '54': ['In the moment', 'A bottle falling in from the corner.'], '55': ['Still not sure?', 'The shelf, turned sideways.'] },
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

  // Texts come from Adedoyin's own Behance case study; the layout is in days.mjs
  '100-days-of-illustration': {
    title: '100 DAYS OF ILLUSTRATION.', accent: '100 DAYS',
    intro: 'I had never really drawn in vector, so I gave myself 100 days to learn. This is what came out of it: more than 80 illustrations, a lot of wrong turns, and the confidence to keep going.',
    compare: ['40', '41', 'Sketch', 'Poster', 'Four steps away', ''],
    caps: {  cover: ['Day 100', 'A soldier, a glowing sword, the finish line.'], '01': ['Day 65', 'At the ATM, with a shoulder massage.'], '02': ['Day 67', 'A green building going “up.”'], '03': ['Day 62', 'MOVING. In very big trousers.'], '04': ['On pills', 'The most comfortable capsule in town.'], '05': ['Aramide', 'A handstand in pink.'], '06': ['Day 51', 'Thigh-high boots on red.'], '07': ['Day 48', 'Heart sunglasses, orange wall.'], '08': ['Day 94', 'GBAM!!! There goes the makeup.'], '09': ['Day 88', 'Ramadan Mubarak.'], '10': ['Take your time', 'The clock can wait.'], '11': ['Day 93', 'One big building, to see what 93 days had done.'], '12': ['The game of chess', 'The pawn finally gets the lead role.'], '15': ['A cube', 'Lines first.'], '16': ['A coin', 'Circles inside circles.'], '17': ['Boolean shapes', 'Circles cut out of circles.'], '18': ['Another cube', 'From a different angle.'], '19': ['A tile', 'Flat, with a little thickness.'], '20': ['A sphere', 'Light on one side, shadow underneath.'], '21': ['Ugly curves', 'The Pen Tool, early days.'], '22': ['Getting cleaner', 'Smoother edges.'], '23': ['Several days later', 'A portrait with shadows and gold earrings.'], '24': ['Day 1', 'Lines. Light. Quiet spaces.'], '25': ['Top view', 'A sphere and a cone from above.'], '26': ['Feliz Navidad', 'A Santa hat on green.'], '27': ['doyin cubes', 'Four cubes, four sizes.'], '28': ['3D shapes: spheres', 'Big one in the middle.'], '29': ['3D shapes: pyramids and prisms', 'Blue, lit from the top.'], '30': ['3D shapes: hemispheres', 'Spheres, cut in half.'], '31': ['Flight ticket', 'Auda City, 2026.'], '32': ['ofc my bag', 'The red backpack, with notes.'], '33': ['Day 81, outline', 'The bag, before colour.'], '34': ['Day 81', 'All you need is love, and a really good bag.'], '35': ['Day 95, outline', 'The table, before colour.'], '36': ['Day 95', '95 days down. Still on the road.'], '37': ['Day 94, outline', 'The delivery man, before the makeup fell.'], '38': ['Day 97, outline', 'The cookie box, before colour.'], '39': ['Day 97', 'One cookie, straight from the box.'], '40': ['Day 96, outline', 'The staircase, before colour.'], '41': ['Day 96', 'Four steps away.'], '42': ['Dancing under the moonlight', 'One long curve, from hand to foot.'], '43': ['baby..', 'Big trousers, small rain.'], '44': ['halima', 'Orange umbrella, orange everything.'], '45': ['Day 63', 'Red hair, gold sunglasses.'], '46': ['Day 87', 'Life’s good.'], '47': ['AFRO', 'Melanin. Heritage. Power.'], '48': ['Toaster', 'Pink, with one slice ready.'], '49': ['Day 98', 'A record, still spinning.'], '50': ['Day 90', 'wdym day 90?!'], '51': ['Day 99', 'Lecture 99/100: geometric precision.'], '52': ['The yellow bus', 'Packed and ready to go.'], '53': ['Day 85', 'Happy Valentine’s.'], '54': ['Day 60', 'Cheers x60.'], '55': ['Catch me while you can', 'Very big trainers.'], '56': ['Day 82', 'Walk the talk. Walk it green.'], '57': ['Day 58', 'Dark glasses on red.'], '58': ['Day 100, outline', 'The soldier, before the light.'], '59': ['Tulips', 'Two of them, for the bright side.'], '60': ['Day 100', 'One very big number.'] },
  },

  afrika: {
    title: 'AFRIKA, OUT LOUD.', accent: 'OUT LOUD.',
    intro: 'Ten posters in two volumes. Volume one is what Africa sounds like. Volume two is who comes out when the drums start.',
    peel: ['Can a poster make noise?', [
      'No client, no deadline. I made this one for myself: a small exploration of African culture through dance, music and masquerade festivals, almost all of it in posters.',
      'Volume one is sound: the Gangan, the Sekere, the Djembe and the rattles on a dancer’s ankles. Volume two is masquerade: Egúngún, Eyo and Zangbeto. Each one gets its own poster, its own colour and its own weather.']],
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
    intro: 'Fresh Cookie Lab is a modern feminine care brand that redefines intimate wellness through thoughtful design, confidence and everyday comfort.',
    peel: ['A clean, approachable and premium identity.', [
      'The brand embraces soft aesthetics, refreshing colour palettes and contemporary typography to create an experience that feels both trustworthy and empowering.',
      'The product packaging was designed to reflect these values. It combines elegant minimalism with clear visual hierarchy and feminine accents, for strong shelf appeal that still communicates freshness, hygiene and care.',
      'Every design element, from the refined layout and the carefully selected colour system to the premium finishing, works together to position Fresh Cookie Lab as a brand that celebrates women’s wellness with sophistication, warmth and confidence.']],
    pins: ['01', 'The outer layer, before folding.', [
      [70, 14, 'The lid', '“Your First Essential Kit”, with all four bottles on show before the box is even opened.'],
      [26, 25, 'Four needs', 'Energy, balance, desire and rest. Each word has a line to its bottle, so the range makes sense at a glance.'],
      [77, 58, 'One continuous pattern', 'The ribbon runs across every panel and over the folds, so the box looks finished from any side.'],
      [70, 86, 'The front edge', '“You’re Worth The Effort” is upside down on the flat, so it reads the right way up once the box is built.'],
    ]],
    // one chapter per product. grad: opener background, pal: the two colours of its gradient, rows: pictures side by side
    chapters: [
      { title: 'The PR kit', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#FE8665', '#FD4675'], pal: ['#FE8665', '#FD4675'], lead: 'Packaging products in 4 port spaces',
        text: 'The packaging concept starts with a sleek gummy-style container designed for both functionality and visual appeal. Complementing it is a premium PR package engineered to hold four units securely, with four custom fitted compartments that provide protection while creating an organised and elevated unboxing experience.',
        rows: [['06']], pins: true, more: [['09', '04'], ['02', '05'], ['03']],
        quote: ['This box was made for the woman who gives everything to everyone and forgets to save something for herself.', 'Printed under the lid'], band: true },
      { title: 'The wipes', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#6FC49D', '#2F8262'], pal: ['#6FC49D', '#FE79B2'], lead: 'One Cookie Wipes',
        text: 'The feminine wipes packaging was designed with a clean, modern aesthetic that reflects freshness, comfort and everyday confidence. Soft colours, elegant typography and a minimal layout work together to create a premium look, while the product stays approachable, hygienic and trusted for daily intimate care.',
        rows: [['07', '08'], ['10', '11'], ['13'], ['12', '14']],
        quote: ['This wipe was made with you in mind, your skin, your routine, and our weather.', 'From the founder’s letter on the back of the pack'] },
      { title: 'The wash', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#FF7AB1', '#FD4B95'], pal: ['#D3F0E2', '#FF7AB1'], lead: 'The One Cookie Wash',
        text: 'The feminine wash packaging was designed to communicate purity, freshness and gentle care through a refined and elegant visual system. The clean bottle structure, balanced typography and soft feminine details create a premium yet approachable identity that highlights the product’s focus on comfort, confidence and intimate wellness.',
        rows: [['15', '19'], ['16', '17'], ['18']],
        quote: ['You are not an afterthought here.', 'Oluchi Anne, founder of The Fresh Cookie Lab, on the back label'] },
    ],
    pips: ['The pattern inside the box is built from the two leaf-shaped Os in the logo.', 'Every bottle has its own colour, so you can tell them apart before you read a word.', 'The flowers change with the product: small and cream on the kit, thin pink lilies on the wipes, full bloom on the wash.'],
    stuck: [['One brand, three characters', 'The logo and the structure stay the same. Colour, type and flowers give each product its own personality.'], ['Design the flat and the fold together', 'Half of the box artwork is upside down on the sheet, and exactly where it should be once it is built.'], ['Care doesn’t have to look clinical', 'Soft colour with a clear hierarchy can feel just as trustworthy as a plain white pack.']],
    caps: { cover: ['Your First Essential Kit', 'The finished box, closed.'], '01': ['Outer layer', 'The full outside of the box, laid flat.'], '02': ['The unboxing', 'The message is the first thing she sees.'], '03': ['The front edge', 'You’re Worth The Effort.'], '04': ['Product ports', 'Four fitted compartments, each one named.'], '05': ['Outside and inside', 'The closed box next to the fitted tray.'], '06': ['The bottles', 'Sweet Cookie, Sleep Well, Recharge and Sweet Libido.'], '07': ['Wipes, flat artwork', 'Front, back and seals on one sheet.'], '08': ['One Cookie Wipes', 'Front and back of the 10-wipe pack.'], '09': ['Inner layer', 'The message card under the lid and the logo pattern on the base.'], '10': ['The name', 'Tall italic letters with an “All day fresh” seal.'], '11': ['The front panel', 'Benefits in pink, sealed with a pH stamp.'], '12': ['The back', 'Directions, ingredients and barcode, kept easy to read.'], '13': ['In the hand', 'The resealable front, with a clear “Do not flush”.'], '14': ['Made for you', 'A letter from the founder, printed on the mint.'], '15': ['Wash, flat label', 'Founder’s note, front panel and directions.'], '16': ['The base', '150 ml, set in its own mint badge.'], '17': ['Four icons', 'The key points of the product, without a paragraph.'], '18': ['The back label', 'Pink panels over the flowers, so the small text stays readable.'], '19': ['The One Cookie Wash', 'Front and back, in full bloom.'] },
  },

  'naija-nostalgia': {
    title: 'NAIJA NOSTALGIA, PLUGGED IN.', accent: 'PLUGGED IN.', heroAr: true,
    intro: 'Four posters about the small generator. Gone, but you can still hear it.',
    peel: ['“i better pass my nebo”', [
      'If you grew up in Nigeria you know the machine, you know the name and you know the sound. The light goes, somebody shouts, a cord gets pulled, and the whole street finds out who has fuel.',
      'This series treats that little machine like a legend: noisy, a bit smoky, always there when the light went. Fuel in, lid on, pull the cord. You know the rest.']],
    pins: ['cover', 'Listen to this one.', [
      [13, 44, 'The smoke', 'It leaves the back in soft purple puffs. Prettier than it ever was in real life.'],
      [63, 39.5, 'GRR GRRR', 'The label is where the brand name would be. Everybody already knows the brand.'],
      [74, 17, 'Sparks', 'Pink, mint and cream lightning off the handle, because it is alive.'],
      [37, 95.5, 'nebo', 'Wobbly handwriting, each word its own colour, spelled the way the street says it.'],
    ]],
    juice: [
      ['03', 'The words', 'It speaks pidgin', '“WHICH ONE OF UNA ON IRON????” gets shouted across the poster, and somebody answers with a small “yeeEE!”', 'Every family had that one person who plugged in the iron. No other language can tell it properly.'],
      ['02', 'The texture', 'Grain you can feel', 'A halftone dot sits over flat vector colour, from the lemon wall to the red petrol keg, like it was peeled off an old street poster.', 'Memory is never in high resolution.'],
      ['01', 'The fact sheet', 'A full biography', 'Peak golden era: 2000 to 2015. Main job: one standing fan, one TV and two bulbs. Cause of death: someone forgot to put oil in the petrol tank.', 'The more serious the layout, the funnier the generator.'],
    ],
    colours: [['#27123A', 'Blackout', 'The colour of the room after somebody shouts.', 43], ['#CFDF9E', 'Lemon wall', 'Every compound had one painted like this.', 15], ['#3B098C', 'No-light purple', 'The night, but make it a poster.', 14], ['#332123', 'Engine brown', 'Dust, oil and years of service.', 8], ['#1947C7', 'Tank blue', 'The top half everybody recognises.', 4], ['#9A1113', 'Petrol red', 'The keg. Handle with care.', 2]],
    pips: ['The keg on the lemon poster says “Petrol & Oil”. The fact sheet explains what happens when you forget the second one.', 'It is spelled “nebo”, because that is what it sounds like when you are shouting it.', 'The fact sheet lists the legacy as “museum-grade nostalgia and legendary street icon”.'],
    order: ['cover', '01', '02', '03'], cols: [4, 2], galAr: '3/4',
    stuck: [['A joke people recognise is the best hook', 'You don’t explain this one. You just hear it.'], ['Texture is a colour', 'The grain works as hard as the purple.'], ['Write like people talk', 'Pidgin did what perfect English couldn’t.']],
    caps: { cover: ['i better pass my nebo', 'GRR GRRR.'], '01': ['The fact sheet', 'e don on?'], '02': ['Petrol and oil', 'Refill before you pull.'], '03': ['Who on iron?', 'yeeEE!'] },
  },

  'stemma-events': {
    title: 'STEMMA EVENTS', accent: 'EVENTS',
    intro: 'A crest, a script wordmark and a deep burgundy world for an event planner that curates premium event experiences.',
    caps: { cover: ['On the curtain', 'The wordmark, waiting for the show to start.'], '01': ['At the venue', 'The wordmark over a room full of red chairs.'], '02': ['Business cards', 'Front and back, on cream.'], '03': ['Business cards, after dark', 'The same pair with the band playing behind them.'], '04': ['Letterhead and invitation', 'Cream paper, a peach card and one burgundy corner.'], '05': ['The Instagram page', 'The crest as the profile picture, the palette as the highlights.'], '06': ['Card, front', 'Transforming your vision into exceptional experiences.'], '07': ['Card, back', 'Everything you need, and one QR code.'] },
  },

  pako: {
    title: 'PAKO, FURNITURE RENEWED.', accent: 'RENEWED.',
    intro: 'Pako means rough, raw, unfinished wood. We named a furniture brand after the problem, on purpose.',
    peel: ['“It’s not vintage. It’s old. Let’s fix it.”', [
      'Pako takes tired furniture and gives it another life, or tells you honestly that it won’t make it. One of the posters offers three outcomes: fixable, refinishable, or let it rest in peace.',
      'That honesty runs through everything the four of us made, from the name to the app: send a photo, hear the truth, follow your chair home. Nothing here pretends to be more polished than it is, except the furniture.']],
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
