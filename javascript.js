const quotes = [
  "I think, therefore I am. - Rene Descartes",
  "Knowledge is power. - Sir Francis Bacon",
  "To be or not to be. - William Shakespeare",
  "I have not failed. I've just found 10,000 ways that won't work. - Thomas Edison",
  "Work spares us from three evils: boredom, vice and need. - Voltaire",
  "Try not to become a person of success, but rather try to become a person of value. - Albert Einstein",
  "El secreto de una buena vejez no es mas que un pacto honrado con la soledad - Gabriel Garcia Marquez"
];
function newQuote() {
  const randomNumber = Math.floor(Math.random() * quotes.length);
    document.getElementById('quoteDisplay').innerHTML = quotes[randomNumber];

}