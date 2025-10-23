var generateBtn = document.getElementById("generate");
var quote = document.getElementById("quote");

var quotes = [
    `“Be yourself; everyone else is already taken.”
    <br>― Oscar Wilde`,
    `I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”
    <br>― Marilyn Monroe`,
    `“So many books, so little time.”
    <br>― Frank Zappa`,
    `“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”
    <br>― Albert Einstein`,
    `“A room without books is like a body without a soul.”
    <br>― Marcus Tullius Cicero`,
    `“You only live once, but if you do it right, once is enough.”
    <br>― Mae West`,
    `“Be the change that you wish to see in the world.”
    <br>― Mahatma Gandhi`
];

var lastIndex = -1;
function generateQuote() {
    do {
       var randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex);
    lastIndex = randomIndex;
    quote.innerHTML = quotes[randomIndex];
}
