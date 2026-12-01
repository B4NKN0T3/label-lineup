// Label Lineup
// All numbers are for 1 cup (240 mL). Grams unless the label says otherwise.

const milks = {
  milksoy: {
    name: 'Soy milk', img: 'img/soy.png',
    calories: 80, fat: 4, satFat: 0.5, cholesterol: 0, sodium: 75,
    carbs: 3, fiber: 2, sugar: 1, addedSugar: 0, protein: 7,
    vitaminD: 3, calcium: 300, iron: 1.1, potassium: 350
  },
  milkwhole: {
    name: 'Whole milk', img: 'img/carton.png',
    calories: 150, fat: 8, satFat: 4.5, cholesterol: 35, sodium: 120,
    carbs: 12, fiber: 0, sugar: 12, addedSugar: 0, protein: 8,
    vitaminD: 2.5, calcium: 300, iron: 0, potassium: 380
  },
  milkalmond: {
    name: 'Almond milk', img: 'img/almond.png',
    calories: 30, fat: 2.5, satFat: 0, cholesterol: 0, sodium: 170,
    carbs: 1, fiber: 1, sugar: 0, addedSugar: 0, protein: 1,
    vitaminD: 5, calcium: 450, iron: 0.5, potassium: 160
  },
  milkskim: {
    name: 'Skim milk', img: 'img/carton.png',
    calories: 80, fat: 0, satFat: 0, cholesterol: 5, sodium: 130,
    carbs: 12, fiber: 0, sugar: 12, addedSugar: 0, protein: 8,
    vitaminD: 2.5, calcium: 300, iron: 0, potassium: 400
  },
  milkoat: {
    name: 'Oat milk', img: 'img/oat.png',
    calories: 120, fat: 5, satFat: 0.5, cholesterol: 0, sodium: 100,
    carbs: 16, fiber: 2, sugar: 7, addedSugar: 7, protein: 3,
    vitaminD: 3.6, calcium: 350, iron: 0.3, potassium: 390
  },
  milkrice: {
    name: 'Rice milk', img: 'img/rice.png',
    calories: 120, fat: 2.5, satFat: 0, cholesterol: 0, sodium: 100,
    carbs: 23, fiber: 0, sugar: 10, addedSugar: 0, protein: 1,
    vitaminD: 2.5, calcium: 300, iron: 0.2, potassium: 30
  }
};

// "clues" are the label rows that get highlighted once the round is done
const rounds = [
  {
    milks: ['milksoy', 'milkwhole'],
    clues: ['satFat', 'cholesterol', 'fiber'],
    hint: 'Hint: cholesterol only comes from animal foods.',
    facts: [
      '<b>Cholesterol:</b> whole milk has 35 mg. Soy milk has 0, like every plant food.',
      '<b>Saturated fat:</b> 4.5 g in whole milk against 0.5 g in soy.',
      '<b>Fiber:</b> soy milk has 2 g. Dairy milk never has any.',
      '<b>What they share:</b> Protein (7 g and 8 g) and calcium (300 mg each).'
    ]
  },
  {
    milks: ['milkalmond', 'milkskim'],
    clues: ['calories', 'cholesterol', 'sugar', 'protein'],
    hint: 'Hint: dairy milk always carries about 12 g of lactose, its natural sugar.',
    facts: [
      '<b>Sugar:</b> skim milk still has 12 g of lactose. Unsweetened almond milk has 0 g.',
      '<b>Cholesterol:</b> taking the fat out of dairy milk leaves a little behind (5 mg). Almond milk has none.',
      '<b>Calories and protein:</b> almond milk is the lightest at 30 calories, but only 1 g of protein to skim\'s 8 g.',
      '<b>What they share:</b> No saturated fat on either label, and both have added vitamin D.'
    ]
  },
  {
    milks: ['milkoat', 'milkrice'],
    clues: ['carbs', 'fiber', 'protein'],
    hint: 'Hint: oats bring fiber with them. Rice milk is mostly carbohydrate.',
    facts: [
      '<b>Fiber:</b> oat milk keeps 2 g from the oats. Rice milk has 0 g.',
      '<b>Carbohydrate:</b> rice milk is the highest of all six at 23 g.',
      '<b>Protein:</b> 3 g in oat milk, 1 g in rice milk. Both are well under soy\'s 7 g.',
      '<b>What they share:</b> Calories (120 each), and no cholesterol on either label.'
    ]
  }
];

// FDA daily values, used for the % column
const dv = {
  fat: 78,
  satFat: 20,
  cholesterol: 300,
  sodium: 2300,
  carbs: 275,
  fiber: 28,
  addedSugar: 50,
  vitaminD: 20,
  calcium: 1300,
  iron: 18,
  potassium: 4700
};

const HEART = '<path d="M12 21C5 16 2 12.5 2 9a5 5 0 0 1 10-1.5A5 5 0 0 1 22 9c0 3.5-3 7-10 12z"/>';
const STAR = '<path d="M12 2l3 6.3 6.9.9-5 4.8 1.3 6.8L12 17.5l-6.2 3.3 1.3-6.8-5-4.8 6.9-.9z"/>';

let round = 0;
let lives = 3;
let order = [];        // which milk is behind label A and label B
let slots = [null, null];  // what the player put on each label
let sel = null;          // milk the player has tapped
let done = false;
let wrongs = 0;

const board = document.getElementById('board');
const tray = document.getElementById('tray');
const msg = document.getElementById('message');
const chkbtn = document.getElementById('check-btn');
const ansbox = document.getElementById('answer');
const rscreen = document.getElementById('round-screen');


function show(id) {
  const screens = document.querySelectorAll('.screen');
  for (const screen of screens) {
    screen.classList.toggle('show', screen.id === id);
  }
  document.getElementById('hud').classList.toggle('show', id === 'round-screen');
  window.scrollTo(0, 0);
}

function hearts(jl) {
  let html = '';
  for (let i = 0; i < 3; i++) {
    let cls = '';
    if (i >= lives) cls = 'lost';
    if (jl && i === lives) cls += ' just-lost';
    html += '<svg viewBox="0 0 24 24" class="' + cls + '">' + HEART + '</svg>';
  }
  document.getElementById('lives').innerHTML = html;
}

function dots(fin) {
  let html = '';
  for (let i = 0; i < rounds.length; i++) {
    if (i < fin) html += '<span class="done"></span>';
    else if (i === round) html += '<span class="current"></span>';
    else html += '<span></span>';
  }
  document.getElementById('steps').innerHTML = html;
}

function pct(milk, key) {
  return Math.round(milk[key] / dv[key] * 100) + '%';
}

function addrow(key, text, pct, xcls) {
  return '<div class="row ' + (xcls || '') + '" data-row="' + key + '">' +
    '<span>' + text + '</span>' +
    '<span class="percent">' + (pct || '') + '</span>' +
    '</div>';
}

function makelabel(m) {
  let html = '<div class="label">';
  html += '<div class="label-title">Nutrition Facts</div>';
  html += '<div class="label-serving"><span>Serving size</span><span>1 cup (240 mL)</span></div>';
  html += '<div class="label-calories" data-row="calories"><span>Calories</span><span>' + m.calories + '</span></div>';
  html += '<div class="label-dv">% Daily Value*</div>';

  html += addrow('fat', '<b>Total Fat</b> ' + m.fat + 'g', pct(m, 'fat'));
  html += addrow('satFat', 'Saturated Fat ' + m.satFat + 'g', pct(m, 'satFat'), 'indent');
  html += addrow('transFat', '<i>Trans</i> Fat 0g', '', 'indent');
  html += addrow('cholesterol', '<b>Cholesterol</b> ' + m.cholesterol + 'mg', pct(m, 'cholesterol'));
  html += addrow('sodium', '<b>Sodium</b> ' + m.sodium + 'mg', pct(m, 'sodium'));
  html += addrow('carbs', '<b>Total Carbohydrate</b> ' + m.carbs + 'g', pct(m, 'carbs'));
  html += addrow('fiber', 'Dietary Fiber ' + m.fiber + 'g', pct(m, 'fiber'), 'indent');
  html += addrow('sugar', 'Total Sugars ' + m.sugar + 'g', '', 'indent');
  html += addrow('addedSugar', 'Incl. ' + m.addedSugar + 'g Added Sugars', pct(m, 'addedSugar'), 'indent2');
  html += addrow('protein', '<b>Protein</b> ' + m.protein + 'g', '', 'thick');
  html += addrow('vitaminD', 'Vitamin D ' + m.vitaminD + 'mcg', pct(m, 'vitaminD'));
  html += addrow('calcium', 'Calcium ' + m.calcium + 'mg', pct(m, 'calcium'));
  html += addrow('iron', 'Iron ' + m.iron + 'mg', pct(m, 'iron'));
  html += addrow('potassium', 'Potassium ' + m.potassium + 'mg', pct(m, 'potassium'));

  html += '</div>';
  return html;
}

function makechip(id) {
  const m = milks[id];
  const cls = id === sel ? 'chip sel' : 'chip';
  return '<button class="' + cls + '" data-milk="' + id + '" draggable="true">' +
    '<span class="pic ' + id + '"><img src="' + m.img + '" alt=""></span>' +
    '<span>' + m.name + '</span>' +
    '</button>';
}

// redraws the two slots and the tray, the labels themselves stay put
function redraw() {
  const cols = board.querySelectorAll('.col');

  for (let i = 0; i < 2; i++) {
    const holder = cols[i].querySelector('.slot-holder');
    if (slots[i]) {
      holder.innerHTML = '<div class="slot filled">' + makechip(slots[i]) + '</div>';
    } else if (sel) {
      holder.innerHTML = '<button class="slot ready">Tap to place here</button>';
    } else {
      holder.innerHTML = '<button class="slot">Which milk is this?</button>';
    }
  }

  let thtml = '';
  for (const id of rounds[round].milks) {
    if (!slots.includes(id)) thtml += makechip(id);
  }
  tray.innerHTML = thtml;
  tray.style.display = (thtml === '' || done) ? 'none' : '';

  chkbtn.disabled = slots.includes(null);
}

function start() {
  round = 0;
  lives = 3;
  newround();
  show('round-screen');
}

function newround() {
  const r = rounds[round];

  // coin flip so the answer isn't always in the same order
  order = r.milks.slice();
  if (Math.random() < 0.5) order.reverse();

  slots = [null, null];
  sel = null;
  done = false;
  wrongs = 0;

  document.getElementById('round-number').textContent = 'Round ' + (round + 1) + ' of ' + rounds.length;
  document.getElementById('round-title').textContent =
    milks[r.milks[0]].name + ' or ' + milks[r.milks[1]].name.toLowerCase() + '?';
  document.getElementById('prompt').style.display = '';
  msg.textContent = '';
  ansbox.classList.remove('show');
  chkbtn.style.display = '';

  board.innerHTML = '';
  const letters = ['A', 'B'];
  for (let i = 0; i < 2; i++) {
    board.innerHTML +=
      '<div class="col" data-col="' + i + '">' +
      '<div class="tag">Label ' + letters[i] + '</div>' +
      '<div class="slot-holder"></div>' +
      makelabel(milks[order[i]]) +
      '</div>';
  }

  hearts();
  dots(round);
  redraw();
}

function put(id, col) {
  const oldc = slots.indexOf(id);
  if (oldc !== -1) {
    // it was on the other label, so swap them
    slots[oldc] = slots[col];
  }
  slots[col] = id;
  sel = null;
  redraw();
}

function check() {
  const cols = board.querySelectorAll('.col');
  const correct = slots[0] === order[0] && slots[1] === order[1];

  if (correct) {
    reveal();
    return;
  }

  lives--;
  wrongs++;
  hearts(true);

  for (const col of cols) {
    col.classList.remove('wrong');
    void col.offsetWidth; // restart the shake animation
    col.classList.add('wrong');
  }

  if (lives === 0) {
    chkbtn.disabled = true;
    setTimeout(function () {
      gameover(false);
    }, 800);
    return;
  }

  slots = [null, null];
  sel = null;
  msg.textContent = 'Not quite. ' + lives + (lives === 1 ? ' life' : ' lives') + ' left. ' + rounds[round].hint;
  redraw();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function reveal() {
  const r = rounds[round];
  done = true;
  redraw();

  for (const col of board.querySelectorAll('.col')) {
    col.classList.add('right');
  }
  for (const key of r.clues) {
    for (const row of board.querySelectorAll('[data-row="' + key + '"]')) {
      row.classList.add('highlight');
    }
  }

  document.getElementById('prompt').style.display = 'none';
  msg.textContent = '';
  chkbtn.style.display = 'none';
  dots(round + 1);

  const title = wrongs > 0 ? 'Got it. Here\'s how to tell:' : 'Nice read! Here\'s how to tell:';
  document.getElementById('answer-title').textContent = title;

  let list = '';
  for (const fact of r.facts) {
    list += '<li>' + fact + '</li>';
  }
  document.getElementById('answer-list').innerHTML = list;

  const lastrnd = round === rounds.length - 1;
  document.getElementById('next-btn').textContent = lastrnd ? 'See results' : 'Next round';

  ansbox.classList.add('show');
  ansbox.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function gameover(won) {
  const lw = lives === 1 ? ' life' : ' lives';
  let stars = '';

  if (won) {
    document.getElementById('end-small').textContent = 'All three rounds cleared';
    document.getElementById('end-title').innerHTML = 'Label <span>pro</span>';
    if (lives === 3) {
      document.getElementById('end-text').textContent = 'A perfect lineup. Three lives left and not one label got past you.';
    } else {
      document.getElementById('end-text').textContent = 'You finished with ' + lives + lw + ' left.';
    }
    for (let i = 1; i <= 3; i++) {
      stars += '<svg viewBox="0 0 24 24" class="' + (i <= lives ? 'on' : '') + '">' + STAR + '</svg>';
    }
  } else {
    document.getElementById('end-small').textContent = 'Out of lives';
    document.getElementById('end-title').innerHTML = 'Not <span>yet</span>';
    document.getElementById('end-text').textContent =
      'You made it to round ' + (round + 1) + ' of ' + rounds.length + '. Take another look at the labels and try again.';
  }

  document.getElementById('stars').innerHTML = stars;
  document.getElementById('takeaways').style.display = won ? '' : 'none';
  document.getElementById('again-btn').textContent = won ? 'Play again' : 'Try again';
  show('end-screen');
}


// buttons

document.getElementById('start-btn').addEventListener('click', start);
document.getElementById('again-btn').addEventListener('click', start);
chkbtn.addEventListener('click', check);

document.getElementById('next-btn').addEventListener('click', function () {
  if (round === rounds.length - 1) {
    gameover(true);
  } else {
    round++;
    newround();
    window.scrollTo(0, 0);
  }
});


// tapping: pick a milk, then tap a label slot

rscreen.addEventListener('click', function (e) {
  if (done) return;

  const chip = e.target.closest('.chip');
  const col = e.target.closest('.col');

  if (chip) {
    const id = chip.dataset.milk;
    const onlbl = slots.includes(id);

    if (onlbl && sel && sel !== id) {
      // tapped a filled slot while holding the other milk
      put(sel, Number(col.dataset.col));
    } else if (onlbl && !sel) {
      // tap a milk thats already on a label to send it back to the tray
      slots[slots.indexOf(id)] = null;
      redraw();
    } else {
      sel = (sel === id) ? null : id;
      redraw();
    }
    return;
  }

  if (sel && e.target.closest('.slot')) {
    put(sel, Number(col.dataset.col));
  }
});


// dragging (mouse only, phones use tapping)

rscreen.addEventListener('dragstart', function (e) {
  const chip = e.target.closest('.chip');
  if (!chip || done) {
    e.preventDefault();
    return;
  }
  e.dataTransfer.setData('text/plain', chip.dataset.milk);
});

rscreen.addEventListener('dragover', function (e) {
  const col = e.target.closest('.col');
  if (!col || done) return;
  e.preventDefault();
  col.querySelector('.slot').classList.add('drag-over');
});

rscreen.addEventListener('dragleave', function (e) {
  const col = e.target.closest('.col');
  if (col && !col.contains(e.relatedTarget)) {
    col.querySelector('.slot').classList.remove('drag-over');
  }
});

rscreen.addEventListener('drop', function (e) {
  const col = e.target.closest('.col');
  if (!col || done) return;
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  if (milks[id]) put(id, Number(col.dataset.col));
});
