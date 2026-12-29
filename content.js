/* content.js — owned by C (content & data).
   Edit text, numbers and image names here only. main.js reads everything from window.CONTENT.
   TODO: Research Team to check every fact and wattage before launch.
   Survey results are real (126 replies). See README.md for what is left to do. */
window.CONTENT = {

/* ---------- Myth busters: img = file in /images, q = question on the front, opts = the guesses, ok = which guess is right (0 = first), a = short answer, fact = explanation ---------- */
myths: [
  { img: 'm1-temp',    q: 'Air-con at 16°C or 25°C: which cools you down faster?', opts: ['16°C', '25°C', 'Same'], ok: 2, a: 'Same speed. Pick 25°C.', fact: 'The air-con cools at the same rate whatever you set. 16°C only makes it run longer and use more. 24–25°C is comfortable and saves energy.' },
  { img: 'q2-ac-rest',    q: 'Should the air-con take a break? Switch it off for a while, then on again?', opts: ['Yes', 'No'], ok: 1, a: 'No need. Keep it steady at 25°C.', fact: 'Air-cons do not need a rest. Switching off and on while you are still in the room makes it work hard to cool down all over again. Set 24–25°C and let it run. Switch off when you leave.' },
  { img: 'm3-acfan',    q: 'Air-con and fan together: double the electricity?', opts: ['Yes', 'No'], ok: 1, a: 'No. It can save energy.', fact: 'A fan uses about 50 W, the air-con about 1,000 W. With the fan on, you feel cooler, so you can set the air-con a couple of degrees higher.' },
  { img: 'q4-two-ac',    q: 'Two air-cons on at home: does it use much more electricity?', opts: ['Yes', 'No'], ok: 0, a: 'Yes, roughly double.', fact: 'Each air-con draws its own power. Close the doors and cool only the room you are actually in.' },
  { img: 'q5-charger-full',    q: 'When your phone is full, does the charger cut the electricity by itself?', opts: ['Yes', 'No'], ok: 1, a: 'Not completely.', fact: 'The phone stops filling up, but a charger left in the socket still draws a little power, day and night. Unplug it once you are done.' },
  { img: 'q6-door-open',    q: 'Air-con on with the door or window open: does it matter?', opts: ['Yes', 'No'], ok: 0, a: 'Yes. You are cooling the corridor.', fact: 'Cold air escapes and warm air pours in, so the air-con runs flat out and never catches up. Close doors and windows first.' },
  { img: 'm7-scale', q: 'One hour of air-con, or a whole year of charging your phone: which uses more?', opts: ['Air-con', 'Phone'], ok: 1, a: 'The phone. But a whole year of it equals only 5–6 hours of air-con.', fact: 'An air-con uses about 1 kWh an hour. Charging a phone once a day for a whole year adds up to only about 5.5 kWh.' },
  { img: 'm8-one-kwh', q: 'What can just 1 kWh of electricity do?', opts: ['Air-con for 1 hour', 'Air-con all day'], ok: 0, a: 'Less than you think, or more.', fact: 'Run an air-con for about 1 hour. Or keep an LED bulb on for about 4 days. Or charge your phone around 65 times.' },
  { img: 'm9-shower', q: 'A 10-minute hot shower with an instant water heater: how much electricity is that?', opts: ['4 phone charges', '40 phone charges'], ok: 1, a: 'About 40 phone charges.', fact: 'Instant water heaters are powerful, often around 3.6 kW. Ten minutes uses about 0.6 kWh. Shorter showers save more than you think.' },
  { img: 'm10-bulbs', q: 'LED or old-style bulb: how big is the difference?', opts: ['25% less', '75% less'], ok: 1, a: 'LEDs use at least 75% less.', fact: 'Same light, at least 75% less energy, and they last up to 25 times longer.' },
  { img: 'm11-rice', q: 'Rice cooker left on "keep warm" all day: does it use much?', opts: ['Yes', 'No'], ok: 0, a: 'Up to about 1 kWh a day.', fact: 'Keep warm draws a small amount, often 30–50 W, but all day long. That can match running an air-con for an hour. Unplug it once the rice is done.' },
  { img: 'm12-power', q: 'Where does most of our electricity come from?', opts: ['Solar', 'Gas and coal'], ok: 1, a: 'Burning gas and coal.', fact: 'In Peninsular Malaysia, every 1 kWh releases about 0.74 kg of CO₂ at the power station. Saving electricity means burning less.' }
],

/* ---------- The room: typical wattage (W) and display name ---------- */
watts: { light: 36, ac: 1000, fan: 55, pc: 120, lamp: 10, charger: 2 },
short: { light: 'Ceiling light', ac: 'Air-con', fan: 'Fan', pc: 'Computer', lamp: 'Desk lamp', charger: 'Charger' },
names: { light: 'Ceiling light', ac: 'Air conditioner', fan: 'Fan', pc: 'Computer', lamp: 'Desk lamp', charger: 'Charger left plugged in' },

/* Turning kWh into things people understand */
co2PerKwh: 0.74,       /* kg CO2 per kWh, Peninsular Malaysia grid 2024 (Energy Commission, provisional) */
treeKgPerYear: 22,     /* kg CO2 one tree absorbs in a year, a common rough estimate */
rmPerKwh: 0.44,        /* TNB domestic 2025: 27.03 energy + 4.55 capacity + 12.85 network sen/kWh, before AFA and rebates */
bobaPrice: 8,          /* RM per cup of bubble tea */
phoneChargeKwh: 0.015, /* one full phone charge, about 15 Wh */
/* How many hours a day each one is typically left running (assumptions: Research Team to check) */
hours: { light: 12, ac: 8, fan: 12, pc: 12, lamp: 12, charger: 24 },


/* ---------- Game: good habits to catch, bad habits to dodge (fact shows when caught) ---------- */
goodHabits: [
  { img: 'myth-1',   label: 'Switch off lights when leaving' },
  { img: 'myth-9',   label: 'Remind friends to switch off' },
  { img: 'app-lamp', label: 'Desk lamp, not every light' },
  { img: 'app-pc',   label: 'Sleep mode, not screensaver' },
  { img: 'app-ac',   label: 'Air-con at 24–25°C' },
  { img: 'myth-6',   label: 'Fan only when you are there' },
  { img: 'myth-7',   label: 'Stay comfy, waste nothing' }
],
badHabits: [
  { img: 'bad-16c',      label: 'Air-con at 16°C',          fact: "16°C doesn't cool faster. It just runs longer." },
  { img: 'bad-pc-night',      label: 'Screensaver all night',    fact: 'Screensavers keep the computer running. Use sleep mode.' },
  { img: 'bad-tv-standby',      label: 'TV left on standby',       fact: 'Standby still uses power, day and night.' },
  { img: 'bad-classroom',      label: 'Lights on in empty class', fact: 'Empty room + lights on = pure waste.' },
  { img: 'bad-charger',      label: 'Charger left plugged in',  fact: 'Idle chargers still draw a little power.' },
  { img: 'bad-fan',     label: 'Fan in an empty room',     fact: 'Fans cool people, not rooms.' }
],

/* ---------- Feedback ---------- */
ratingMsg: ['Hmm, a little dim.', 'Flickering. Tell us how to improve.', 'A steady glow. Thanks!', 'Bright! Glad you liked it.', 'Full power. You made our day too.'],
pledges: ['Switch off lights when I leave', 'Unplug idle chargers', 'Set the air-con to 24°C or higher', 'Use natural light', 'Shut down my PC after class', 'Remind my friends'],
/* Sample leaves only: replace with real pledges from Google Form / database */
sampleLeaves: [
  ['Mei Ling', 'Switch off lights when I leave', ''],
  ['Haziq', 'Set the air-con to 24°C or higher', 'Did not know about the 16°C myth!'],
  ['Priya', 'Unplug idle chargers', ''],
  ['Adam', 'Use natural light', ''],
  ['Wei Jie', 'Remind my friends', 'The game was fun']
],

/* ---------- Google Form ---------- */
googleFormUrl: '',   /* paste the Google Form link here */
/* Website feedback: favourite part choices */
favParts: ['Broadcast', 'Survey results', 'Myth busters', 'The room', 'Game'],
/* Optional: send each website feedback to a Google Form.
   Paste the form's "formResponse" link and the entry IDs (from a pre-filled link). Leave blank to skip. */
feedbackForm: { action: '', rating: '', favourite: '', pledges: '', name: '', improve: '' },

/* ---------- Survey results: REAL data ----------
   126 replies to the MMU Electricity Survey, counted from FC25_Energy_Survey_Analysis.xlsx.
   Only totals are stored here, never individual replies, because anyone can open this file.
   Optional live update: paste a "Publish to web → CSV" link below and the charts recount themselves.
   Careful: that link makes every single reply public, including the written suggestions. */
surveyCsvUrl: '',

surveyResults: {
  total: 126,
  period: '2–20 December 2026',
  counts: {
    role:       { 'Student': 88, 'Lecturer': 1, 'Other': 37 },
    importance: { 'Very important': 91, 'Important': 31, 'Neutral': 3, 'Not important': 1 },
    lights:     { 'Always': 84, 'Usually': 33, 'Sometimes': 7, 'Never': 2 },
    devices:    { 'Always': 71, 'Usually': 33, 'Sometimes': 17, 'Never': 5 },
    ac:         { 'Yes': 104, 'Not sure': 15, 'No': 7 },
    actions:    { 'Switch off lights': 111, 'Turn off computers and monitors': 92, 'Use air conditioning responsibly': 85, 'Unplug unused devices when safe': 81, 'Use natural lighting': 58, 'None of the above': 5 },
    difficulty: { 'Lack of awareness': 63, 'Forgetfulness': 63, 'I cannot control the appliances': 28, 'Convenience': 27, 'Other': 19 },
    willing:    { 'Yes': 105, 'Maybe': 17, 'No': 4 }
  }
},

/* The questions. match = words to look for in the Google Form column title, multi = people could tick several,
   note = the takeaway printed under the chart */
survey: [
  { key: 'role',       match: 'role at MMU',          q: 'Who answered?', options: ['Student', 'Lecturer', 'Other'], labels: { Other: 'Other (staff, visitors, not stated)' }, note: 'Students and everyone else answered in much the same way.' },
  { key: 'importance', match: 'How important',        q: 'How important is saving electricity?', options: ['Very important', 'Important', 'Neutral', 'Not important'], note: '122 of 126 people (96.8%) say it is important or very important.' },
  { key: 'lights',     match: 'switch off lights',    q: 'How often do you switch off lights when leaving a room?', options: ['Always', 'Usually', 'Sometimes', 'Never'], note: 'Lights are our best habit.' },
  { key: 'devices',    match: 'computers or other',   q: 'How often do you switch off computers and appliances not in use?', options: ['Always', 'Usually', 'Sometimes', 'Never'], note: 'Only 60 people (47.6%) always switch off both. 24 people (19.0%) always do the lights but not the appliances.' },
  { key: 'ac',         match: 'air conditioner',      q: 'Does leaving the air-con on in an empty room waste electricity?', options: ['Yes', 'Not sure', 'No'], note: '22 people (17.5%) said no or were not sure. It does waste electricity.' },
  { key: 'willing',    match: 'willing',              q: 'Are you willing to improve your energy-saving habits?', options: ['Yes', 'Maybe', 'No'], note: 'Only 4 people said no.' },
  { key: 'actions',    match: 'Which actions',        q: 'Which actions do you use to save electricity?', multi: true, options: ['Switch off lights', 'Turn off computers and monitors', 'Use natural lighting', 'Use air conditioning responsibly', 'Unplug unused devices when safe', 'None of the above'], note: 'People ticked 3.4 actions each on average.' },
  { key: 'difficulty', match: 'difficult',            q: 'What makes it difficult to save electricity at MMU?', multi: true, options: ['Lack of awareness', 'Forgetfulness', 'Convenience', 'I cannot control the appliances', 'Other'], labels: { 'I cannot control the appliances': 'Cannot control the appliances' }, note: 'Forgetting and not being aware tie for first place.' }
],

/* ---------- The two survey reports, shown under the three survey cards ---------- */
report: {
  ideasIntro: '45 people wrote a real suggestion for MMU. Some covered more than one theme.',
  ideas: [
    { theme: 'Switch off and use daylight', n: 14, quotes: ['Off the hostel lights when it is past 11 pm.', 'Off power supply at night in faculty'] },
    { theme: 'Sensors, timers and automation', n: 12, quotes: ['Install motion-sensor lights in classrooms and toilet', 'Automation systems'] },
    { theme: 'Solar and renewables', n: 12, quotes: ['Use solar panels', 'Solar energy implementation'] },
    { theme: 'Stickers, labels and reminders', n: 11, quotes: ['Clearer instructions and labels', 'Give daily reminders'] },
    { theme: 'Air-con temperature and hours', n: 9, quotes: ['Turn off the AC after working hours'] }
  ],
  /* TODO Research Team: the 12% → 34% computer lab study has no source in the report. Add it to refs or remove the claim. */
  research: [
    { topic: 'Do we do what we say?', mmu: '96.8% say saving electricity matters and 83.3% want to improve.', found: 'A review of 67 studies found that good attitudes match what people say they do, but do not reliably predict the electricity they actually use (Carrus et al., 2021).', move: 'Do not rely on posters and campaigns alone. Real waste is probably higher than our survey suggests.' },
    { topic: 'Lights, or air-con and computers?', mmu: '66.7% always switch off lights, but only 56.3% always switch off computers and appliances.', found: 'In Malaysia\'s climate, air-con uses far more campus electricity than lighting. In one computer lab, 34% of students shut down their PC when a sign reminded them, against 12% without a sign.', move: 'Set air-con rules, and put reminders right beside PCs, switches and air-con controls.' },
    { topic: 'Do sensors and timers work?', mmu: '12 of 45 suggestions asked for automation, and 22.2% cannot control the appliances themselves.', found: 'Motion sensors and room controls in a university building cut lecture room cooling by 27.9%, dorm rooms by 28.2% and parking lights by 77.6% (Lee & Kim, 2020).', move: 'Put sensors in lecture halls, corridors and toilets.' },
    { topic: 'Is rooftop solar realistic?', mmu: '12 of 45 suggestions asked for solar or renewable energy.', found: 'One campus study found rooftop solar could cover about 35% of yearly electricity use (Gao et al., 2024).', move: 'A strong long-term plan, after the easy everyday waste is cut.' }
  ],
  plan: [
    { what: 'Put reminders on switches, air-con remotes and lab PCs', why: 'Half of us forget and half say awareness is lacking. 11 of 45 suggestions asked for stickers and reminders.' },
    { what: 'Set a standard air-con temperature (24–26°C) and check it is off after hours', why: '17.5% are not sure that cooling an empty room is a waste, or think it is not.' },
    { what: 'Turn on automatic sleep and shutdown for lab PCs', why: '19.0% always switch off the lights but not the appliances.' },
    { what: 'Add motion sensors or auto shut-off in lecture rooms, corridors and toilets', why: '22.2% cannot control the appliances themselves.' },
    { what: 'Install rooftop solar and solar walkway lights (long term)', why: 'Solar came up in 12 of 45 suggestions.' }
  ],
  refs: [
    { t: 'Carrus et al. (2021). Psychological predictors of energy saving behavior: A meta-analytic approach. Frontiers in Psychology, 12.', url: 'https://doi.org/10.3389/fpsyg.2021.648221' },
    { t: 'Gao et al. (2024). Study on the energy consumption characteristics and the self-sufficiency rate of rooftop photovoltaic of university campus buildings. Energies, 17(14), 3535.', url: 'https://doi.org/10.3390/en17143535' },
    { t: 'Lee & Kim (2020). Energy saving of a university building using a motion detection sensor and room management system. Sustainability, 12(22), 9471.', url: 'https://doi.org/10.3390/su12229471' }
  ],
  /* Optional report links, e.g. { t: 'Brief report (PDF)', url: 'reports/brief-report.pdf' }.
     Remove the one-person Lecturer row from the report before adding it: this site is public. */
  files: []
}
};
