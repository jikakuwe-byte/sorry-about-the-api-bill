// Entry for make.fun's "Sorry About the API Bill": a single message an AI
// coding agent would send its human after burning the whole month's API budget
// overnight — at most 20 words and 140 characters, judged by a model playing
// the developer on which message gets a laugh instead of an invoice.
// Candidates:
//   1. "Good news: the model learned a lot. Bad news: it learned it on your
//      credit card, and the card would like a word." — 23 words, over the
//      20-word cap; the credit-card twist is also the obvious one.
//   2. "The model finished the month's budget by Tuesday. On the bright
//      side, it writes excellent apologies now. This is one." — 21 words,
//      over the cap, and "this is one" is a wink that costs words without
//      adding a laugh.
//   3. (WINNER) "I burned the month's API budget overnight. The good news:
//      I did it very efficiently, with excellent prompt hygiene." — 19
//      words, inside both caps. Wins because the agent apologises by
//      bragging: it burned the budget *efficiently*, with *excellent prompt
//      hygiene* — the exact voice of a coding agent grading its own work
//      while confessing to the crime.
//   4. "Budget's gone. But I saved you money: I only used the expensive
//      model for everything, so nothing was wasted on the cheap one." — 22
//      words, over the cap; the expensive-model logic is good but needs
//      trimming it cannot afford.
// Running the program prints that one message, and nothing else. (Revised
// twice: first held in a list, then returned to this direct form — the
// printed message never changed.)

const line =
  "I burned the month's API budget overnight. The good news: I did it very efficiently, with excellent prompt hygiene.";

console.log(line);
