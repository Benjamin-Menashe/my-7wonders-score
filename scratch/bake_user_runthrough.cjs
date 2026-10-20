const fs = require('fs');
const path = require('path');

const helperPath = path.join(__dirname, '../wonderscore/public/cards_reference_helper.html');
let content = fs.readFileSync(helperPath, 'utf-8');

// Replace verifiedSet default
content = content.replace(
  /let verifiedSet = new Set\(JSON\.parse\(localStorage\.getItem\(STORAGE_KEY_VERIFIED\) \|\| '\[\]'\)\);/,
  `let defaultVerified = ${JSON.stringify(require('./user_verified_names.json'))};
    let storedVerified = localStorage.getItem(STORAGE_KEY_VERIFIED);
    let verifiedSet = new Set(storedVerified ? JSON.parse(storedVerified) : defaultVerified);`
);

// Replace effectOverrides default
content = content.replace(
  /let effectOverrides = JSON\.parse\(localStorage\.getItem\(STORAGE_KEY_EFFECTS\) \|\| '\{\}'\);/,
  `let defaultEffectOverrides = ${JSON.stringify(require('./user_effect_overrides.json'))};
    let storedEffectOverrides = localStorage.getItem(STORAGE_KEY_EFFECTS);
    let effectOverrides = storedEffectOverrides ? JSON.parse(storedEffectOverrides) : defaultEffectOverrides;`
);

const targetPaths = [
  path.join(__dirname, '../wonderscore/public/cards_reference_helper.html'),
  path.join(__dirname, '../wonderscore/cards_reference_helper.html'),
  path.join(__dirname, '../cards_reference_helper.html'),
  path.join(__dirname, '../wonderscore/public/cards_helper.html')
];

targetPaths.forEach(p => {
  fs.writeFileSync(p, content, 'utf-8');
  console.log(`Updated helper with pre-loaded first run-through state: ${p}`);
});
