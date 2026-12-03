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
 *
 * {name} and {from} are replaced with the names from config.js.
 * ------------------------------------------------------------------ */
window.ADVENT_MESSAGES = [
  {
    day: 1,
    icon: "snowman",
    color: "cream",
    title: "The First Little Door",
    message: [
      "Thirteen doors, thirteen small gifts!",
      "Every morning between now and your birthday there will be a love message waiting for you here.",
      "Here’s day 1: Thank you for asking me to be your girlfriend.",
    ],
  },
  {
    day: 2,
    icon: "holly",
    color: "red",
    title: "Brighter Than Holly",
    message: [
      "Your love is as beautiful as the colour of holly in a sea of snow and lush greenery in a Winter Wonderland.",
    ],
  },
  {
    day: 3,
    icon: "gift",
    color: "cream",
    title: "A Gift With No Wrapping",
    message: [
      "Your love is a gift that keeps on giving every day. Keeping me safe and warm.",
    ],
  },
  {
    day: 4,
    icon: "star",
    color: "green",
    title: "My North Star",
    message: [
      "When everything gets loud and busy, you're the steady light that guides me home.",
    ],
  },
  {
    day: 5,
    icon: "lantern",
    color: "cream",
    title: "A Light in the Window",
    message: [
      "In old villages, people kept a candle burning in the window so anyone out in the cold knew they were welcome. Thank you for always keeping the candle burning in your day. I know there will always be a small corner in your day for me.",
    ],
  },
  {
    day: 6,
    icon: "snowflake",
    color: "green",
    title: "Some Things Come in Pairs",
    message: [
      "Mittens. Two halves of a heart make a whole. Thank you for being my other half.",
    ],
  },
  {
    day: 7,
    icon: "stockings",
    color: "red",
    title: "Hung by the Chimney With Care",
    message: [
      "I can’t wait for us to decorate a space that is just ours.",
    ],
  },
  {
    day: 8,
    icon: "wreath",
    color: "cream",
    title: "Round and Round",
    message: [
      "A wreath has no beginning and no end. Just like my love for you, my sweetheart and best friend.",
    ],
  },
  {
    day: 9,
    icon: "cocoa",
    color: "red",
    title: "Warm Hands, Warm Heart",
    message: [
      "I want to make you your morning coffee, for as many mornings as you'll let me.",
    ],
  },
  {
    day: 10,
    icon: "gingerbread",
    color: "cream",
    title: "Sweet on You",
    message: [
      "You make every day a little sweeter, like fresh cookies from the oven. I can't wait for us to make them together.",
    ],
  },
  {
    day: 11,
    icon: "candyCanes",
    color: "red",
    title: "The Quiet Moments",
    message: [
      "If I could keep just one moment from this year, it would be every evening we share after a long day doing our own thing or together.",
    ],
  },
  {
    day: 12,
    icon: "bell",
    color: "green",
    title: "Ring the Bells",
    message: [
      "Tomorrow the whole village celebrates you. Sleep well, my love. I can't wait to celebrate you.",
    ],
  },
  {
    day: 13,
    icon: "cake",
    color: "green",
    title: "Happy Birthday, {name}!",
    message: [
      "I love you more than words can describe.",
      "Thank you for another year of your kindness, humour and love. My world is better in every way because you're in it.",
      "Make a wish and let's work together to achieve it side by side.",
    ],
    signoff: "Forever yours, Jiayi",
  },
];
