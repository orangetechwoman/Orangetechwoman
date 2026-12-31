// The words on the case studies. One block per project, everything here comes from what is on the designs themselves.
// hero: which picture opens the page   peel: the story   slip: the receipt   compare: drag slider
// juice: [picture, small label, title, one line]   colours: [hex, name]   pips: small things
// order + cols: gallery pictures and [columns on desktop, on phone]   caps: picture title + one line, shown under it and in the preview
export default {
  'zaza-and-mofe': {
    title: 'ZAZA AND MOFE.', accent: 'MOFE.',
    intro: 'Two characters I made just for whimsy. They like sweets. That is the whole story.',
    compare: ['01', 'cover', 'Lines', 'Sweets', 'Mofe is in here too.', 'One of these hands is Mofe’s. I’m not telling which.'],
    caps: { cover: ['Zaza and Mofe', 'Two hands, one bowl.'], '01': ['The lines', 'Before anybody got any colour.'], '02': ['Zaza', 'One lollipop, three shopping bags.'], '03': ['Treat..', 'The sign up page.'], '04': ['Good to see you, Zaza', 'The hello page.'], '05': ['Sweet in every swirl', 'Zaza, mid shopping.'], '06': ['A treat for every hand', 'The bowl again, in purple.'] },
  },
  'fifa-2026': {
    title: 'FIFA 2026, DRAWN.', accent: 'DRAWN.',
    intro: 'Posters and illustrations I made during the World Cup.',
    caps: { cover: ['Ghana Must Goal', 'Ghana vs Panama, with the cup in the bag.'], '01': ['The idea', 'A bag, a star player, a flag and four colours.'], '02': ['FIFA World Cup', 'One purple boot, one ball.'], '03': ['Goalllll!!!', 'And a trumpet.'], '04': ['Booooo!!!', 'Red card.'], '05': ['Messi and Lamine', 'The final. Argentina vs Spain.'] },
  },
  shoplamy: {
    title: 'SHOPLAMY, TAKE TWO.', accent: 'TAKE TWO.',
    intro: 'Four ads for one jewellery sale. The first two came out polite, then the client asked for Y2K.',
    peel: ['I started white. The client wanted Y2K.', ['Round one was clean: white space, soft green type, two glassy bangles. Round two kept the same headline, dates and photos, then added gingham, denim and a disco ball.']],
    compare: ['02', '03', 'Round one', 'Round two', 'Drag it', 'Same photos, different attitude.'],
    juice: [
      ['01', 'Round one', 'Let the bangles talk', 'Two giant bangles on plain white. When the product looks like candy, you don’t decorate the shop.'],
      ['03', 'Round two', 'A denim patch for a date', 'Y2K was about stuff: denim, chrome, glitter. So the dates sit on stitched blue denim.'],
      ['04', 'Round two', 'Then I turned the lights off', 'The yellow one shouts. This one glows. Same sale, two moods.'],
    ],
    colours: [['#EEEE79', 'Acid lemon', 'The gingham. You see it before you know what it is selling.'], ['#FD5DD5', 'Bubblegum', 'Only for “big” and the button. The two things you must not miss.'], ['#49C6F1', 'Pager blue', 'The rest of the headline, holding hands with a black shadow.'], ['#598D6D', 'Polite green', 'All of round one. Lovely. Sent home early.'], ['#1A1716', 'Lights off', 'The live-sale ad, so the gold can show off.']],
    pips: ['A chrome arrow is about to click the web address on both Y2K ads.', '“Shop Lamy” is signed by hand, right on the black outfit.', 'The same ribbed yellow bangle sneaks into three of the four ads.'],
    order: ['01', '02', '03', '04'], cols: [4, 2],
    caps: { cover: ['The whole set', 'White round, Y2K round, all on one grid.'], '01': ['Stack up', 'Round one: two bangles and a lot of silence.'], '02': ['The polite one', 'Round one: soft green, white space, best behaviour.'], '03': ['The loud one', 'Round two: gingham, denim and one disco ball.'], '04': ['The night one', 'Round two: the sale is live and the lights are off.'] },
  },

  'fresh-cookie-lab-ads': {
    hero: '06', title: 'PINK, LOUD AND ON SALE.', accent: 'ON SALE.',
    intro: 'Ads and social media designs for a women’s wellness brand that isn’t shy.',
    peel: ['How many ways can you say “add to cart”?', ['Fresh Cookie Lab makes gummies, supplements and wipes for women. People whisper about these topics. The ads don’t.']],
    colours: [['#FBF7F8', 'Clean sheet', 'Mostly graph paper. It lets the bottles bring the colour.', 48], ['#F070A9', 'Cookie pink', 'Tells you who is talking before the logo does.', 12], ['#BE4A68', 'Berry', 'For the designs that need to look you in the eye.', 5], ['#5BA583', 'Sleep green', 'Bedtime. Lamp on, phone down.', 5], ['#EE275F', 'Alarm', 'Deadlines and big hellos only.', 4], ['#5FC4C0', 'Moisture teal', 'The pool the pink ads jump into.', 4], ['#9A93C9', 'Quiz lilac', 'Asks the questions nicely.', 2], ['#EC7930', 'Gummy orange', 'Every jar of Recharge, and the plate it was served on.', 2]],
    pips: ['White scribbles float around the photos, like somebody doodled on the screen.', 'The badges are slide numbers. Round and pink for Recharge, square and black for Sleep Tight.', 'Headlines pair a heavy font with a thin italic, so every line has a loud friend and a soft one.'],
    // the work, in the two chapters she uses on Behance. big = first picture of a wall, shown larger. posts = [title, line, slides]
    sets: [
      // groups: one card per product, the way her ads folder is sorted: [name, line, card colour, pictures]
      { head: 'ads', title: 'Ad designs', lead: 'Most products get three ads. One stops you, one explains, and one is a customer talking.', groups: [
        ['Free shipping', 'One free delivery, from hello to last chance. “Not a kobo” is how your friend would say it.', '#C93379', ['01', '57', '11', '07', '58']],
        ['Holy Grail', 'Three bottles that always travel together. In the second ad they stand on each other’s heads.', '#6C63AB', ['19', '20', '21']],
        ['Moisture Boost', 'Tell people not to buy the pill, then watch what they do.', '#127A77', ['23', '22', '24']],
        ['Recharge', 'A silver dome lifts, and there is a jar of gummies where the chicken should be.', '#BF5210', ['cover', '17', '18']],
        ['UTI Be Gone', 'Tiny red devils run off the first one. Mr Joel gets the last word.', '#D41D4F', ['15', '08', '16']],
        ['Womb Cleanse', 'One very big number, then the customers take over.', '#A93A5A', ['25', '26', '27']],
        ['End of year sale', 'Six bottles, a plus sign, one pack of wipes. No explaining needed.', '#2F7D59', ['06', '10', '02', '12']],
      ], walls: [] },
      { head: 'social', title: 'Social media designs', strip: ['What do I need?', 'Find how you feel, swipe, land on a product.', ['56', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55']],
        posts: [['Dripping Cookie', 'The one that isn’t shy at all.', ['59', '60', '61', '62', '63']], ['Recharge', 'A jar with biceps.', ['37', '38', '09', '39', '73']], ['Womb Cleanse', 'The serious one, in berry.', ['05', '69', '14', '70', '71']], ['UTI Be Gone', 'Bright red. No whispering.', ['03', '65', '66', '67', '68']], ['Sleep Tight', 'Same brand, lights off.', ['40', '41', '42', '43']]],
        walls: [['Reviews and hard questions', ['04', '32', '30', '74', '31', '13', '34', '28', '35', '29', '64', '36', '72', '33']]] },
    ],
    caps: { cover: ['Room service', 'A dome, a fruit plate, a jar of gummies.'], '01': ['You deserve good things', 'A hand, a basket, no code needed.'], '02': ['Meet Fresh all day', 'One Cookie Wipes say hello.'], '03': ['Uti Be Gone', 'Red room, white podium, big hello.'], '04': ['Small habit', 'Reviews rated in flowers.'], '05': ['Womb Cleanse', 'Same hello, softer light.'], '06': ['40% off', 'All products, seven days, one squiggle.'], '07': ['Leaving soon', 'A trolley so full it is making a point.'], '08': ['Two hands', 'Pink bangles, one bottle, four bubbles.'], '09': ['18 nutrients', 'Slide 3 of a carousel, jar lying down on the job.'], '10': ['1,000 wipes', 'Bottles plus wipes equals free wipes.'], '11': ['Not a kobo', 'The basket does the explaining.'], '12': ['Not launched yet', 'You could have it before 2027 did.'], '13': ['Real women', 'Two reviews, two purple cards.'], '14': ['What’s inside', 'Three ingredients and very long pink nails.'],
      '15': ['Finally met their match', 'Tiny devils running off the right side.'], '16': ['Mr Joel’s review', 'Two photo cards, held up with flowers.'], '17': ['Two months', 'An orange blob behind the 2, because the 2 is the point.'], '18': ['Loved by Nigerian women', 'A smile on top, the jars underneath.'], '19': ['Say goodbye to:', 'The list nobody reads out loud.'], '20': ['Get confident', 'Three bottles in one tower, holding up the headline.'], '21': ['A healthy one', 'The review sits on glass, bottles behind it.'], '22': ['Slippery elm', 'Yellow on teal, and very long legs.'], '23': ['Don’t buy this pill', 'Unless.'], '24': ['Get wet now', 'Water drops everywhere, on purpose.'], '25': ['87%', 'A number with its own pink shadow.'], '26': ['Worked like magic', 'The bottle lies down so the words can stand.'], '27': ['It works!', 'One open hand, one bottle.'], '28': ['Don’t take our word', 'Review cards thrown on the table.'], '29': ['New normal', 'Two black circles with a lot to say.'], '30': ['They stopped the cycle', 'Alarm red, on a grid.'], '31': ['Holy Grail reviews', 'Paper blocks with real thickness.'], '32': ['Let’s talk about it', 'Question in red, answer in pink.'], '33': ['Some questions', 'Speech bubbles with hard shadows.'], '34': ['For women only?', 'Asked big, answered small.'], '35': ['Fair question', 'A long answer that still looks light.'], '36': ['You probably want to know', 'One question in one box.'], '37': ['Say hello to Recharge', 'The jar has biceps.'], '38': ['This is for you if', 'Five tired little faces.'], '39': ['Why gummies', 'And not pills.'], '40': ['Say hello to Sleep Tight', 'A lamp, a bed, a jar.'], '41': ['How to use', 'Four steps on frosted glass.'], '42': ['Question 1', 'Turned down low, like the room.'], '43': ['Finally. Actual rest.', 'A small moon next to the headline.'], '44': ['What do I need?', 'The whole family lines up.'], '45': ['Holy Grail Bundle', 'Green for the three-piece.'], '46': ['UTI Be Gone', 'Three bottles deep.'], '47': ['A pair', 'Red and teal, leaning on each other.'], '48': ['Womb Cleanse', 'Bottles inside a porthole.'], '49': ['Both at once', 'Everybody in one frame.'], '50': ['Still itching?', 'The price runs off the page.'], '51': ['Trouble sleeping', 'With a moon leaning on the jar.'], '52': ['Low energy', 'Bring the whole pineapple.'], '53': ['Nothing specific', 'Just flowers and squiggles.'], '54': ['In the moment', 'A bottle falling in from the corner.'], '55': ['Still not sure?', 'The shelf, turned sideways.'], '56': ['What do I need?', 'The whole family lines up, on pink.'],
      '57': ['No fees, no excuses', 'The same basket, in lilac.'], '58': ['Last chance!', 'The basket is down to a sketch.'], '59': ['Say hello to Dripping Cookie', 'One emoji did a lot of work here.'], '60': ['Not your regular lube', 'A black card that means it.'], '61': ['Here’s why it works', 'Three red dots, one tilted bottle.'], '62': ['Women are obsessed', 'Six squiggly arrows, all pointing at the bottle.'], '63': ['Using lube is cool', 'Said loudly, on red.'], '64': ['Spilling more tea', 'Two bottles leaning in to listen.'],
      '65': ['Helps with', 'Four red blocks with a lot of shadow.'], '66': ['Powerhouse ingredients', 'The bottle lies down to read its own label.'], '67': ['Watch out for these', 'Four signs in four white boxes.'], '68': ['It keeps coming back', 'Three good habits, then the bottle.'], '69': ['This is for you if', 'Flowers for bullet points.'], '70': ['Red clover', 'A flower balanced on a bottle.'], '71': ['How to use', 'Written on torn paper.'], '72': ['Can I mix them?', 'One question, one box.'], '73': ['Every single day', 'Seven circles and half a jar.'], '74': ['Do I need it?', 'The jar peeks from behind the answer.'] },
  },

  'platter-bistro': {
    title: 'PLATTER BISTRO, SERVED HOT.', accent: 'SERVED HOT.',
    intro: 'Posters and campaigns for a bistro that sells noodles, grills and a little bit of drama.',
    peel: ['Hungry people don’t read.', ['They scroll, stop at the chicken, then look for the price. So I design in that order: food first, one big line, one number.']],
    slip: ['Order ticket', [['Designs', '35'], ['Newspapers', '1'], ['Court cases', '1'], ['Sad pots', '1'], ['Santa hats on the logo', '9'], ['Small pack from', '₦1,999'], ['Shawarma ordered at 9:30PM', '900']], ['Posters with no words at all', '1'], 'Order up'],
    juice: [
      ['03', 'Extra! Extra!', 'I made them a newspaper', 'Platter Times Daily, issue 001. The joke became the layout.'],
      ['15', 'Case No. 001 / 2026', 'Jollof took fried rice to court', 'Exhibits, two lawyers, a gavel, and no verdict. Everybody already has one.'],
      ['07', 'The question', 'A pot with feelings', 'It is hard to ignore a question when the pot looks this let down.'],
    ],
    // campaigns: one section each, named after her folders. kind picks the layout (campaign() in build.mjs, .pc-* in extras.css)
    campaigns: [
      { kind: 'doors', tag: 'December', title: 'December opened one door at a time', text: 'The first poster only says “Date coming soon”. Then the date lands, the gift trays go out, and the food turns into Christmas trees.', sign: ['Decembizzy', '@Platter'], pics: ['01', '17', '05', '02', '18', '19', '20', '21', '22', '10', '11'] },
      { kind: 'strip', tag: 'Gym campaign', title: 'Three slides, one long gym', text: 'Bring a gym buddy, win a box. The hills roll on from one slide to the next, and an onion ring sits right on the line, so your thumb keeps going.', pics: ['12', '13', '14'], after: true },
      { kind: 'memes', tag: 'Memes', title: 'Things customers have definitely said', text: 'No price and no promo here. Just people being funny about food.', pics: ['23', '24', '25', '26'] },
      { kind: 'mail', tag: 'Reviews', title: 'Dear Platter,', text: 'Reviews came in as letters. One gets posted, one gets opened, and the last one is left blank for you.', pics: ['27', '28', '29'] },
      { kind: 'tv', tag: 'Throwback', title: 'Previously, on Platter', text: 'The best sellers got a rerun, on a TV that needs a small slap.', pics: ['30', '31', '32', '33', '34'] },
    ],
    colours: [['#D90537', 'Pepper red', 'The front of house. Loud, sweet and first to arrive.', 23], ['#82150C', 'Stew red', 'Pepper red after two hours on the fire.', 15], ['#22140E', 'Burnt pot', 'Trays, shadows and one emotional pot.', 12], ['#EEBD0B', 'Sign yellow', 'If it is yellow, read it.', 5], ['#124F58', 'Teal, a little', 'The dot, the badges, the weekly menu. It cools the pepper.', 5]],
    pips: ['Onion rings and pepper slices float through almost everything, all drawn in vector.', 'The Christmas tray has “decembizzy @platter” stuck to it.', 'The gym buddy’s thought bubble just says “....platter fitness meals”.'],
    order: ['16', '09', '04', '08', '06', 'cover'], cols: [5, 3],
    caps: { cover: ['Hot bowl Friday', 'Two hands, one bowl, a whole corn.'], '01': ['December Sales', 'A date sticker that says “Date coming soon”.'], '02': ['Yummy Platter Love', 'Wings, sticks and a yellow bow.'], '03': ['Platter Times Daily', 'Breaking news: Deola was hungry.'], '04': ['Platter × BAMSSA OOU', 'An announcement inside a yellow box.'], '05': ['Little Platter Love', 'The gift tray with everything in it.'], '06': ['No words', 'The drumstick said it already.'], '07': ['The sad pot', 'Room for one more meal. Please.'], '08': ['What’s cooking', 'The week, Wednesday to Sunday, on teal.'], '09': ['What’s your next Platter?', 'Four plates, four prices, one tapping finger.'], '10': ['Christmas on a platter', 'Santa, but only the useful parts.'], '11': ['Kitchen closes', 'The politest goodbye until January.'], '12': ['Gains are better shared', 'A dumbbell and a box of lunch.'], '13': ['Your next reward', 'Four prizes jumping out of one box.'], '14': ['Who’s your gym buddy?', 'He lifts, he thinks about food.'],
      '15': ['Jollof rice vs. Fried Rice', 'Verdict: you decide.'], '16': ['Grills are back!!', 'Smoke, tongs, and a price on a red tag.'], '17': ['December Sales, with a date', 'Two hands, two packs, one date at last.'], '18': ['Merry Platter Love', 'A whole hamper, bow included.'], '19': ['9 days to Christmas', 'Noodles in a bauble.'], '20': ['6 days to Christmas', 'A tree made of fried rice and chicken.'], '21': ['3 days to Christmas', 'A sandwich, dressed as a decoration.'], '22': ['1 day to Christmas', 'The gift tray grew into a tree.'],
      '23': ['10 minutes', 'It was never going to be 10 minutes.'], '24': ['I’ll cook when I get home', 'No, you won’t.'], '25': ['Not spicy, please', 'The staff need a moment.'], '26': ['9:30PM', '900 shawarma. Nine hundred.'], '27': ['Reviews are in', 'A letterbox in Platter red.'], '28': ['The letter', 'Disrespectfully good chicken.'], '29': ['Your turn', 'Two blank lines and a slot to post it in.'],
      '30': ['Platter memories', 'The TV is shaking. That is on purpose.'], '31': ['Best selling', 'Spicy delish pasta.'], '32': ['Customers’ favourite', 'Loaded Singapore noodles.'], '33': ['Throwback promotion', 'A poster inside a poster.'], '34': ['Still active', 'The TV and the kitchen.'] },
  },

  // Texts come from Adedoyin's own Behance case study; the layout is in days.mjs
  '100-days-of-illustration': {
    title: '100 DAYS OF ILLUSTRATION.', accent: '100 DAYS',
    intro: 'I had never really drawn in vector, so I gave myself 100 days to learn. This is what came out of it: more than 80 illustrations, a lot of wrong turns, and the confidence to keep going.',
    compare: ['40', '41', 'Sketch', 'Poster', 'Four steps away', ''],
    caps: {  cover: ['Day 100', 'A soldier, a glowing sword, the finish line.'], '01': ['Day 65', 'At the ATM, with a shoulder massage.'], '02': ['Day 67', 'A green building going “up.”'], '03': ['Day 62', 'MOVING. In very big trousers.'], '04': ['On pills', 'The most comfortable capsule in town.'], '05': ['Aramide', 'A handstand in pink.'], '06': ['Day 51', 'Thigh-high boots on red.'], '07': ['Day 48', 'Heart sunglasses, orange wall.'], '08': ['Day 94', 'GBAM!!! There goes the makeup.'], '09': ['Day 88', 'Ramadan Mubarak.'], '10': ['Take your time', 'The clock can wait.'], '11': ['Day 93', 'One big building, to see what 93 days had done.'], '12': ['The game of chess', 'The pawn finally gets the lead role.'], '15': ['A cube', 'Lines first.'], '16': ['A coin', 'Circles inside circles.'], '17': ['Boolean shapes', 'Circles cut out of circles.'], '18': ['Another cube', 'From a different angle.'], '19': ['A tile', 'Flat, with a little thickness.'], '20': ['A sphere', 'Light on one side, shadow underneath.'], '21': ['Ugly curves', 'The Pen Tool, early days.'], '22': ['Getting cleaner', 'Smoother edges.'], '23': ['Several days later', 'A portrait with shadows and gold earrings.'], '24': ['Day 1', 'Lines. Light. Quiet spaces.'], '25': ['Top view', 'A sphere and a cone from above.'], '26': ['Feliz Navidad', 'A Santa hat on green.'], '27': ['doyin cubes', 'Four cubes, four sizes.'], '28': ['3D shapes: spheres', 'Big one in the middle.'], '29': ['3D shapes: pyramids and prisms', 'Blue, lit from the top.'], '30': ['3D shapes: hemispheres', 'Spheres, cut in half.'], '31': ['Flight ticket', 'Auda City, 2026.'], '32': ['ofc my bag', 'The red backpack, with notes.'], '33': ['Day 81, outline', 'The bag, before colour.'], '34': ['Day 81', 'All you need is love, and a really good bag.'], '35': ['Day 95, outline', 'The table, before colour.'], '36': ['Day 95', '95 days down. Still on the road.'], '37': ['Day 94, outline', 'The delivery man, before the makeup fell.'], '38': ['Day 97, outline', 'The cookie box, before colour.'], '39': ['Day 97', 'One cookie, straight from the box.'], '40': ['Day 96, outline', 'The staircase, before colour.'], '41': ['Day 96', 'Four steps away.'], '42': ['Dancing under the moonlight', 'One long curve, from hand to foot.'], '43': ['baby..', 'Big trousers, small rain.'], '44': ['halima', 'Orange umbrella, orange everything.'], '45': ['Day 63', 'Red hair, gold sunglasses.'], '46': ['Day 87', 'Life’s good.'], '47': ['AFRO', 'Melanin. Heritage. Power.'], '48': ['Toaster', 'Pink, with one slice ready.'], '49': ['Day 98', 'A record, still spinning.'], '50': ['Day 90', 'wdym day 90?!'], '51': ['Day 99', 'Lecture 99/100: geometric precision.'], '52': ['The yellow van', 'Packed and ready to go. One copy sold.'], '53': ['Day 85', 'Happy Valentine’s.'], '54': ['Day 60', 'Cheers x60.'], '55': ['Catch me while you can', 'Very big trainers.'], '56': ['Day 82', 'Walk the talk. Walk it green.'], '57': ['Day 58', 'Dark glasses on red.'], '58': ['Day 100, outline', 'The soldier, before the light.'], '59': ['Tulips', 'Two of them, for the bright side.'], '60': ['Day 100', 'One very big number.'],
      w01: ['Flat lay', 'A cup of tea, from above.'], w02: ['“Eureka! my chest!”', 'And she screamed at the top of her voice…'], w03: ['Falling in love', 'Two balloons, four red trainers.'], w04: ['Fine girl from New York', 'Cream dress, cream bag.'], w05: ['Rain rain go away', 'One dark red umbrella.'], w06: ['Know before you step out.', 'Rain Tracker Lagos.'], w07: ['She’s Makena', 'She’s feeling a dip in energy.'], w08: ['The worried pot', 'Lid on, feelings out.'], w09: ['Revisiting the curve', 'Day 93, looking back at Day 1.'], w10: ['My baby’s sneaker', 'Black, white and well laced.'], w11: ['Keep going', 'Don’t fold.'], w12: ['The pink phone', 'Happy Valentine’s.'], w13: ['Xmas-bizzy', 'The big black pot is ready.'], w14: ['Doyin', 'Low on energy.'], w15: ['The game of chess', 'The pawn finally gets the lead role.'], w16: ['Sisi', 'Orange behind her, not a worry in front.'], w17: ['a lamp.', 'That is all it is.'], w18: ['Sitting it out', 'Big slides, long day.'], w19: ['DND', 'Book, tea, and a clock nobody is looking at.'], w20: ['SS2, marching in song!', 'One red drum.'], w21: ['Standing in-between', 'And it’s kinda pretty.'], w22: ['Feliz Navidad', 'A Santa hat on green.'], w23: ['Bluebox', 'Number 8.'], w24: ['halima', 'Orange umbrella, orange everything.'], w25: ['Look outside', 'An arch, a sun and some sea.'], w26: ['Riding on the clouds', 'With a small rainbow.'], w27: ['Starry things only', 'A crescent moon.'], w28: ['Phone in hand', 'Red nails, blank screen.'], w29: ['Day 52', 'Head in the clouds.'], w30: ['Ocean no call me', 'I still show face.'], w31: ['Faceless Adedoyin', 'Everything but the face.'], w32: ['Day four', 'My orange face.'] },
  },

  afrika: {
    title: 'AFRIKA, OUT LOUD.', accent: 'OUT LOUD.',
    intro: 'Volume one is what Africa sounds like. Volume two is who comes out when the drums start.',
    peel: ['Can a poster make noise?', ['No client, no deadline. A self-made exploration of African culture through dance, music and masquerade.']],
    juice: [
      ['01', 'Vol 1, dance', 'Feet first', 'The sound comes from the ankles, so that is where the picture goes.'],
      ['04', 'Vol 1, sound', 'Beads like stage lights', 'I can’t put audio on a poster. I can overexpose it.'],
      ['08', 'Vol 2, Eyo', 'White on white on white', 'The cloth is the whole point, so nothing is louder than it.'],
      ['09', 'Vol 2, Zangbeto', 'Guardian of the night', 'Nobody remembers a masquerade standing still.'],
    ],
    colours: [['#25221C', 'Stage black', 'So the drum is the only thing with the lights on.', 18], ['#EBE7E5', 'Eyo cloth', 'A whole poster made of it.', 15], ['#F56597', 'Festival pink', 'Dancers and the opening of volume two.', 9], ['#CE3155', 'Egúngún red', 'Velvet, beads, ancestors.', 9], ['#F8EE9F', 'Burnt light', 'What happens when a drum gets too bright.', 6]],
    pips: ['MA / SQ / UER / AD / E. The word is broken over five lines, with four tiny costumes hiding between the letters.', 'Little Eyos in black hats are standing around inside the O of EYO.', 'The dancer on the white poster is one move, four times, dropping down the page.'],
    order: ['cover', '01', '02', '03', '04', '05', '06', '07', '08', '09'], cols: [5, 2],
    caps: { cover: ['Gangan', 'The drum that talks back.'], '01': ['Ankle rattles', 'Hot pink and mostly legs.'], '02': ['Four steps', 'One dancer in raffia, four times.'], '03': ['AFRIKA', 'The dancer who steals the whole volume.'], '04': ['Sekere', 'Shaken, twisted, overexposed.'], '05': ['Djembe', 'Lit like it is about to sing.'], '06': ['Masquerade', 'Volume two walks in, in pink.'], '07': ['Egúngún', 'Spirit of the ancestors, in velvet and beads.'], '08': ['Eyo', 'White on white on white.'], '09': ['Zangbeto', 'Guardian of the night, mid-spin.'], '10': ['In print', 'Djembe, sitting pretty in a magazine.'] },
  },

  'koma-wa-ooo': {
    title: 'KOMA WA OOO', accent: 'OOO',
    intro: 'A food brand for people who like their amala local and their signage modern. Plates from ₦2,200, attitude included.',
    peel: ['“Mama put? Yes, but we’re cooler.”', [
      'That line is on one of the posters and it is basically the brief. Koma takes everyday Lagos food, the buka, the street-side craving, and cleans it up without pretending it came from anywhere else.',
      'So the letters are wide and cheeky, the food is enormous, and the logo goes on the things you would really find in a buka: the plastic chairs, the cooking pots, the broom, the lace tablecloth.']],
    juice: [
      ['08', 'On the road', 'Put it on a danfo', '“Amala ati ewedu wa oooo” and “Of course, there is amala” ride side by side on a yellow bus.', 'Lagos traffic gives you all the reading time you need.'],
      ['12', 'In the shop', 'The plastic chairs', 'The logo is pressed into the back of every chair in the stack.', 'Every buka has these chairs. Only one buka has these chairs.'],
      ['13', 'Soft life', 'Even the lace', 'Somebody’s good tablecloth, with Koma worked into the lace.', 'Branding you find with your elbow.'],
      ['06', 'On the feed', 'Then I drew the semo', '“Semo lovers are welcome at Koma.” The semo and jollof posters swap the photo for flat vector bowls. Same letters, no camera.', 'Ofada photographs like a celebrity. Semo needed an illustrator.'],
    ],
    colours: [['#271C12', 'Bottom of the pot', 'The dark frame round every stamp.', 16], ['#D41710', 'Ata rodo', 'Heat, straight away.', 11], ['#E9D337', 'Danfo yellow', 'The logo, the bus, the mood.', 9], ['#6BEDEC', 'Cold drink blue', 'The one that wakes up the brown food.', 9], ['#E4420C', 'Jollof orange', 'No debate. It is on the poster.', 9]],
    pips: ['Three little strokes rise off the K, like steam off a hot plate.', '“We also sell jolof and shikin” is spelled exactly how you say it.', 'The takeaway bag says “We satisfy local cravings” and the man carrying it is dressed to match.'],
    order: ['cover', '01', '02', '03', '04', '05', '06', '07', '09', '10', '11', '12'], cols: [6, 3],
    caps: { cover: ['Ofada, ₦4000', 'What is it without offals?'], '01': ['Amala, ₦2400', 'With a free Coca-Cola and a bit of shade.'], '02': ['Ewa agoyin, ₦2200', 'Pair this one with agege bread.'], '03': ['No intro needed', 'Ofada on a leaf, on yellow.'], '04': ['Hope you like agege bread', 'It isn’t really a question.'], '05': ['Of course, there is amala', 'Were you worried?'], '06': ['Semo lovers', 'Welcome. We drew you something.'], '07': ['Jolof and shikin', 'For your friend who doesn’t do swallow.'], '08': ['The danfo', 'Free delivery to everyone in traffic.'], '09': ['The front door', 'Modern local food, open late.'], '10': ['The bag', 'We satisfy local cravings.'], '11': ['Pots and brooms', 'A gourd, two pots and a broom, all branded.'], '12': ['The chairs', 'You have sat on one of these.'], '13': ['The lace', 'The good tablecloth is out.'], '14': ['The plate', 'Orisirisi, on enamel, with the logo served last.'], '15': ['The app', 'Splash and welcome. Even the loading screen is spicy.'] },
  },

  'fresh-cookie-lab-packaging': {
    title: 'FRESH COOKIE LAB, PACKAGED.', accent: 'PACKAGED.', heroAr: true,
    intro: 'Packaging for a modern feminine care brand: a PR kit, wipes and a wash.',
    peel: ['A clean, approachable and premium identity.', ['Soft colours, contemporary type and a clear hierarchy, for packaging that feels fresh, trustworthy and warm.']],
    // one chapter per product. grad: opener background, pal: the two colours of its gradient, rows: pictures side by side
    chapters: [
      { title: 'The PR kit', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#FE8665', '#FD4675'], pal: ['#FE8665', '#FD4675'], lead: 'Packaging products in 4 port spaces',
        text: 'A premium PR box that holds four bottles, each in its own fitted compartment.',
        rows: [['06'], ['01', '09', '04'], ['02', '05'], ['03']],
        quote: ['This box was made for the woman who gives everything to everyone and forgets to save something for herself.', 'Printed under the lid'], band: true },
      { title: 'The wipes', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#6FC49D', '#2F8262'], pal: ['#6FC49D', '#FE79B2'], lead: 'One Cookie Wipes',
        text: 'Clean and modern, with soft colours and a minimal layout for daily care.',
        rows: [['07', '08'], ['10', '11'], ['13'], ['12', '14']],
        quote: ['This wipe was made with you in mind, your skin, your routine, and our weather.', 'From the founder’s letter on the back of the pack'] },
      { title: 'The wash', logo: 'fcl-logo.webp', logoAlt: 'The Fresh Cookie Lab', grad: ['#FF7AB1', '#FD4B95'], pal: ['#D3F0E2', '#FF7AB1'], lead: 'The One Cookie Wash',
        text: 'A clean bottle, balanced type and soft floral details that say gentle care.',
        rows: [['15', '19'], ['16', '17'], ['18']],
        quote: ['You are not an afterthought here.', 'Oluchi Anne, founder of The Fresh Cookie Lab, on the back label'] },
    ],
    pips: ['The pattern inside the box is built from the two leaf-shaped Os in the logo.', 'Every bottle has its own colour, so you can tell them apart before you read a word.', 'The flowers change with the product: small and cream on the kit, thin pink lilies on the wipes, full bloom on the wash.'],
    caps: { cover: ['Your First Essential Kit', 'The finished box, closed.'], '01': ['Outer layer', 'The full outside of the box, laid flat.'], '02': ['The unboxing', 'The message is the first thing she sees.'], '03': ['The front edge', 'You’re Worth The Effort.'], '04': ['Product ports', 'Four fitted compartments, each one named.'], '05': ['Outside and inside', 'The closed box next to the fitted tray.'], '06': ['The bottles', 'Sweet Cookie, Sleep Well, Recharge and Sweet Libido.'], '07': ['Wipes, flat artwork', 'Front, back and seals on one sheet.'], '08': ['One Cookie Wipes', 'Front and back of the 10-wipe pack.'], '09': ['Inner layer', 'The message card under the lid and the logo pattern on the base.'], '10': ['The name', 'Tall italic letters with an “All day fresh” seal.'], '11': ['The front panel', 'Benefits in pink, sealed with a pH stamp.'], '12': ['The back', 'Directions, ingredients and barcode, kept easy to read.'], '13': ['In the hand', 'The resealable front, with a clear “Do not flush”.'], '14': ['Made for you', 'A letter from the founder, printed on the mint.'], '15': ['Wash, flat label', 'Founder’s note, front panel and directions.'], '16': ['The base', '150 ml, set in its own mint badge.'], '17': ['Four icons', 'The key points of the product, without a paragraph.'], '18': ['The back label', 'Pink panels over the flowers, so the small text stays readable.'], '19': ['The One Cookie Wash', 'Front and back, in full bloom.'] },
  },

  'naija-nostalgia': {
    title: 'NAIJA NOSTALGIA, PLUGGED IN.', accent: 'PLUGGED IN.', heroAr: true,
    intro: 'Four posters about the small generator. Gone, but you can still hear it.',
    peel: ['“i better pass my nebo”', ['The light goes, somebody shouts, a cord gets pulled, and the whole street finds out who has fuel. This series treats that little machine like a legend.']],
    juice: [
      ['03', 'The words', 'It speaks pidgin', 'Every family had that one person who plugged in the iron.'],
      ['02', 'The texture', 'Grain you can feel', 'Halftone dots over flat colour. Memory is never in high resolution.'],
      ['01', 'The fact sheet', 'A full biography', 'Cause of death: someone forgot to put oil in the petrol tank.'],
    ],
    colours: [['#27123A', 'Blackout', 'The colour of the room after somebody shouts.', 43], ['#CFDF9E', 'Lemon wall', 'Every compound had one painted like this.', 15], ['#3B098C', 'No-light purple', 'The night, but make it a poster.', 14], ['#332123', 'Engine brown', 'Dust, oil and years of service.', 8], ['#1947C7', 'Tank blue', 'The top half everybody recognises.', 4], ['#9A1113', 'Petrol red', 'The keg. Handle with care.', 2]],
    pips: ['The keg on the lemon poster says “Petrol & Oil”. The fact sheet explains what happens when you forget the second one.', 'It is spelled “nebo”, because that is what it sounds like when you are shouting it.', 'The fact sheet lists the legacy as “museum-grade nostalgia and legendary street icon”.'],
    order: ['cover', '01', '02', '03'], cols: [4, 2], galAr: '3/4',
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
    juice: [
      ['01', 'The mark', 'Infinity, but you can sit on it', 'Infinity plus two chairs plus a restore arrow. Add them up and you get the logo.', 'Old becomes new becomes old becomes new. The shape never stops either.'],
      ['02', 'The colours', 'The palette is a chair', 'Wood, orange and rust make the backrest, sand is the seat, olive and ochre are the legs. Six colours, and you could almost sit on them.', 'A row of squares would have been fine. Fine is not the job.'],
      ['03', 'The line', 'Obioma, but furniture', 'An obioma is the tailor who walks the street with a sewing machine on his head, mending clothes at your door.', 'Three words, and every Nigerian knows what Pako does.'],
      ['11', 'The app', '“Got something that needs fixing?”', 'Take a photo, get a free estimate, follow the repair, shop ready-made pieces. Every item in the Transformations tab started as somebody’s “maybe we should just throw it out.”', 'You shouldn’t have to carry a sofa to a shop to find out what it costs.'],
    ],
    colours: [['#2A211B', 'Pako wood', 'The backrest. Holds everything up.'], ['#EB6228', 'Pako orange', 'The one that calls you over.'], ['#7A3420', 'Rust deep', 'Buttons, and anything you should press.'], ['#F2E9D8', 'Pako sand', 'The seat. Everybody else rests on it.'], ['#6E7A4E', 'Pako olive', 'Left leg.'], ['#DDA53B', 'Ochre pop', 'Right leg, slightly more fun.']],
    pips: ['Another poster says “Your next favourite chair dey here.”', 'The demo user in the app is called Hassan, and he has one tired leather seat in progress.', '“From Pako to Polished” is half tree stump, half chair, joined exactly in the middle.'],
    order: ['cover', '03', '04', '05', '06', '07', '08', '12'], cols: [4, 2],
    caps: { cover: ['It has seen things', 'Marriages. Relocations.'], '01': ['The logo sum', 'Infinity plus chairs plus restoration.'], '02': ['The colour chair', 'Six colours, two of them legs.'], '03': ['Obioma, but furniture', 'The tailor explains the carpenter.'], '04': ['It’s not vintage', 'It’s old. Let’s fix it.'], '05': ['Pako by name', 'Never by nature.'], '06': ['Sitting at home doing nothing', 'The chair. Not you.'], '07': ['Without us, with us', 'One sofa, two lives.'], '08': ['From Pako to Polished', 'Half stump, half chair.'], '09': ['Before', 'Mr Bolu’s wardrobe, tired.'], '10': ['After', 'Mr Bolu’s wardrobe, reborn.'], '11': ['The app', 'Estimates, projects and transformations.'], '12': ['The website', '“Your furniture isn’t done yet.”'], '15': ['On the wall', 'The mark, resting on a ledge like it lives there.'], '16': ['The shop', 'Quality furniture, modern living, big sign.'], '17': ['The type', 'Bring it in.'], '18': ['The kerb', 'Everything here still has a future.'], '19': ['The feed', 'Before, after, and a little bit of drama.'] },
  },
};
