# 🎲 Die Rolling Simulator

A web-based simulator that compares how long it takes to roll different patterns with a fair six-sided die. This app demonstrates an interesting probability phenomenon: rolling "5-6" takes fewer rolls on average (~36) than rolling "6-6" (~42).

## Features

### Manual Mode
- Roll the die one at a time using the "Roll" button
- Watch the roll history build up
- See which pattern appears first: "5-6" or "6-6"
- Visual highlighting of the winning pattern
- Reset to start a new manual session

### Simulation Mode
- Run multiple trials (10 to 10,000) automatically
- Compare average rolls needed for each pattern
- View detailed statistics: average, minimum, and maximum rolls
- See clear comparison of which pattern appears faster

## How to Use

1. **Open the App**
   - Simply open `index.html` in any modern web browser
   - No installation or build process required!

2. **Manual Mode**
   - Click "Roll Die" to roll one die at a time
   - Keep rolling until one of the patterns appears
   - The app tracks both patterns and shows which one appears first
   - Click "Reset" to start over

3. **Simulation Mode**
   - Enter the number of trials you want to run (default: 1000)
   - Click "Run Simulation"
   - Wait a moment for the results
   - Review the statistics table showing average rolls for each pattern

## Why Does "6-6" Take Longer?

This is a classic probability puzzle! While both patterns have a 1/36 probability on any given pair of rolls, the **expected waiting time** is different:

- **"5-6" pattern**: Expected ~36 rolls
  - If you roll a 6 but don't have a 5 before it, you might still be building toward the pattern
  
- **"6-6" pattern**: Expected ~42 rolls  
  - If you roll a 6 but the next roll isn't 6, you have to start completely over
  - The first 6 in a failed attempt cannot be reused

The key insight: when trying to roll "5-6", a failed sequence might still contribute to success (e.g., rolling a 5 keeps you one step away). With "6-6", a failed second roll means you're back to square one.

## Technical Details

- **No dependencies**: Pure HTML, CSS, and JavaScript
- **Responsive design**: Works on desktop and mobile devices
- **Browser compatibility**: Works in all modern browsers (Chrome, Firefox, Safari, Edge)

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and animations
- `script.js` - Core logic for rolling and simulation
- `README.md` - This file

## Try It Out!

Run simulations with different trial counts:
- 100 trials: Quick results, more variance
- 1,000 trials: Balanced (recommended)
- 10,000 trials: Most accurate averages, takes a few seconds

Enjoy exploring probability! 🎲

