/* Grumbleflake's Frozen Christmas — content bank v4
   Picture specs in options: "3x⭐" (count), "big:⛄", "small:⛄", "col:green" (colour swatch), "yes"/"no", any emoji, or text.
   vocab: [word, emoji, plural, definition, d1, d2]   (d1/d2 only for grades 5-6; others draw distractors from the pool)
   listen: [sentence, question|null, correct, d1, d2]
   spell: [WORD, emoji, short sentence]
   qa (1.º sleigh): [question, picture, correct, d1, d2?]
   gram: [sentence with {answer}, d1, d2]
   boss: [question, correct, d1, d2, picture?] */
const BANK={
1:{
 vocab:[["bell","🔔"],["star","⭐"],["tree","🎄"],["present","🎁"],["snowman","⛄"],["Santa","🎅"],["reindeer","🦌"],["elf","🧝"],["teddy","🧸"],["ball","⚽"],["doll","🪆"],["robot","🤖"],["car","🚗"],["train","🚂"],["kite","🪁"],["bike","🚲"],["socks","🧦",1],["cake","🎂"],["milk","🥛"],["sweets","🍬",1],["candle","🕯️"],["boots","🥾",1]],
 listen:[
  ["Three stars.",null,"3x⭐","2x⭐","3x🔔"],
  ["A big snowman.",null,"big:⛄","small:⛄","big:🎄"],
  ["Two presents.",null,"2x🎁","4x🎁","2x⭐"],
  ["A small teddy.",null,"small:🧸","big:🧸","small:🤖"],
  ["Four bells.",null,"4x🔔","5x🔔","4x⚽"],
  ["A red apple.",null,"🍎","🍏","🍊"],
  ["Santa has got a white beard.",null,"🎅","🧝","⛄"],
  ["A brown reindeer.",null,"🦌","🐶","🧸"],
  ["Five candles.",null,"5x🕯️","3x🕯️","5x⭐"],
  ["I like cake!",null,"🎂","🥛","🍊"],
  ["Clap your hands!",null,"👏","🤸","😴"],
  ["A blue car.",null,"🚙","🚗","🚲"],
  ["Six stars.",null,"6x⭐","5x⭐","6x🔔"],
  ["It's a train.",null,"🚂","🚗","🚲"],
  ["Milk, please.",null,"🥛","🎂","🍬"]],
 spell:[["RED","🔴","Santa's coat is red."],["HAT","🎩","Put on your hat."],["BELL","🔔","Ding, dong! It's a bell."],["STAR","⭐","A star on the tree."],["TREE","🎄","A big Christmas tree."],["SNOW","❄️","Look at the snow!"],["SOCK","🧦","A long red sock."],["CAKE","🎂","Yummy! A cake!"],["DOLL","🪆","A doll for my sister."],["BALL","⚽","Kick the ball!"],["TOY","🧸","A toy for you."],["TEN","🔟","Count to ten."],["ELF","🧝","A happy elf."],["SANTA","🎅","Ho, ho, ho! It's Santa."],["BIKE","🚲","A new bike!"]],
 qa:[
  ["What colour is the tree?","🎄","col:green","col:red","col:blue"],
  ["How many presents?","4x🎁","4","3","5"],
  ["Is it a star?","🔔","no","yes"],
  ["Is it a snowman?","⛄","yes","no"],
  ["Where's the teddy?","","🧸","🪆","⚽"],
  ["Touch Santa!","","🎅","🧝","⛄"],
  ["Is Santa's hat red?","🎅","yes","no"],
  ["How many reindeer?","2x🦌","2","4","6"],
  ["What colour is snow?","❄️","col:white","col:black","col:pink"],
  ["Find the big present!","","big:🎁","small:🎁"],
  ["Is it cold?","⛄","yes","no"],
  ["How old is the elf? Count the candles.","7x🕯️","7","6","10"],
  ["What colour is the star?","⭐","col:yellow","col:green","col:blue"],
  ["How many bells?","3x🔔","3","2","5"],
  ["Is it a cake?","🍬","no","yes"]],
 boss:[
  ["Touch the animal.","🦌","🎁","⭐"],["Which one is cold?","⛄","☀️","🔥"],["Which one can you eat?","🎂","🧦","🔔"],["Which one is a toy?","🤖","🎄","🥕"],["What's on the tree?","⭐","👟","🐟"],["Who helps Santa?","🧝","🐟","🚗"],["Count the bells.","5","4","6","5x🔔"],["Which one is white?","⛄","🍊","🎄"],["Touch the hat.","🎩","🧦","🥾"],["Which one is big?","big:⭐","small:⭐","small:🔔"],["Touch the elf.","🧝","🎅","⛄"],["Which one goes ding, dong?","🔔","⚽","🎂"],["Touch the sweets.","🍬","🍊","🥛"],["Touch number eight.","8","3","6"],["Which one can fly?","🐦","🐶","🐱"]]
},
2:{
 vocab:[["candle","🕯️"],["card","💌"],["angel","👼"],["scarf","🧣"],["gloves","🧤",1],["coat","🧥"],["boots","🥾",1],["cake","🍰"],["chocolate","🍫",2],["apple","🍎"],["carrot","🥕"],["train","🚂"],["kite","🪁"],["teddy","🧸"],["robot","🤖"],["house","🏠"],["window","🪟"],["bird","🐦"],["dog","🐶"],["cat","🐱"]],
 listen:[
  ["Nineteen.",null,"19","9","90"],
  ["I like chocolate.",null,"🍫","🍎","🥕"],
  ["A big brown teddy.",null,"big:🧸","small:🧸","big:🐶"],
  ["Twelve.",null,"12","20","2"],
  ["My hat is blue.",null,"🧢","🎩","👒"],
  ["There are two dogs.",null,"2x🐶","2x🐱","3x🐶"],
  ["I've got a kite.",null,"🪁","🚲","⚽"],
  ["Fifteen.",null,"15","50","5"],
  ["Put on your gloves!",null,"🧤","🧣","🧦"],
  ["It's an angel.",null,"👼","🎅","🧝"],
  ["I can see three birds.",null,"3x🐦","3x🐶","2x🐦"],
  ["Let's eat an apple.",null,"🍎","🥕","🍰"],
  ["Twenty.",null,"20","12","2"],
  ["Open the window!",null,"🪟","🚪","🏠"],
  ["A small black cat.",null,"small:🐈‍⬛","big:🐈‍⬛","small:🐶"]],
 spell:[["SNOW","❄️","I love snow!"],["COAT","🧥","Put on your coat."],["BOOTS","🥾","My new boots."],["CAKE","🍰","A chocolate cake."],["KITE","🪁","Fly the kite!"],["BIKE","🚲","Ride your bike."],["DOLL","🪆","A pretty doll."],["CARD","💌","A Christmas card."],["SCARF","🧣","A long scarf."],["SANTA","🎅","Santa has got a sack."],["TREE","🎄","A green tree."],["STAR","⭐","A gold star."],["BEAR","🧸","A teddy bear."],["MILK","🥛","A glass of milk."],["CAT","🐱","The cat is sleeping."]],
 gram:[["I {have} got a new bike.","has","am"],["There {is} a star on the tree.","are","am"],["Santa {has} got a big sack.","have","is"],["{Can} you see the snow?","Is","Are"],["The presents {are} under the tree.","is","am"],["I {like} chocolate cake!","likes","liking"],["{How} many stars can you see?","What","Who"],["This {is} my teddy.","are","am"],["{Look} at the snowman!","Looks","Looking"],["We {are} happy at Christmas.","is","am"],["She {can} ride a bike.","cans","is"],["I {don't} like carrots.","doesn't","not"],["{Where} is the cat? It's in the box.","Who","What"],["These {are} my socks.","is","am"],["He {is} my brother.","are","am"]],
 boss:[["Santa lives at the North ...","Pole","Sea","Park"],["How many days are there in a week?","seven","five","ten"],["Which one is cold?","ice","fire","sun"],["What do we put on the Christmas tree?","lights","shoes","fish"],["What does a snowman have for a nose?","a carrot","a banana","an egg"],["What colour is Santa's coat?","red","blue","green"],["Which one is a toy?","a kite","a cake","a coat"],["What do you wear on your hands?","gloves","socks","boots"],["How do you wish someone a happy Christmas?","Merry Christmas!","Happy birthday!","Good night!"],["Which animal pulls Santa's sleigh?","a reindeer","a cat","a fish"],["What number comes after nineteen?","twenty","eighteen","twelve"],["Which one can you eat?","chocolate","a candle","a card"],["What's the opposite of big?","small","old","long"],["Where do you usually sleep at night?","in bed","in the bath","in the fridge"],["What colour is snow?","white","black","pink"]]
},
3:{
 vocab:[["snowflake","❄️"],["sledge","🛷"],["candle","🕯️"],["biscuit","🍪"],["present","🎁"],["angel","👼"],["skates","⛸️",1],["gloves","🧤",1],["scarf","🧣"],["jacket","🧥"],["mouse","🐭"],["lizard","🦎"],["sheep","🐑"],["duck","🦆"],["pineapple","🍍"],["lemon","🍋"],["guitar","🎸"],["piano","🎹"],["camera","📷"],["watch","⌚"]],
 listen:[
  ["The cat is under the table.","Where's the cat?","under the table","on the table","next to the table"],
  ["Today is Monday. Tomorrow is Tuesday.","What day is it today?","Monday","Tuesday","Sunday"],
  ["My sister has got long brown hair.","What's her hair like?","long and brown","short and brown","long and black"],
  ["Lucy says: “I can ride a bike, but I can't swim.”","What can't Lucy do?","swim","ride a bike","run"],
  ["There are eight presents under the tree.","How many presents are there?","eight","eighteen","six"],
  ["Grandma is in the kitchen. She's making a cake.","Where is Grandma?","in the kitchen","in the garden","in the bedroom"],
  ["It's snowing! Put on your hat and scarf.","What's the weather like?","It's snowing.","It's sunny.","It's windy."],
  ["Tom is eight. His brother Sam is ten.","How old is Sam?","ten","eight","eighteen"],
  ["The star on the tree is big and yellow.","What colour is the star?","yellow","white","red"],
  ["Hi, I'm Emma. I've got three robots and a computer game.","How many robots has Emma got?","three","two","four"],
  ["We're watching TV in the living room.","Where are they?","in the living room","in the kitchen","in the bathroom"],
  ["Hi, I'm Sara. My favourite food is chicken and chips.","What's Sara's favourite food?","chicken and chips","fish and chips","pizza"],
  ["The dog is behind the sofa.","Where's the dog?","behind the sofa","on the sofa","in front of the sofa"],
  ["Look! The children are throwing snowballs.","What are the children doing?","throwing snowballs","making a snowman","skating"],
  ["I want a guitar for Christmas.","What does she want?","a guitar","a piano","a drum"]],
 spell:[["SCARF","🧣","A warm scarf."],["CANDLE","🕯️","Light the candle."],["SNOWMAN","⛄","Let's make a snowman!"],["WINTER","❄️","It's cold in winter."],["PARTY","🎉","A Christmas party."],["SLEDGE","🛷","Ride the sledge down the hill."],["GLOVES","🧤","My gloves are warm."],["JACKET","🧥","A red jacket."],["PRESENT","🎁","A present for you."],["ANGEL","👼","An angel on the tree."],["KITCHEN","🍳","Mum is in the kitchen."],["GUITAR","🎸","I play the guitar."],["MONKEY","🐒","A funny monkey."],["LEMON","🍋","A yellow lemon."],["BISCUIT","🍪","A chocolate biscuit."]],
 gram:[["He {has} got a red hat.","have","is"],["The star is {on} the tree.","at","of"],["{Do} you like Christmas cake?","Does","Are"],["There {are} three bells.","is","am"],["Look! I {can} skate on the ice!","am","does"],["She {doesn't} like snow.","don't","isn't"],["The children {are} playing in the snow.","is","am"],["{Whose} hat is this? It's Tom's.","Who","Where"],["We {have} got a big Christmas tree.","has","is"],["My brother {is} reading a book.","are","am"],["{What} are you doing? I'm drawing.","Where","Who"],["I {am} wearing my new gloves.","is","are"],["Can you {see} the moon?","sees","seeing"],["{There are} two cats in the garden.","There is","It are"],["Santa {likes} biscuits and milk.","like","liking"]],
 boss:[["What's the weather like?","It's snowing.","It's sunny.","It's hot.","🌨️"],["Christmas Day is in ...","December","July","March"],["Santa has got a long white ...","beard","nose","tail","🎅"],["Which one is the odd one out?","carrot","hat","scarf"],["Where do reindeer live?","in cold places","in the sea","in the desert","🦌"],["How many legs has a spider got?","eight","six","four","🕷️"],["What day comes after Friday?","Saturday","Sunday","Thursday"],["Which room do we usually cook in?","in the kitchen","in the bedroom","in the bathroom"],["What do you wear on your feet in the snow?","boots","gloves","a scarf"],["Which one is a fruit?","a pineapple","an onion","a potato"],["What's the opposite of cold?","hot","wet","old"],["Which one can you play?","the guitar","the lamp","the table"],["How do you spell snow?","S-N-O-W","S-N-O","S-O-W-N"],["Who has got a sleigh?","Santa","the dog","Grandma"],["Someone gives you a present. What do you say?","Thank you!","Sorry!","Goodbye!"]]
},
4:{
 vocab:[["fireworks","🎆",1],["grapes","🍇",1],["crown","👑"],["camel","🐪"],["skates","⛸️",1],["mountain","🏔️"],["ice","🧊",2],["ticket","🎟️"],["map","🗺️"],["parrot","🦜"],["dolphin","🐬"],["whale","🐳"],["cheese","🧀",2],["soup","🍲",2],["bat","🦇"],["tooth","🦷"],["sandwich","🥪"],["island","🏝️"],["helmet","⛑️"],["bottle","🍼"]],
 listen:[
  ["It's half past seven. Let's go!","What time is it?","7:30","8:30","7:15"],
  ["She's wearing a green jumper and a grey scarf.","What colour is her jumper?","green","grey","blue"],
  ["Hi, I'm Lucy. My birthday is on the third of January.","When is Lucy's birthday?","in January","in June","in July"],
  ["Yesterday it rained, but today it's snowing.","What's the weather like today?","It's snowing.","It's raining.","It's sunny."],
  ["We went to the mountains last weekend.","Where did they go?","to the mountains","to the beach","to the zoo"],
  ["The parade starts at quarter past six.","When does the parade start?","6:15","6:45","5:15"],
  ["Ben is taller than Sam, but Sam is older.","Who is older?","Sam","Ben","both"],
  ["I had soup and a cheese sandwich for lunch.","What did she have for lunch?","soup and a sandwich","pizza and salad","fish and chips"],
  ["Three Kings' Day is on the sixth of January.","When is Three Kings' Day?","6th January","25th December","1st January"],
  ["Don't forget your skates! We're going to the ice rink.","Where are they going?","to the ice rink","to the pool","to the park"],
  ["There were twelve grapes on the plate.","How many grapes were there?","twelve","twenty","two"],
  ["Mum is in the kitchen. She's cooking dinner.","What is Mum doing?","cooking dinner","washing the car","reading"],
  ["The dolphin swam quickly to the boat.","How did the dolphin swim?","quickly","slowly","badly"],
  ["We must wear a helmet when we ski.","What must they wear?","a helmet","a crown","a scarf"],
  ["It's the first day of winter. It's very cold.","Which season is it?","winter","summer","spring"]],
 spell:[["CAMEL","🐪","The Three Kings ride camels."],["CROWN","👑","A gold crown."],["GRAPES","🍇","Twelve grapes at midnight."],["JANUARY","📅","The first month is January."],["SNOWBALL","☃️","Throw a snowball!"],["MOUNTAIN","🏔️","A very high mountain."],["SKATES","⛸️","My new skates."],["TICKET","🎟️","A ticket for the cinema."],["ISLAND","🏝️","A small island."],["DOLPHIN","🐬","A clever dolphin."],["BOTTLE","🍼","A bottle of water."],["CHEESE","🧀","A cheese sandwich."],["PARROT","🦜","A green parrot."],["FIREWORKS","🎆","Fireworks at New Year."],["HELMET","⛑️","Wear a helmet."]],
 gram:[["Look! The children {are} building a snowman.","is","do"],["Winter is {colder} than summer.","cold","coldest"],["My grandma {makes} a cake every Christmas.","make","making"],["Yesterday it {was} very cold.","is","were"],["We {went} to the park last Sunday.","go","goed"],["This is the {biggest} tree in the town.","bigger","big"],["You {must} wear a coat. It's freezing!","musts","to must"],["{Did} you see the fireworks?","Were","Was"],["She sings {beautifully}.","beautiful","beauty"],["I {didn't} go to school yesterday.","don't","wasn't"],["There {weren't} any grapes left.","wasn't","isn't"],["Santa is {faster} than the snowman.","fast","fastest"],["We {were} at home on Christmas Day.","was","is"],["He {bought} a present for his mum.","buyed","buy"],["What {did} you have for dinner last night?","do","does"]],
 boss:[["In Spain, we eat twelve ... on New Year's Eve.","grapes","apples","sweets","🍇"],["In the Christmas story, the Three Kings ride ...","camels","elephants","bikes","👑"],["Which month comes after December?","January","November","February"],["What's the opposite of hot?","cold","warm","sunny"],["When is Christmas Eve?","24th December","25th December","31st December"],["Which is the biggest?","a whale","a dolphin","a parrot"],["What do you wear on your feet when you go ice skating?","skates","gloves","a crown"],["What's the past of go?","went","goed","going"],["Which one can fly?","a bat","a camel","a whale"],["How many months are there in a year?","twelve","ten","thirty"],["What do the Three Kings wear on their heads?","crowns","helmets","scarves"],["What's the weather like when there's lots of snow?","snowy","sunny","hot"],["Which one is a vegetable?","a carrot","a grape","cheese"],["Where can you see dolphins?","in the sea","in the mountains","in the desert"],["Which one is frozen water?","ice","soup","tea"]]
},
5:{
 vocab:[["present","🎁",0,"You wrap it and give it to someone.","candle","chimney"],["stocking","🧦",0,"You hang it by the fireplace for presents.","sledge","wreath"],["chimney","🏠",0,"Santa comes down it.","window","stairs"],["fireworks","🎆",1,"Bright lights in the sky that go BANG!","stars","candles"],["gingerbread","🍪",0,"A biscuit shaped like a little man.","pancake","sandwich"],["turkey","🦃",0,"A big bird for Christmas dinner.","parrot","penguin"],["carol","🎶",0,"A song we sing at Christmas.","card","candle"],["wreath","🌿",0,"A ring of green leaves on the door.","necklace","nest"],["gloves","🧤",1,"You wear them on your hands.","boots","belts"],["December","📅",0,"The month after November.","October","January"],["ice","🧊",0,"Frozen water.","steam","rain"],["sledge","🛷",0,"You ride it down a snowy hill.","sleigh","swing"],["elf","🧝",0,"A little helper who makes toys with Santa.","giant","pirate"],["camera","📷",0,"You use it to take photos.","clock","kettle"],["late","⏰",0,"The opposite of early.","fast","first"]],
 listen:[
  ["Last Christmas we went to my grandparents' house.","Where did they go?","to her grandparents' house","to the beach","to the cinema"],
  ["Tom is going to buy a scarf for his mum.","What is Tom going to buy?","a scarf","a hat","a jumper"],
  ["The party starts at quarter to six.","When does the party start?","5:45","6:15","6:45"],
  ["Emma wrote a letter to the Three Kings and asked for a guitar.","What did Emma ask for?","a guitar","a letter","a piano"],
  ["The biggest present is under the tree, next to the door.","Where is the biggest present?","under the tree","on the table","in the garden"],
  ["We're going to go skiing on the second of January.","When are they going skiing?","2nd January","22nd January","2nd June"],
  ["Sara's brother broke his arm when he was skating.","What happened to Sara's brother?","He broke his arm.","He lost his skates.","He won a race."],
  ["It was the coldest day of the year, so we stayed at home.","Why did they stay at home?","It was very cold.","It was raining.","They were ill."],
  ["Grandpa always tells funny stories after dinner.","When does Grandpa tell stories?","after dinner","before lunch","at breakfast"],
  ["We need eggs, flour and sugar to make the cake.","What do they need for the cake?","eggs, flour and sugar","eggs, milk and cheese","flour, rice and sugar"],
  ["Lucy finished the race first, and Ben was second.","Who won the race?","Lucy","Ben","nobody"],
  ["There's a carol concert in the school hall on Friday evening.","Where is the concert?","in the school hall","in the church","in the park"],
  ["Lucy says: “I'm going to wear my new boots because it's going to snow.”","Why is Lucy going to wear boots?","It's going to snow.","They're new.","It's hot."],
  ["The shop opens at nine in the morning and closes at half past eight in the evening.","When does the shop close?","8:30 p.m.","9:00 a.m.","9:30 p.m."],
  ["My aunt lives in London, so we're going to fly there.","How are they going to travel?","by plane","by train","by car"]],
 spell:[["DECEMBER","📅","Christmas is in December."],["CHIMNEY","🏠","Santa comes down the chimney."],["STOCKING","🧦","Hang up your stocking."],["FIREPLACE","🔥","Sit by the fireplace."],["GINGERBREAD","🍪","Gingerbread biscuits smell lovely."],["TURKEY","🦃","Turkey for Christmas dinner."],["WREATH","🌿","A wreath on the door."],["SLEDGE","🛷","Pull the sledge up the hill."],["HOLIDAY","🏖️","The Christmas holiday."],["CHRISTMAS","🎄","Merry Christmas!"],["JANUARY","🗓️","January is the first month of the year."],["REINDEER","🦌","Santa's reindeer can fly."],["SNOWFLAKE","❄️","Every snowflake is different."],["CAROL","🎶","We sing a carol."],["BLANKET","🛏️","A warm blanket."]],
 gram:[["Last year we {built} a huge snowman.","build","builded"],["This is the {tallest} tree in the town.","taller","tall"],["Tomorrow I'm going {to} visit my cousins.","for","at"],["Did you {wrap} the presents?","wrapped","wraps"],["She {cooked} the turkey two hours ago.","cooks","cooking"],["I'm {going to} make a snowman.","go to","went to"],["We {were} watching TV when it started to snow.","was","are"],["He {gave} me a lovely scarf.","gived","give"],["This is the {best} Christmas ever!","better","good"],["It's {more exciting} than a normal day.","most exciting","excitinger"],["They {didn't} open the presents last night.","don't","weren't"],["How {much} sugar do we need?","many","lot"],["You {should} wear gloves. It's freezing!","shoulds","to should"],["We {have to} get up early tomorrow.","has to","having to"],["I {was} sleeping when Santa came.","were","am"]],
 boss:[["I'm white and cold. I've got a carrot nose. What am I?","a snowman","a reindeer","an elf"],["I've got four legs and I fly on Christmas Eve. What am I?","a reindeer","a camel","a penguin"],["You hang me on the door. I'm round and green. What am I?","a wreath","a bell","a star"],["I've got twelve months. What am I?","a year","a week","a day"],["What do people say at midnight on New Year's Eve?","Happy New Year!","Happy birthday!","Merry Christmas!"],["What's the past of buy?","bought","brought","broke"],["Where is it the coldest?","the North Pole","Spain","Egypt"],["What do British children leave for Santa?","a mince pie","a pizza","a sandwich"],["Which one is a winter sport?","skiing","surfing","swimming"],["How many days are there in December?","thirty-one","thirty","twenty-eight"],["What comes before Christmas Day?","Christmas Eve","Boxing Day","New Year's Day"],["What's the opposite of first?","last","second","early"],["Which one is NOT a Christmas decoration?","a spoon","a star","a bell"],["Your friend offers you hot chocolate. You want some. What do you say?","Yes, please!","Yes, I do.","No, thanks."],["Which season is it in December in Spain?","winter","summer","spring"]]
},
6:{
 vocab:[["tinsel","✨",0,"Long, shiny decorations for the tree.","ribbon","wool"],["sledge","🛷",0,"Children slide down snowy hills on it.","sleigh","swing"],["carol","🎶",0,"Choirs sing it in the street at Christmas.","card","candle"],["chimney","🏠",0,"Smoke goes up it from the fireplace.","ceiling","cupboard"],["New Year's Eve","🎆",0,"The last night of the year.","Boxing Day","Christmas Eve"],["cracker","🎉",0,"You pull it and it goes BANG!","candle","carol"],["wrapping paper","🎁",0,"Paper for presents.","newspaper","toilet paper"],["turkey","🦃",0,"Many British families roast it for Christmas lunch.","parrot","eagle"],["fog","🌫️",0,"It's white, and you can't see very far.","storm","ice"],["resolution","📝",0,"A promise for the new year.","invitation","competition"],["gloves","🧤",1,"Warm things for your hands.","scarves","belts"],["wreath","🌿",0,"People hang this circle of holly on their front door.","necklace","nest"],["ice","🧊",0,"It makes the pavement slippery in winter.","dust","fire"],["January","📅",0,"The month after December.","November","February"],["candy cane","🍬",0,"It's made of sugar, and it's red and white.","gingerbread","snowball"]],
 listen:[
  ["The shop closes at twenty past eight.","What time does the shop close?","8:20","8:40","2:08"],
  ["We've already decorated the tree, but we haven't wrapped the presents yet.","What do they still have to do?","wrap the presents","decorate the tree","buy a tree"],
  ["If it snows tomorrow, we'll go sledging. If it doesn't, we'll go to the cinema.","It isn't going to snow tomorrow. Where will they go?","to the cinema","sledging","to the park"],
  ["Emma has never seen snow, but her brother saw it last year in Andorra.","Who has seen snow?","her brother","Emma","nobody"],
  ["The parade starts on the fifth of January at half past six.","When does the parade start?","5th Jan, 6:30","6th Jan, 5:30","5th Jan, 7:30"],
  ["Emma was making biscuits when Grandpa arrived.","What was Emma doing when Grandpa arrived?","making biscuits","eating biscuits","sleeping"],
  ["Lucy says: “This scarf is made of wool. It was a present from my aunt.”","Who gave Lucy the scarf?","her aunt","her uncle","her cousin"],
  ["We might go skiing in February, but we aren't sure.","Are they going skiing?","maybe","yes, definitely","no, never"],
  ["Tom's the tallest in his family, but his sister is faster than him.","Who is faster?","his sister","Tom","his dad"],
  ["You should wear a coat. It's going to be very cold tonight.","What's the advice?","wear a coat","stay at home","go to bed early"],
  ["I think I left my phone on the bus.","Where is the phone most likely to be?","on the bus","at home","at school"],
  ["We watched the fireworks from our balcony.","Where did they watch the fireworks?","from their balcony","from the beach","on TV"],
  ["If you're not busy on Saturday, come to my party!","What day is the party?","Saturday","Sunday","Friday"],
  ["The museum is closed on Mondays, so let's go on Tuesday.","When will they go?","on Tuesday","on Monday","on Sunday"],
  ["Sara says: “My brother loves turkey, but I prefer fish.”","What does Sara prefer?","fish","turkey","chicken"]],
 spell:[["JANUARY","📅","The new year starts in January."],["FEBRUARY","🗓️","February is a short month."],["SLEDGE","🛷","We raced down the hill on a sledge."],["CHIMNEY","🏠","Smoke comes out of the chimney."],["WEATHER","🌨️","The weather is freezing today."],["BISCUIT","🍪","Would you like a biscuit?"],["HOLIDAY","🏖️","We're on holiday until January."],["SNOWBALL","☃️","He threw a snowball at me!"],["REINDEER","🦌","The reindeer pulled the sleigh."],["FIREWORKS","🎆","The fireworks were amazing."],["MIDNIGHT","🕛","We eat grapes at midnight."],["CELEBRATE","🎉","Let's celebrate together!"],["MOUNTAIN","🏔️","We climbed the mountain."],["FAVOURITE","⭐","Christmas is my favourite holiday."],["BEAUTIFUL","🌟","What a beautiful tree!"]],
 gram:[["I {have} never eaten turkey.","has","am"],["Have you {ever} built an igloo?","ago","last"],["We haven't opened the presents {yet}.","already","ever"],["She has {already} written her letter.","yet","ever"],["Next year I {will} learn to ski.","am","did"],["If it snows, we {will} make a snowman.","would","are"],["It {might} snow tonight. I'm not sure.","must","can't"],["I {was} reading when the lights went out.","were","am"],["This is the {most beautiful} tree I've ever seen.","beautifulest","more beautiful"],["My scarf is made {of} wool.","at","to"],["It's cold today, {isn't} it?","is","doesn't"],["The elf {who} makes toys is very small.","which","where"],["How {many} presents did you get?","much","long"],["We {went} to the mountains last winter.","go","gone"],["I'm {going to} visit my cousins tomorrow.","go to","went to"]],
 boss:[["What do British children hang up on Christmas Eve?","a stocking","a shoe","a hat"],["When is Three Kings' Day in Spain?","on the 6th of January","on the 25th of December","on the 1st of January"],["What's the past of bring?","brought","bought","broke"],["Which is the odd one out?","sunbathing","skiing","sledging"],["Which sentence is correct?","I've just finished.","I've just finish.","I just have finished."],["In Spain, people eat twelve ... at midnight.","grapes","sweets","olives"],["What's the opposite of freezing?","boiling","windy","foggy"],["Your friend says: “Thank you for the present!” What do you say?","You're welcome!","Yes, please!","Me too!"],["Which word rhymes with snow?","go","now","cow"],["Which sentence is correct?","I've lived here since 2020.","I've lived here for 2020.","I live here since 2020."],["What's the past of fly?","flew","flied","flown"],["It might snow. What does that mean?","Maybe it will snow.","It will definitely snow.","It never snows."],["Which word means very cold?","freezing","boiling","cloudy"],["What do you call the 26th of December in the UK?","Boxing Day","New Year's Day","Christmas Eve"],["What is the 31st of December called?","New Year's Eve","Christmas Eve","Boxing Day"]]
}};

/* character lines: [key, text]. Villain text may include ElevenLabs v4 audio tags in [brackets]; tags are removed for display. */
const PIP={
 intro:"Oh no! Grumbleflake froze all the presents! Class, please help me! Let's answer in English and save Christmas!",
 ok:["Yes! That's right!","Brilliant!","Wow, you're so clever!","Great job, team!","You got it!","Fantastic!","Super!","Amazing!"],
 no:["Oh no! Never mind. Let's try the next one!","Good try! Don't worry!","Don't worry! We can do it!"],
 how:{slope:"Move me left and right. Go through the right gate!",village:"Listen carefully. Then throw a snowball at the right window!",cave:"Listen to the word. Then break the ice in the right order!",sky:"Fly the sleigh and catch the right balloon!",castle:"This is it! Answer the questions and throw snowballs at Grumbleflake!"},
 teams:{Elves:"Elves, it's your turn!",Reindeer:"Reindeer, it's your turn!",Snowmen:"Snowmen, it's your turn!",Penguins:"Penguins, it's your turn!"},
 go:"Ready? Let's go!",free:"Hooray! We saved a present!",win:"We did it! Christmas is saved!",end:"Yes! Merry Christmas, Grumbleflake!",retry:"Brrr! That was close. Let's try again!",whee:"Wheee!",rescue:"Let's do a rescue round together. I'll help you!"};
const VIL={
 intro:"[mischievously] Brrr-ha-ha-ha! I am Grumbleflake! [laughs] I froze ALL the presents. Christmas is MINE!",
 map:["[sarcastic] Oh, look. A little penguin and his little friends. [laughs] You will NEVER get to my castle!","Brrr! It's so cold here. Go home and have some hot chocolate!","[whispers] My ice is very, very strong... [excited] and you are very, very small!"],
 taunt:["Brrr! This one is too hard for you!","[mischievously] Quick, quick, quick! The ice is coming!","I don't like English. And English doesn't like YOU! [laughs]","Hmm... is it this one? Or that one? [laughs] I'm not telling!","Don't listen to the penguin! Listen to ME!"],
 ouch:["[shouting] Ow, ow, OW! That was the right answer!","Nooo! Not English! I HATE English!","[gasps] My beautiful ice! It's melting!","[groans] That's not fair! You are too good!","Brrr... I'm getting warm. I don't like it!"],
 laugh:["[laughs] Wrong, wrong, wrong! I LOVE wrong answers!","[giggles] Brrr-illiant! More ice for me!","Oh dear, oh dear. [mischievously] Try again, little snowballs!"],
 boss:"Welcome to my castle! [laughs] Nobody beats Grumbleflake!",
 hp2:"Wait, wait! Can we talk about this?",hp1:"[nervous] Brrr... one more, and I'm a puddle!",
 hit:"[laughs] Ha! Take that! Brrr!",
 defeat:"[sighs] Okay, okay... you win. You are very good at English.",
 end:"[sad] I'm sorry, friends. I was cold... and I was alone. [hopeful] Can I have Christmas with you? Please?"};
