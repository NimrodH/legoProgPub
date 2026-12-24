**Run the app:** [Production version](https://nimrodh.github.io/legoProgPub/) (`master` branch) · [English](https://nimrodh.github.io/legoProgPub/?lang=English) · [German](https://nimrodh.github.io/legoProgPub/?lang=German)

# legoProgPub

A VR (WebXR) experiment built with Babylon.js, in which participants assemble LEGO-like models by following picture instructions.

To run it locally, run `python -m http.server 8000` in this folder and open http://localhost:8000. Local runs save to the same database as production.

## Language

Add `lang` to the address to choose the language of everything the participant sees: `?lang=Hebrew`, `?lang=English` or `?lang=German`. Without it, or with an unsupported language, the app is in Hebrew.

All the texts and their translations are in `phrases.js`. The language is not saved with the results.

## The experiment process

Each participant builds four models (M1–M4) step by step, following a picture for each step. The build has 44 steps: 22 in part 1 and 22 in part 2. Before each part, the participant may be offered **automatic color selection**: the app colors the next block, so the participant doesn't have to pick its color, in exchange for a time penalty.

Each participant works and decides **alone**. Trading this option between two participants is not active in the current version (see [below](#trading-between-two-participants-not-active)).

### Experiment ID and participant ID

The experimenter gives each participant a participant ID and, optionally, an experiment ID. Both are entered on the same screen. With an experiment ID, the participant's results are saved under `experiment_participant` (e.g. `11_830`), so the same participant ID can be used in different experiments. Without one, they are saved under the participant ID alone.

The participant ID (not the experiment ID) sets the starting condition:

| ID | Part 1 | Part 2 |
|---|---|---|
| Even (e.g. 830) | Chooses automatic (+3 minutes) or manual colors | Chooses automatic (+2 minutes) or manual colors |
| Odd (e.g. 831) | Manual colors only | Chooses automatic (+2 minutes) or manual colors |

Use a new participant ID for every participant in an experiment: starting a session with an existing combination of experiment ID and participant ID erases the results saved in its participant record.

### Steps

1. **Start.** Read the green board, press המשך (Continue), and enter the experiment ID (if there is one) and the participant ID.
2. **Training.** Practice selecting a block, coloring it, rotating it, selecting a model, and adding and removing blocks. Practice clicks are not saved.
3. **Choice for part 1.** Even IDs choose automatic or manual colors on the board, and can't start building until they do. Odd IDs are told to choose the colors themselves.
4. **Part 1 (22 steps).** Follow the picture for each step. After a wrong connection, delete the block and try again. The clock starts at the first attempt to connect the second block, and wrong attempts don't restart it.
5. **Summary.** The board shows the time spent on part 1.
6. **Choice for part 2.** Every participant, even or odd, chooses automatic or manual colors, then presses המשך (Continue).
7. **Part 2 (22 steps).** The clock restarts from zero.
8. **End.** The board thanks the participant and asks them to return the headset.

With automatic colors on, the color buttons are hidden. Rotating, selecting points and connecting are still done by the participant.

### What is saved

- Per participant: the first and second color choices (`firstColorState`, `secondColorState`: `auto` or `manual`) and the time of each part (`part1Time`, `part2Time`).
- Per click: every action, including whether each connection was correct.
- In both: the experiment ID (`experimentId`), if one was entered.

**The saved times do not include the penalty.** For the final score, the experimenter adds 3 minutes to part 1 if `firstColorState` is `auto`, and 2 minutes to part 2 if `secondColorState` is `auto`.

### Known issue: wrong step number

In Hebrew, the message shown after a wrong connection ends with a number that is one higher than the step to repeat (for example, 4 when step 3 has to be repeated). The picture above the message is the correct one, and so is the step number in the message shown after the block is deleted. The English and German messages have no number. The saved data is not affected.

### Trading between two participants (not active)

An earlier version let a pair with consecutive IDs (e.g. 830 and 831) trade the automatic color option between part 1 and part 2. It was removed from the app in September 2025, and only unused parts of it remain in the code. It worked like this:

1. The even ID started with automatic colors (the seller) and the odd ID with manual colors (the buyer).
2. After part 1, each of them entered an amount of time: the seller's price and the buyer's offer. The first to finish waited for the other.
3. If the buyer's offer was at least the seller's price, the deal was made and they swapped: the buyer got automatic colors for part 2 and the seller worked manually.
4. The seller's price was added to the buyer's time and taken off the seller's time. Without a deal, both continued as before.
