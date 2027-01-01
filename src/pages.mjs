import { readFileSync } from 'node:fs';
import { teams, team, next, bowls, dates, agents, hiring, leagues, hubs } from './data.mjs';
import { helmet, jersey, field, stadiumMap } from './art.mjs';

const map = JSON.parse(readFileSync(new URL('./map.json', import.meta.url)));
const img = (f, alt, w, h, extra = '') => `<img src="assets/images/${f}" alt="${alt}" width="${w}" height="${h}" ${extra || 'loading="lazy"'}>`;
const band = (html, cls = '', id = '') => `<section class="band ${cls}"${id ? ` id="${id}"` : ''}><div class="in">${html}</div></section>`;
const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${q}`;
const options = (list) => list.map((o) => `<option>${o}</option>`).join('');
const json = (id, data) => `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const orcas = team('Orcas'), rats = team('Rats'), A = team(next.a), B = team(next.b);
const fieldArt = { left: { name: 'ORCAS', fill: orcas.shell, ink: '#fff' }, right: { name: 'RATS', fill: rats.shell, ink: '#fff' }, a: '36', b: '32', shield: 'assets/images/shield.png' };

const nextGame = (level) => `<div class="versus">${helmet(A)}<div>
<${level} class="big">${A.name}<br>vs<br>${B.name}</${level}></div>${helmet(B, { flip: true })}</div>
<div style="text-align:center;margin-top:28px"><p class="lead" style="margin-inline:auto">${next.title}, ${next.day}. ${A.city} ${A.name} against ${B.city} ${B.name}.</p>
<div class="clock" data-countdown="${next.iso}" hidden style="margin-top:24px"></div></div>`;

const ballotUB = 'https://docs.google.com/forms/d/e/1FAIpQLSeVvxPhiijIfjpC9pPYCzhGWvAEfZZOJtPOdLVhkpVkgq4T6A/viewform';
const ballotMVP = 'https://docs.google.com/forms/d/e/1FAIpQLSeqssnHser8u9kccY-XHBbriSmKpFj-Loeiys2A5WV-5p6kYQ/viewform';
const formSign = 'https://docs.google.com/forms/d/e/1FAIpQLSdydFF0z_7lAalTfXKF048n42hU3VkIaohWP_C8lvqaa1ZZfw/viewform';
const formTeam = 'https://forms.office.com/Pages/ResponsePage.aspx?id=P2fUH5bfIUaGOKHYjEyF1yuW7ve1PiNKtt4puXG0OexUMzMzQVBGMjRPR0ZFUTVJNkVUNUdBOTlLWi4u';
const formMove = 'https://forms.office.com/Pages/ResponsePage.aspx?id=P2fUH5bfIUaGOKHYjEyF1yuW7ve1PiNKtt4puXG0OexUMU4wUzE2TlZIRTU4QktHWE5EMzBVQjRQOC4u';
const calendar = 'https://calendar.google.com/calendar/embed?src=e40jco1oij8m4kpub6e8k30ph4@group.calendar.google.com&mode=AGENDA&showPrint=0';
const ext = 'target="_blank" rel="noopener"';

export const pages = {
  'index.html': {
    title: 'FNFL', desc: 'The FNFL: 31 teams, one Ultimate Bowl. Scores, teams, news, voting and gear.',
    body: `<div>${field(fieldArt)}${field({ ...fieldArt, vertical: true })}</div>
<section class="band result"><div class="in split"><div class="stack"><h1>Orcas beat Rats to win Ultimate Bowl LVII</h1></div>
<div class="stack"><p class="lead">Miami 36, Reno 32. The Orcas got past the Jacksonville Universe for the NFC, then finished the job in Denver.</p>
<div class="row"><a class="btn" href="ultimate-bowl.html">See the matchup</a><a class="btn line" href="orcas.html">Meet the champs</a></div></div></div></section>
${band(nextGame('h2') + '<div class="row" style="justify-content:center;margin-top:24px"><a class="btn" href="ultimate-bowl.html">All about the Ultimate Bowl</a></div>', 'navy')}
${band(`<div class="head"><h2>31 teams, 31 helmets</h2></div><div class="wall">${teams.map((t) => `<a href="teams.html#${t.id}">${helmet(t)}${t.city} ${t.name}</a>`).join('')}<a class="all" href="teams.html">Every team and stadium</a></div>`)}
${band(`<div class="head"><h2>League news</h2><a class="more" href="news.html">All the news</a></div><div class="headlines">
<a href="news.html#tampa">${img('tampa-waterfront.jpg', 'Tampa waterfront from the air', 1106, 712)}<h3>Tampa Bay goes <span class="nb">14-0</span> and clinches the NFC</h3><p class="soft">The Sharks still have not lost.</p></a>
<ul><li><a href="news.html#concord"><h3>Sharks and 46ers meet for the big one</h3><p class="soft">NFC champs against AFC champs.</p></a></li>
<li><a href="news.html#hernandez"><h3>Russell Hernandez retires after 16 seasons</h3><p class="soft">All of them with the Fort Worth Cats.</p></a></li>
<li><a href="news.html#conference"><h3>Orcas take the NFC from Jacksonville</h3><p class="soft">That sent Miami to Denver.</p></a></li></ul></div>`, 'ground')}
${band(`<div class="split"><div style="--j:#131f40">${jersey()}</div><div class="stack"><h2>Your name on an Ultimate Jersey</h2><p class="lead">Pick any of the 31 teams for free. Your name on the back is $29.99 more. There are also helmets, and gummy bears.</p><div class="row"><a class="btn" href="shop.html">Shop the gear</a></div></div></div>`, 'red')}
${band(`<div class="head"><h2>Run the league yourself</h2></div><ul class="jobs">
<li><h3>Vote</h3><p>Ultimate Bowl and MVP ballots.</p><a class="more" href="vote.html">Go vote</a></li>
<li><h3>Sign a free agent</h3><p>Seven names. Five you can actually have.</p><a class="more" href="front-office.html#agents">See free agents</a></li>
<li><h3>Promote or demote</h3><p>Send anyone up or down a league.</p><a class="more" href="front-office.html#moves">Make a move</a></li>
<li><h3>Start a team</h3><p>Or pick one up and move it somewhere else.</p><a class="more" href="front-office.html#teams">Start or move a team</a></li></ul>`)}
<a class="strip" href="gallery.html" aria-label="Open the Gallery of Fame">${img('team-run-out.jpg', '', 1280, 719)}${img('gallery-celebration.jpg', '', 1200, 798)}${img('gallery-runner.jpg', '', 1000, 1400)}${img('gallery-ball-carrier.jpg', '', 1200, 798)}</a>`,
  },

  'ultimate-bowl.html': {
    title: 'Ultimate Bowl', desc: 'Ultimate Bowl LVII: Miami Orcas 36, Reno Rats 32. Plus the next game, past games and how it started.',
    body: `<h1 class="sr">Ultimate Bowl LVII: Miami Orcas 36, Reno Rats 32</h1>
<section class="score dark"><div class="side" style="background:${orcas.shell}"><div>${helmet({ ...orcas, shell: '#14595d' })}<h2>Miami Orcas</h2></div><div class="big">36</div></div>
<div class="side" style="background:${rats.shell}"><div class="big">32</div><div>${helmet({ ...rats, shell: '#8d8880' }, { flip: true })}<h2>Reno Rats</h2></div></div></section>
${band(`<div class="split" style="align-items:start"><div class="stack"><h2>Ultimate Bowl LVII is over, and Miami has it</h2></div><div class="stack lead"><p>The Orcas won the NFC and the Rats won the AFC. They met on October 5, 2023 at Microsoft Field in Denver, with a 12:30 PM kickoff.</p><p>Miami has been around since 1947. Reno started in 1973, so the Rats have time.</p><p><a class="more" href="orcas.html">More on the champs</a></p></div></div>`)}
${band(nextGame('h2'), 'navy', 'next')}
${band(`<div class="head"><h2>On the books</h2></div><ol class="bowls">${bowls.map((b) => `<li><span class="big">${b.no}</span><h3>${b.a} vs ${b.b}</h3><p>${b.when}${b.where ? `<br>${b.where}` : ''}</p><span class="big">${b.score}</span></li>`).join('')}</ol>`)}
${band(`<div class="head"><h2>How it started</h2></div><div class="years"><div><div class="big">1947</div><p class="lead">Dr. Joshua D. Namari creates PFLB as a football league. He had autism, which made it hard for him, and everyone knew the fondness he brought to a challenge.</p></div>
<div><div class="big">1978</div><p class="lead">On January 5 he starts the Ultimate Bowl program, after fighting the NFL for the rights and getting them first. He changed PFLB and the world. This is why we still worship him.</p></div></div>`, 'red', 'story')}`,
  },

  'teams.html': {
    title: 'Teams and stadiums', desc: 'All 31 FNFL teams, their helmets and where they play.',
    body: `${band(`<div class="mapbox">${stadiumMap(map, teams)}<div><h1 style="font-size:clamp(48px,5.6vw,84px);margin-bottom:28px">31 teams, coast to Nome</h1><div class="picked stack" id="picked" aria-live="polite">${helmet(orcas)}<h3>Miami Orcas</h3><p>Pepsi Stadium / Khasan Field<br>Miami, FL</p></div></div></div>`, 'navy')}
${band(`<div class="head"><h2>Teams and stadiums</h2><div style="width:min(340px,100%)"><label class="sr" for="find">Find a team</label><input class="search" id="find" type="search" placeholder="Find a team, city or stadium" autocomplete="off"></div></div>
<ul class="roster" id="roster">${teams.map((t) => `<li id="${t.id}">${helmet(t)}<div><h3>${t.id === 'miami-orcas' ? '<a href="orcas.html">' : ''}${t.city} ${t.name}${t.id === 'miami-orcas' ? '</a>' : ''}</h3><p>${t.stadium}<br><span class="soft">${t.place}</span></p></div></li>`).join('')}</ul><p id="none" class="lead" hidden>No team by that name. Want to <a href="front-office.html#teams">start one</a>?</p>`)}
${band(`<div class="head"><h2>Hubs of PSL</h2><p>The Pro Sports League has ten. We can't explain the last one.</p></div><ul class="hubs">${hubs.map(([n, p, lat, q]) => `<li><a href="${maps(q)}" ${ext}><h3>${n}</h3><p>${p}<br>${lat}</p></a></li>`).join('')}</ul>`, 'ground', 'hubs')}`,
  },

  'orcas.html': {
    title: 'Miami Orcas', desc: 'The Miami Orcas, NFC champions and Ultimate Bowl LVII winners.',
    body: `${band(`<div class="split"><div class="stack"><h1>Miami Orcas</h1><p class="lead">NFC champions. Ultimate Bowl LVII champions. Founded in 1947, and still very much on a diet of other teams.</p><div class="row"><a class="btn" href="front-office.html#agents">Add a player</a><a class="btn line" href="ultimate-bowl.html">Ultimate Bowl LVII</a></div></div>${img('shark.png', 'Orcas logo, a green and black shark with its mouth open', 965, 545, 'fetchpriority="high"')}</div>`)}
<section class="band dark" style="background:${orcas.shell};color:#fff"><div class="in split"><div class="stack"><h2>How they got there</h2><p class="lead">Miami beat the Jacksonville Universe to win the NFC. On October 5, 2023 they faced the Reno Rats at Microsoft Field in Denver, and won it 36–32.</p><p class="lead">Home games are at Pepsi Stadium / Khasan Field in Miami.</p></div>${helmet({ ...orcas, shell: '#14595d' })}</div></section>`,
  },

  'news.html': {
    title: 'News', desc: 'News from around the FNFL.',
    body: band(`<h1 style="margin-bottom:clamp(24px,4vw,48px)">League news</h1>
<article class="story" id="bowl"><div class="pair">${helmet(orcas)}${helmet(rats, { flip: true })}</div><div class="stack"><h2>Orcas win Ultimate Bowl LVII, 36–32</h2><p class="lead">It's over. Miami beat the Reno Rats in Denver.</p><p><a class="more" href="ultimate-bowl.html">See the matchup</a></p></div></article>
<article class="story flip" id="tampa">${img('tampa-waterfront.jpg', 'Tampa waterfront from the air', 1106, 712)}<div class="stack"><h2>Tampa Bay goes <span class="nb">14-0</span> and clinches the NFC</h2><p class="lead">News for Tampa only: the Tampa Bay Sharks are <span class="nb">14-0</span> now.</p><p><a class="more" href="${maps('27.990848,-82.431149')}" ${ext}>Find Tampa's headquarters</a></p></div></article>
<article class="story" id="concord"><div class="pair">${helmet(team('46ers'))}${img('shark.png', 'Shark logo', 965, 545, 'loading="lazy" style="mix-blend-mode:multiply"')}</div><div class="stack"><h2>It's Sharks vs 46ers</h2><p class="lead">The Tampa Bay Sharks are NFC champs. The Concord 46ers are AFC champs. Both cities are ready for the biggest game of the month.</p></div></article>
<article class="story flip" id="hernandez">${img('wildcats-logo.png', 'Fort Worth Cats logo, a snarling wildcat', 960, 539, 'class="logo" loading="lazy"')}<div class="stack"><h2>Russell Hernandez retires after 16 seasons</h2><p class="lead">News from the AFL: Hernandez is done after 16 seasons with the Fort Worth Cats.</p></div></article>
<article class="story" id="conference"><div class="pair">${helmet(orcas)}<h3>NFC champions, 2023</h3></div><div class="stack"><h2>Orcas beat Jacksonville for the NFC</h2><p class="lead">Miami knocked out the Jacksonville Universe to reach the Ultimate Bowl.</p><p><a class="more" href="orcas.html">Go to the Orcas page</a></p></div></article>`),
  },

  'vote.html': {
    title: 'Vote', desc: 'Ultimate Bowl and MVP ballots.',
    body: `${band(`<div class="split" style="margin-bottom:clamp(28px,4vw,56px);align-items:end"><h1>Every vote counts. Mostly.</h1><p class="lead">Two ballots. Each one opens in Google Forms.</p></div><div class="ballots">
<div class="ballot"><h2>Ultimate Bowl</h2><ul><li>${A.city} ${A.name}</li><li>${B.city} ${B.name}</li></ul><a class="btn" href="${ballotUB}" ${ext}>Open the Ultimate Bowl ballot</a></div>
<div class="ballot"><h2>Most Valuable Player</h2><p class="lead" style="margin:22px 0 26px">Voting ran from April 23 to May 10. The polls are closed right now, so check back soon.</p><a class="btn" href="${ballotMVP}" ${ext}>See the MVP ballot</a></div></div>`, 'red')}
${band(`<div class="head"><h2>The race for CEO</h2><p>Voting ran from May 25 to July 6, 2021.</p></div><div class="race"><div>${img('shark.png', 'Shark logo', 965, 545)}<h3>Lukas Osborne</h3></div><div>${img('wildcats-logo.png', 'Wildcat logo', 960, 539)}<h3>Russell Hernandez</h3></div></div>`)}`,
  },

  'shop.html': {
    title: 'Shop', desc: 'FNFL jerseys, helmets and gummy bears.',
    body: `${band(`<div class="custom"><div>${jersey()}</div><form id="jersey-form"><h1 style="font-size:clamp(48px,6vw,88px)">Football Ultimate Jersey</h1><div class="fields">
<label class="wide-f" for="j-team">Team, no extra cost<select id="j-team">${teams.map((t) => `<option value="${t.id}"${t === orcas ? ' selected' : ''}>${t.city} ${t.name}</option>`).join('')}</select></label>
<label for="j-text">Name, $29.99 extra<input id="j-text" maxlength="12" autocomplete="off" placeholder="Optional"></label>
<label for="j-no">Number<input id="j-no" inputmode="numeric" maxlength="2" value="58" autocomplete="off"></label></div>
<div class="row" style="justify-content:space-between"><span class="price" id="j-price">$199.99</span><button class="btn">Add to cart</button></div></form></div>`, 'ground')}
${band(`<div class="goods"><div><div class="pic">${helmet({ shell: '#131f40', stripe: '#ffffff', mask: '#c9202e', decal: 'F' })}</div><h2>FNFL official helmet</h2><div class="row"><span class="price">$39.99</span><button class="btn" data-add="helmet">Add helmet to cart</button></div></div>
<div><div class="pic">${img('shop-gummy-bears.jpg', 'A pile of red, orange, yellow and green gummy bears', 800, 449)}</div><h2>Football Crazy Gummy Bears</h2><div class="row"><span class="price">$6.49</span><button class="btn" data-add="bears">Add bears to cart</button></div></div></div>`)}
${band(`<div class="split"><div class="big" style="font-size:clamp(90px,14vw,200px);line-height:.85">100.7M</div><p class="lead">That's your balance in Spence X coins. You'll be fine.</p></div>`, 'red')}
${json('teams-data', teams.map(({ id, city, name, shell, stripe }) => ({ id, name: city + ' ' + name, shell, stripe })))}`,
  },

  'cart.html': {
    title: 'Cart', desc: 'Your FNFL cart.',
    body: band(`<div id="cart-view"><h1 style="margin-bottom:36px">Your cart</h1><div id="cart"></div><noscript><p>The cart needs JavaScript.</p></noscript></div>
<div id="done" class="split" hidden><div class="stack"><h1>We've got your order</h1><p class="lead">Thanks for shopping! Nothing was charged and nothing is shipping, because this store is make-believe.</p><a class="btn" href="shop.html">Return to shop</a></div>
<dl class="stack lead"><div><dt class="soft">Order number</dt><dd style="overflow-wrap:anywhere"><b>39820138949299929-38</b></dd></div><div><dt class="soft">Carrier</dt><dd><b>FedEx, allegedly</b></dd></div><div><dt class="soft">Last seen</dt><dd><a href="${maps('42.013303,-111.80761')}" ${ext}>42.0133, -111.8076</a></dd></div></dl></div>
<dialog id="sure" aria-labelledby="sure-t"><div class="stack"><h2 id="sure-t">Are you sure?</h2><p>Click yes or no.</p><div class="row"><button class="btn" id="yes">Yes</button><button class="btn line" id="no">No</button></div></div></dialog>`),
  },

  'front-office.html': {
    title: 'Front office', desc: 'Sign free agents, promote and demote people, start or move a team.',
    body: `${band(`<div class="split" style="align-items:end"><h1>Front office</h1><p class="lead">The CEO center. Sign players, move people between leagues, start a team. Moves you make here are saved in this browser only.</p></div>`, 'navy')}
${band(`<div class="head"><h2>Free agents</h2><p>Only four teams are hiring. The rest don't want a player or are full.</p></div>
<table class="agents"><thead><tr><th scope="col">Player</th><th scope="col">Team</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>${agents.map(([n, ok, why], i) => `<tr><td>${n}</td><td>${ok ? `<label class="sr" for="a${i}">Team for ${n}</label><select id="a${i}">${options(hiring)}</select>` : `<span class="soft">${why}</span>`}</td><td><button class="btn" ${ok ? `data-sign="${n}"` : 'disabled'} aria-label="${ok ? 'Sign' : 'Cannot sign'} ${n}">${ok ? 'Sign' : 'Sorry'}</button></td></tr>`).join('')}</tbody></table>`, '', 'agents')}
${band(`<div class="split" style="align-items:start"><form id="move-form"><h2>Promote or demote</h2><div class="fields"><label class="wide-f" for="m-who">Who?<input id="m-who" required maxlength="60" autocomplete="off" placeholder="Full name of person"></label>
<label for="m-dir">Which way?<select id="m-dir"><option>Promote</option><option>Demote</option></select></label><label for="m-league">To which league?<select id="m-league">${options(leagues)}</select></label></div><button class="btn">Make the move</button></form>
<div class="log"><h2 style="margin-bottom:20px">Transactions</h2><p id="log-empty" class="lead">Nothing yet. Go sign somebody.</p><ul id="log" aria-live="polite"></ul></div></div>`, 'navy', 'moves')}
${band(`<div class="split" style="align-items:start"><div class="stack"><h2>Start a new team</h2><p class="lead">You'll need a name, a city and a number of players.</p><a class="btn" href="${formTeam}" ${ext}>Open the new team form</a></div><div class="stack"><h2>Move a team</h2><p class="lead">Same team, new zip code. Rename it while you're at it.</p><a class="btn" href="${formMove}" ${ext}>Open the move form</a></div></div>`, '', 'teams')}`,
  },

  'join.html': {
    title: 'Join', desc: 'How to sign up to play in the FNFL.',
    body: `${img('team-run-out.jpg', 'A football team in white and gold running onto the field behind an American flag', 1280, 719, 'class="cover" fetchpriority="high"')}
${band(`<div class="split" style="align-items:end"><h1>Sign up to play</h1><div class="stack"><p class="lead">Watch the video, then fill in the form. If you can, try getting drafted through college first.</p><div class="row"><a class="btn" href="https://tinyurl.com/signupsnfl" ${ext}>Sign up</a><a class="btn line" href="${formSign}" ${ext}>Sign in to a platform</a></div></div></div>`)}
${band(`<div class="video" data-video="UzJlOlLt794"><button type="button"><svg viewBox="0 0 100 70" aria-hidden="true"><rect width="100" height="70" fill="#fff"/><polygon points="38,18 38,52 68,35" fill="#131f40"/></svg>Play the sign-up video</button><noscript><a href="https://www.youtube.com/watch?v=UzJlOlLt794">Watch on YouTube</a></noscript></div>`, 'ground')}
${band(`<div class="head"><h2>Open spots</h2></div><div class="spots"><div><div class="big">16</div><h3>NKFL</h3><p>Picks on skill, no draft. New players start here.</p></div><div><div class="big">5</div><h3>SNFL</h3><p>Draft only.</p></div><div><div class="big">3</div><h3>FNFL</h3><p>Draft only. Sign up alone and no team will draft you.</p></div></div>`, 'red')}`,
  },

  'gallery.html': {
    title: 'Gallery of Fame', desc: 'Photos from around the league.',
    body: band(`<h1 style="margin-bottom:clamp(24px,4vw,48px)">Gallery of Fame</h1><div class="photos" id="photos">${[
      ['gallery-scrimmage.jpg', 'Two lines facing off before the snap', 474, 316, 'w', 'Concord 46ers, 2015'],
      ['gallery-celebration.jpg', 'A team in white jerseys celebrating with arms raised', 1200, 798, 'w', 'Concord 46ers, 2016'],
      ['gallery-quarterback.jpg', 'A quarterback in a dark jersey looking to throw', 1000, 1400, 't', ''],
      ['gallery-ball-carrier.jpg', 'Number 20 running with the ball past a defender in red', 1200, 798, '', 'Concord 46ers, 2019'],
      ['gallery-runner.jpg', 'A runner in green holding the ball', 1000, 1400, 't', ''],
      ['gallery-tackle.jpg', 'A player in blue tackled by two in yellow', 474, 315, '', ''],
    ].map(([f, alt, w, h, c, cap]) => `<figure class="${c}"><button type="button" aria-label="Enlarge: ${alt}">${img(f, alt, w, h)}</button>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`).join('')}</div>
<dialog class="lightbox" aria-label="Photo"><img alt="" id="big"><div class="row"><span id="cap"></span><span class="row"><button class="btn" id="prev">Previous</button><button class="btn" id="nxt">Next</button><button class="btn" id="shut">Close</button></span></div></dialog>`),
  },

  'calendar.html': {
    title: 'Calendar', desc: 'Every date that matters in the FNFL.',
    body: `${band(`<h1 style="margin-bottom:clamp(24px,4vw,48px)">League calendar</h1><ol class="dates">${dates.map(([y, d, t, s], i) => { const same = i && dates[i - 1][0] === y; return `<li${same ? ' class="same"' : ''}><span class="big yr">${same ? `<span class="sr">${y}</span>` : y}</span><span class="big">${d}</span><div><h3>${t}</h3><p>${s}</p></div></li>`; }).join('')}</ol>`)}
${band(`<div class="live" data-frame="${calendar.replace(/&/g, '&amp;')}"><h2>The live calendar</h2><p class="lead" style="margin:14px 0 22px">The league also keeps a Google Calendar.</p><div class="row"><button class="btn" type="button">Show it here</button><a class="btn line" href="${calendar.replace(/&/g, '&amp;')}" ${ext}>Open in Google Calendar</a></div></div>`, 'ground')}`,
  },

  'faq.html': {
    title: 'FAQ', desc: 'Questions from the FNFL community, answered.',
    body: band(`<div class="split" style="align-items:start;grid-template-columns:minmax(0,1fr)"><h1>Community FAQ</h1><div>${[
      ['When is the Super Bowl?', 'May 7, 2021.'],
      ['When is the next one after Super Bowl 51?', 'July 2, 2021.'],
      ['Where is the headquarters?', `Seattle. <a href="${maps('47.577633,-122.324649')}" ${ext}>Here it is on a map</a>.`],
      ['Do you support new sign-ups?', "Yes, but you'll need to go to NKFL. They have 16 spots, SNFL has 5 and FNFL has 3. FNFL and SNFL are draft-based, so if you sign up as an individual no team will draft you. NKFL and NFKL are skill-based. You can try, but they probably won't accept you."],
      ['What is the link for the sign-ups?', `<a href="https://tinyurl.com/signupsnfl" ${ext}>tinyurl.com/signupsnfl</a>. Please try drafting in through college though.`],
      ['When will the video release?', 'It already has. <a href="join.html">Watch it here</a>.'],
      ['When is the last SNFL game before the post-season?', 'Friday, April 23, 2021.'],
      ['When is April Rock and Roll?', 'It was on April 2, 2021. The next one was April 8, 2022.'],
    ].map(([q, a], i) => `<details${i < 1 ? ' open' : ''}><summary>${q}</summary><p class="lead">${a}</p></details>`).join('')}</div></div>`),
  },
};

const links = [['ultimate-bowl.html', 'Ultimate Bowl'], ['teams.html', 'Teams'], ['news.html', 'News'], ['vote.html', 'Vote'], ['front-office.html', 'Front office'], ['shop.html', 'Shop']];
const here = (f, file) => (f === file ? ' aria-current="page"' : '');
const cols = [
  ['League', [['ultimate-bowl.html', 'Ultimate Bowl'], ['teams.html', 'Teams and stadiums'], ['orcas.html', 'Miami Orcas'], ['news.html', 'News'], ['calendar.html', 'Calendar'], ['gallery.html', 'Gallery of Fame']]],
  ['Take part', [['join.html', 'Sign up to play'], ['vote.html', 'Vote'], ['front-office.html', 'Front office'], ['shop.html', 'Shop'], ['faq.html', 'FAQ']]],
];

export const layout = (file, { title, desc, body }, v) => `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title === 'FNFL' ? 'FNFL' : `${title} | FNFL`}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#131f40">
<link rel="icon" href="assets/images/shield.png">
<link rel="preload" href="assets/fonts/league-gothic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v=${v}">
<script>document.documentElement.className='js'</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="in"><a class="brand" href="index.html"><img src="assets/images/shield.png" alt="" width="326" height="386">FNFL</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${links.map(([f, t]) => `<a href="${f}"${here(f, file)}>${t}</a>`).join('')}<a href="cart.html"${here('cart.html', file)}>Cart<span class="count" id="count"></span></a><a class="btn" href="join.html">Join</a></nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="in"><div class="cols"><div><a class="brand" href="index.html"><img src="assets/images/shield.png" alt="" width="326" height="386">FNFL</a><p>Part of the Pro Sports League.<br>CEO: Lukas Osborne (Sachin Shankar)</p></div>
${cols.map(([h, l]) => `<div><h2>${h}</h2><ul>${l.map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}</ul></div>`).join('')}
<div><h2>Offices</h2><p>1 Sports Drive, Seattle, WA 98101<br>+1 (800) PRO-LEAG</p><p style="margin-top:12px">3 Pro Drive, Auckland, NZ 0622<br>+64 293.394.3239</p><p style="margin-top:12px">3 Pro Way, Melbourne, Victoria, AU 32936<br>+61 647.476.2863</p></div></div>
<p class="legal">©2024 FNFL, Josh David Namari. All rights reserved.</p></div></footer>
<script src="assets/site.js?v=${v}"></script>
</body>
</html>
`;
