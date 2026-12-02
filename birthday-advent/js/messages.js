/* ------------------------------------------------------------------
 * Birthday Advent — the 13 messages
 *
 * One entry per door, in order. Fields:
 *   day      Door number (1–13). Door 13 is the birthday celebration.
 *   icon     A picture from assets/stickers/ (file name without .webp):
 *            tree, holly, gift, star, candle, snowflake, snowflakeB,
 *            snowflakeC, stockings, wreath, cocoa, gingerbread,
 *            candyCanes, bell, cake, heart, berries, ornamentRed,
 *            ornamentBlue, ornamentGold, ornamentPurple, ornamentTeal,
 *            ornamentPink
 *   color    Door colour: "cream", "red" or "green"
 *   title    Heading inside the gift card
 *   message  Array of paragraphs. A single "\n" inside a paragraph
 *            becomes a line break (useful for poems and lists).
 *   signoff  Optional. Falls back to defaultSignoff in config.js.
 *   song     Optional { title, artist, src }. With `src` (a path to an
 *            audio file, e.g. "audio/day1.mp3") a player is shown;
 *            without it the song is shown as today's suggestion.
 *
 * {name} and {from} are replaced with the names from config.js.
 * ------------------------------------------------------------------ */
window.ADVENT_MESSAGES = [
  {
    day: 1,
    icon: "tree",
    color: "cream",
    title: "The First Little Door",
    message: [
      "Thirteen doors, thirteen small gifts, and one very lucky person writing them.",
      "Every morning between now and your birthday there will be something waiting for you here — a memory, a promise, a reason I love you. Today’s is the simplest one of all: I’m so glad it’s you.",
    ],
    song: { title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin" },
  },
  {
    day: 2,
    icon: "holly",
    color: "red",
    title: "Brighter Than Holly",
    message: [
      "Holly berries are about the brightest thing you can find in a winter garden. They still don’t come close to your laugh.",
      "The real one, I mean — the one that sneaks out before you reach the end of your own joke. I’d walk through any amount of snow to hear it.",
    ],
    song: { title: "Have Yourself a Merry Little Christmas", artist: "Judy Garland" },
  },
  {
    day: 3,
    icon: "gift",
    color: "cream",
    title: "A Gift With No Wrapping",
    message: [
      "This door is a voucher, and it never expires.",
      "Redeemable for: one slow morning\nbreakfast in bed\nyour choice of film\nand absolutely no alarms.",
      "Just tell me which day. I’ll handle the rest.",
    ],
    song: { title: "All I Want for Christmas Is You", artist: "Mariah Carey" },
  },
  {
    day: 4,
    icon: "star",
    color: "green",
    title: "My North Star",
    message: [
      "When everything gets loud and busy, you’re the steady light I find my way home by.",
      "You probably don’t notice you do it. You just keep shining, quietly, like it’s nothing. It isn’t nothing. It’s everything to me.",
    ],
    song: { title: "Christmas (Baby Please Come Home)", artist: "Darlene Love" },
  },
  {
    day: 5,
    icon: "candle",
    color: "cream",
    title: "A Light in the Window",
    message: [
      "In old villages, people kept a candle burning in the window so anyone out in the cold knew they were welcome.",
      "That’s my promise to you. Wherever you’ve been and however long the day was, there will always be a light on for you with me.",
    ],
    song: { title: "Winter Wonderland", artist: "Ella Fitzgerald" },
  },
  {
    day: 6,
    icon: "snowflake",
    color: "green",
    title: "Some Things Come in Pairs",
    message: [
      "Mittens. Snowflakes caught on eyelashes. Two mugs on a windowsill. Us.",
      "Today’s gift is a winter walk: hands held, nowhere to be, and as many detours past the shop windows as you like.",
    ],
    song: { title: "Christmas Time Is Here", artist: "Vince Guaraldi Trio" },
  },
  {
    day: 7,
    icon: "stockings",
    color: "red",
    title: "Hung by the Chimney With Care",
    message: [
      "Things I would tuck into your stocking if they fit:",
      "every sunrise we’ve watched together\nthe smell of the first snow\na full night’s sleep, guaranteed\nand a note that says “you are so loved.”",
      "That last one I can actually deliver. Consider it done.",
    ],
    song: { title: "Santa Baby", artist: "Eartha Kitt" },
  },
  {
    day: 8,
    icon: "wreath",
    color: "cream",
    title: "Round and Round",
    message: [
      "A wreath has no beginning,\nand it hasn’t got an end —\na little like the way I love\nmy sweetheart and best friend.",
      "(I said I’d write you a poem one day. I never said it would be a long one.)",
    ],
    song: { title: "White Christmas", artist: "Bing Crosby" },
  },
  {
    day: 9,
    icon: "cocoa",
    color: "red",
    title: "Warm Hands, Warm Heart",
    message: [
      "Today’s door comes with hot cocoa, extra marshmallows, and a standing promise:",
      "I will make you the first warm drink of every cold morning, for as many winters as you’ll let me.",
    ],
    song: { title: "The Christmas Song", artist: "Nat King Cole" },
  },
  {
    day: 10,
    icon: "gingerbread",
    color: "cream",
    title: "Sweet on You",
    message: [
      "People have called me a bit of a softie lately. That’s entirely your fault.",
      "You make me want to bake things badly, sing along to songs I don’t know the words to, and build entire gingerbread villages just to see you smile. No regrets.",
    ],
    song: { title: "Jingle Bell Rock", artist: "Bobby Helms" },
  },
  {
    day: 11,
    icon: "candyCanes",
    color: "red",
    title: "The Quiet Moments",
    message: [
      "If I could keep just one moment from this year, I don’t think it would be a big one.",
      "It would be a quiet one: you, half asleep, telling me about your day while the kettle boils. Those are the moments I’d wrap up and keep forever.",
    ],
    song: { title: "Rockin’ Around the Christmas Tree", artist: "Brenda Lee" },
  },
  {
    day: 12,
    icon: "bell",
    color: "green",
    title: "Ring the Bells",
    message: [
      "Tomorrow is your day.",
      "Tonight, the whole village is practising: the bells are being polished, the candles counted, the snow arranged just so. Sleep well, birthday person. The best door is the last one.",
    ],
    song: { title: "It’s Beginning to Look a Lot Like Christmas", artist: "Michael Bublé" },
  },
  {
    day: 13,
    icon: "cake",
    color: "green",
    title: "Happy Birthday, {name}!",
    message: [
      "Thirteen days of little doors, and every one of them was leading here — to you.",
      "Thank you for another year of your kindness, your stubbornness, your terrible puns and your beautiful heart. The world is warmer because you’re in it, and my world most of all.",
      "Make a wish. I’ll spend the year helping it come true.",
    ],
    signoff: "Forever yours, {from}",
    song: { title: "Happy Birthday", artist: "sung by {from}, live and slightly off-key" },
  },
];
