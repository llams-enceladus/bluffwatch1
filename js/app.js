const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const link = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} <span class="mono">↗</span></a>` : `<span class="mono">[source link needed]</span>`;
const fmt = d => d ? new Date(d + "T12:00:00").toLocaleDateString("en-US", {year:"numeric",month:"long",day:"numeric"}) : "date not provided";
const topo = `<svg class="topo" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.2">${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M-20 ${60+i*40}Q150 ${20+i*40} 300 ${70+i*40}T620 ${50+i*40}T840 ${80+i*40}"/>`).join("")}</svg>`;

function slot(key, label, r) { const p = (DATA.photos && DATA.photos[key]) || {}; const st = r === "auto" ? "height:100%" : `aspect-ratio:${r || "4/3"}`;
  return p.src ? `<figure class="slot" style="${st}"><img src="${esc(p.src)}" alt="${esc(p.alt || label)}" loading="lazy" style="${st}"><figcaption class="mono">${esc(p.credit)}</figcaption></figure>` : `<div class="slot ph-slot" style="${st}" role="img" aria-label="Image placeholder: ${esc(label)}"><span class="mono">IMAGE PLACEHOLDER<br>${esc(label)}<br><small>DATA.photos["${esc(key)}"]</small></span></div>`; }
function step(n, t, d, url, src, label, r) { return `<section style="padding:48px 0 0"><div class="wrap"><div class="wd ${r?"r":""}" style="border-top:1px solid var(--line);margin:0;padding:40px 0 0"><div class="wv">${slot("mon" + n, label, "auto")}</div><div><p class="bignum" style="font-size:clamp(3rem,8vw,6rem)">${n}</p><h3 class="wh">${t}</h3><p>${d}</p><p class="mono">Source: ${link(url, src)}</p></div></div></div></section>`; }
function articlePage(id, inline) {
  const a = DATA.articles.find(x => x.id === id);
  if (!a) return `<section><div class="wrap"><h1 class="big">Not found</h1><p><a href="#monitoring">← Back to Monitoring</a></p></div></section>`;
  const hero = inline ? `<section class="hero2 d" style="min-height:60svh"><svg class="ctr" viewBox="0 0 1200 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g class="cl" fill="none" stroke="#079FB2" stroke-opacity=".3">${[...Array(9)].map((_,i)=>`<path d="M300 ${20+i*40}Q600 ${-20+i*40} 800 ${40+i*40}T1250 ${10+i*40}"/>`).join("")}</g></svg><div class="wrap"><p class="mono">MONITORING</p><h1 class="big">Read the<br><em>coastline.</em></h1><p class="lead">How Scripps scientists measure a changing coastline. Scroll to read the feature.</p></div></section>` : "";
  let n = 0; const toc = [];
  const body = a.body.map(b => {
    if (b.h || b.hu) { const num = b.h ? String(++n).padStart(2, "0") : "", sid = "s" + toc.length, t = b.h || b.hu; toc.push([sid, (num ? num + " — " : "") + t]); return `<h2 id="${sid}" class="ah">${num ? `<span class="mono">${num} —</span> ` : ""}${esc(t)}</h2>`; }
    if (b.h3) return `<h3 class="ah3">${esc(b.h3)}</h3>`;
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(i => `<li><strong>${esc(i[0])}:</strong> ${esc(i[1])}</li>`).join("")}</ul>`;
    if (b.loc) return `<div class="aloc"><h3>${esc(b.loc[0])}</h3><p>${esc(b.loc[1])}</p></div>`;
    if (b.img) return slot(b.img, b.alt, "16/9");
    if (b.note) return `<div class="notice">${esc(b.note)}</div>`;
    return "";
  }).join("");
  return `${hero}<section class="art-hero"><div class="wrap">${inline ? "" : '<p class="mono"><a href="#monitoring">← MONITORING</a></p>'}<p class="mono" style="margin-top:${inline ? 0 : 40}px;color:var(--teal)">${esc(a.kicker)}</p><h1 class="atitle">${esc(a.title)}</h1><p class="dek">${esc(a.dek)}</p><p class="mono">BY ${esc(a.byline).toUpperCase()} · ${fmt(a.date).toUpperCase()}</p></div></section>
<section style="padding-top:0"><div class="wrap"><div class="agrid"><nav class="atoc" aria-label="In this article"><p class="mono">IN THIS ARTICLE</p>${toc.map(t => `<button onclick="document.getElementById('${t[0]}').scrollIntoView({behavior:'smooth'})">${esc(t[1])}</button>`).join("")}</nav>
<div class="abody">${body}<h2 class="ah" style="font-size:1.4rem">Sources and further reading</h2><ol class="asrc">${a.sources.map(x => `<li><strong>${esc(x.cite)}</strong> ${link(x.url, x.title)}</li>`).join("")}</ol>${inline ? "" : `<p class="mono" style="margin-top:32px"><a href="#monitoring">← Back to Monitoring</a></p>`}</div></div></div></section>`;
}
function updatesHTML(list) {
  if (!list.length) return `<div class="ph">No updates have been posted yet. Check back soon.</div>`;
  return [...list].sort((a,b)=>b.date.localeCompare(a.date)).map(u => `<article class="row"><span class="mono">${fmt(u.date)}<br><span class="tag">${esc(u.category)}</span></span><div><h3>${u.internal ? `<a href="${esc(u.internal)}" style="text-decoration:none">${esc(u.headline)}</a>` : esc(u.headline)}</h3><p>${esc(u.summary)}</p></div><span class="mono">${esc(u.source)}<br>${u.internal ? `<a href="${esc(u.internal)}">Read the article →</a>` : link(u.sourceUrl, "original")}</span></article>`).join("");
}
function resList(arr) { return arr.map(r => `<div class="row"><span class="mono">${esc(r.org)}${r.date ? "<br>" + esc(r.date) : ""}</span><div><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p></div><span>${link(r.url, "Source")}</span></div>`).join(""); }

const GEO = {
  soil: ["Soil and terrace deposits", "A relatively loose cap of soil and younger sediment. It absorbs rain and can be easily eroded by runoff."],
  upper: ["Upper sedimentary rock", "Layered sandstone-type rock. Strength depends on cementation, fractures and how the layers are tilted."],
  lower: ["Lower sedimentary rock", "Older layers that support the bluff above. Material removed here can leave the upper bluff unsupported."],
  seep: ["Groundwater", "Water that infiltrates from above adds weight and can lower strength, especially where it moves along layer boundaries or seeps from the face."],
  beach: ["Beach and wave zone", "Sand can buffer the bluff base. When waves reach the base they remove material and undercut the bluff."]
};
function geo(k) { const g = GEO[k]; $("#geo-info").innerHTML = `<h3>${g[0]}</h3><p>${g[1]}</p><p class="mono">General principle. Local units: see CGS sources.</p>`; document.querySelectorAll(".lay").forEach(e => e.classList.toggle("on", e.dataset.k === k)); }
function failToggle(b) { const on = $("#xs").classList.toggle("failed"); b.textContent = on ? "Reset bluff" : "Simulate a bluff failure"; b.setAttribute("aria-pressed", on); }

const pages = {
home() { const h = DATA.heroImage, P = DATA.photos || {};
  const wd = (n, t, d, to) => `<section class="wds s${n}"><div class="wrap"><div class="wd" style="grid-template-columns:1fr"><div><p class="bignum">0${n}</p><h3 class="wh">${t}</h3><p>${d}</p><a class="more" href="#${to}">Explore ${t} →</a></div></div></div></section>`;
  const phv = i => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Placeholder slide ${i+1} for a bluff photograph"><defs><linearGradient id="sk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ADCE4"/><stop offset="1" stop-color="#079FB2"/></linearGradient></defs><rect width="1600" height="900" fill="url(#sk${i})"/><path d="M0 570H1600V900H0Z" fill="#176F75" fill-opacity=".5"/>${["<path d='M0 430L900 400L980 520L1060 900H0Z' fill='#176F75' fill-opacity='.9'/>","<path d='M640 390L1600 420V900H760L700 520Z' fill='#176F75' fill-opacity='.9'/>","<path d='M0 520Q500 450 900 480L1000 620L1100 900H0Z' fill='#176F75' fill-opacity='.9'/><path d='M900 560L1600 540V900H1000Z' fill='#176F75' fill-opacity='.45'/>"][i]}</svg>`;
  const slides = [...(h.src ? [h] : []), ...DATA.heroSlides.filter(x => x.src)];
  const slideHTML = slides.length ? slides.map(x => `<div class="slide" data-cap="${esc(x.credit)}"><img src="${esc(x.src)}" alt="${esc(x.alt)}"></div>`).join("") : [0,1,2].map(i => `<div class="slide" data-cap="PLACEHOLDER SLIDE ${i+1} · ADD CREDITED BLUFF PHOTOS TO DATA.heroSlides">${phv(i)}</div>`).join("");
  return `
<section class="ph1"><div class="slides" data-p=".12" aria-roledescription="carousel" aria-label="Photographs of Encinitas bluffs">${slideHTML}</div>
<div class="inner"><div class="topl mono"><span>ENCINITAS, CALIFORNIA</span></div>
<h1 class="org2">${esc(DATA.org.name)}</h1>
<div class="botl"><p class="sub2">A community-focused coastal monitoring and education initiative.</p></div></div></section>

<section class="alt lr"><div class="wrap"><div class="rl mono"><span>01 / 03</span><span>LATEST RESEARCH &amp; UPDATES</span></div>
<h2 class="mega" style="font-size:clamp(3rem,9vw,8rem)">Latest research<br>&amp; updates</h2>
<div class="lrgrid"><div class="lrl">${updatesHTML(DATA.updates)}</div><aside class="feat2"><p class="mono">FEATURED</p><p class="ft">${esc(DATA.featured.text)}</p><p class="mono">${esc(DATA.featured.source)} ${DATA.featured.url ? link(DATA.featured.url, "source") : ""}</p></aside></div></div></section>

<section style="padding:0"><a class="band b1" href="#monitoring"><div class="wrap"><b>Monitoring</b><span class="mono">READ THE FEATURE →</span></div></a><a class="band b2" href="#science"><div class="wrap"><b>Science</b><span class="mono">GEOLOGY OF THE BLUFFS →</span></div></a><a class="band b3" href="#safety"><div class="wrap"><b>Safety</b><span class="mono">STAY SAFE ON THE COAST →</span></div></a><a class="band b4" href="#resources"><div class="wrap"><b>Resources &amp; About</b><span class="mono">COMMUNITY RESOURCES →</span></div></a></section>

<section id="who" class="g12"><div class="wrap"><div class="rl mono"><span>02 / 03</span><span>WHO WE ARE</span></div>
<div class="cols"><h2 class="mega">Who<br>we are</h2><div class="c2"><p class="intro">A community-focused coastal monitoring and education initiative.</p><p class="mstate">We aim to bridge the gap between coastal science and community awareness by providing accessible research, educational resources, and reliable information about the changing Encinitas coastline. By connecting coastal monitoring with community awareness, we hope to help Encinitas residents better understand the geological processes shaping their coastline.</p></div></div></div></section>

<section style="padding-bottom:40px"><div class="wrap"><div class="rl mono"><span>03 / 03</span><span>WHAT WE DO</span></div><h2 class="huge">What We Do</h2></div></section>
${wd(1,"Community Resources","Safety guidance and official links to help residents and visitors understand coastal conditions and stay safe.","resources")}
${wd(2,"Geological Education","Explaining the geological processes that shape and change the coastline.","science")}
${wd(3,"Coastal Monitoring","Making published coastal bluff survey information and observations easier to find and understand.","monitoring")}
${P.band && P.band.src?`<section style="padding:0;overflow:hidden"><img data-p=".05" src="${esc(P.band.src)}" alt="${esc(P.band.alt)}" style="width:100%;height:70vh;object-fit:cover;display:block" loading="lazy"><p class="mono wrap">${esc(P.band.credit)}</p></section>`:""}



`; },

monitoring() { return articlePage(DATA.articles[0].id, true); },

science() { return `
<section class="hero2 d" style="min-height:60svh"><svg class="ctr" viewBox="0 0 1200 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g class="cl" fill="none" stroke="#079FB2" stroke-opacity=".3">${[...Array(9)].map((_,i)=>`<path d="M300 ${20+i*40}Q600 ${-20+i*40} 800 ${40+i*40}T1250 ${10+i*40}"/>`).join("")}</g></svg><div class="wrap"><p class="mono">GEOLOGICAL EDUCATION</p><h1 class="big">The science<br>of <em>bluffs.</em></h1><p class="lead">The geology and processes behind coastal bluff erosion and failure.</p></div></section>
<section class="sci"><div class="wrap"><div class="rl mono"><span>THE PROCESSES</span><span>EROSION · FAILURE</span></div>
<h2 class="mega" style="font-size:clamp(2.6rem,8vw,7rem)">Why bluffs<br>retreat</h2>
<div style="margin-top:48px">
<div class="row" style="grid-template-columns:90px 1fr"><span class="num">01</span><div><h3>What geological materials make up local coastal bluffs?</h3>
<p style="max-width:48em">The coastal bluffs around Encinitas are made up of sedimentary rocks such as sandstone, siltstone, and claystone, often covered by younger layers of soil and loose sediment. These materials vary in strength, meaning some layers erode faster than others. Over time, this can leave harder sections exposed or unsupported.</p>
<p style="max-width:48em">Three natural processes shape the bluffs: weathering, which breaks rock down in place; erosion, which carries material away; and deposition, which occurs when that material settles somewhere new.</p>
<ul class="disc">
<li>Physical weathering: Salt, waves, and repeated wetting and drying gradually crack and loosen rock.</li>
<li>Chemical weathering: Water reacts with minerals inside the cliffs and can weaken the material holding rock grains together.</li>
<li>Biological weathering: Plant roots and burrowing animals widen cracks and loosen soil.</li>
</ul>
<p style="max-width:48em">Over time, these processes change the shape of the bluff and make some areas more vulnerable to erosion.</p>
</div></div>
<div class="row" style="grid-template-columns:90px 1fr"><span class="num">02</span><div><h3>How does wave action contribute to erosion?</h3>
<p style="max-width:48em">Waves gradually wear away the base of coastal bluffs by removing loose sediment and breaking down exposed rock. Over time, this can create an indentation called a wave-cut notch, leaving the material above with less support and making the bluff more vulnerable to collapse.</p>
<p style="max-width:48em">Beaches help protect the coastline by absorbing some of the energy from incoming waves. However, waves and currents constantly move sand along the shore, and when more sand is carried away than replaced, beaches become narrower and waves can reach the bluff more often.</p>
<p style="max-width:48em">Weather patterns also influence erosion. El Niño can bring changes in winter storms and wave activity along California, while climate change contributes to long-term sea-level rise. Both can affect how frequently and how strongly waves reach the shoreline.</p>
</div></div>
<div class="row" style="grid-template-columns:90px 1fr"><span class="num">03</span><div><h3>How does groundwater affect bluff stability?</h3>
<p style="max-width:48em">Rainwater can soak into coastal bluffs, adding weight to the slope and increasing pressure within cracks and spaces between sediment grains. As water moves through the ground, it can also weaken certain layers, making it easier for sections of the bluff to slide.</p>
<p style="max-width:48em">Water flowing over the surface creates another form of erosion. Runoff can wash away loose soil, forming small channels called rills that may eventually develop into larger gullies.</p>
<p style="max-width:48em">Human activities can contribute to these problems:</p>
<ul class="disc">
<li>Irrigation and drainage: Overwatering, leaking pipes, and runoff from streets and rooftops can introduce additional water into the ground.</li>
<li>Vegetation removal: Plant roots help hold soil together, so removing vegetation can leave the surface more vulnerable to erosion.</li>
</ul>
<p style="max-width:48em">Groundwater does not always cause bluff failure on its own, but it can make an already unstable slope more vulnerable.</p>
</div></div>
<div class="row" style="grid-template-columns:90px 1fr"><span class="num">04</span><div><h3>What causes sudden bluff failures?</h3>
<p style="max-width:48em">A bluff failure happens when the forces pulling soil and rock downhill become stronger than the forces holding them in place. This can happen when waves remove material from the base, rainfall adds weight to the slope, or groundwater weakens the layers within it. When these factors combine, a section of the bluff may suddenly slide or collapse, sometimes with little visible warning.</p>
<p style="max-width:48em">After a collapse, waves and currents gradually break apart and carry away the fallen material, exposing the base of the bluff to further erosion. Although these failures are a natural part of coastal change, they can threaten nearby homes, roads, railways, public access areas, and people on the beach.</p>
</div></div>
<div class="row" style="grid-template-columns:90px 1fr"><span class="num">05</span><div><h3>How can people respond to coastal erosion?</h3>
<p style="max-width:48em">Coastal erosion is a natural process, and sediment from eroding bluffs can contribute to the sand found on nearby beaches. This makes coastal management complicated because solutions that protect one area can sometimes affect neighboring sections of the shoreline.</p>
<p style="max-width:48em">Some common approaches include:</p>
<ul class="disc">
<li>Better drainage and native plants: Help reduce surface runoff and excess water entering the ground, but cannot prevent wave erosion.</li>
<li>Beach nourishment: Adds sand to widen beaches and create a buffer against waves, but can be expensive and requires ongoing maintenance.</li>
<li>Seawalls: Protect specific areas from direct wave action, but can interfere with natural sand movement and contribute to beach narrowing.</li>
<li>Managed retreat: Moves buildings and infrastructure farther inland, reducing exposure to erosion while allowing the coastline to change naturally.</li>
</ul>
<p style="max-width:48em">Each approach has benefits and limitations, and the best option depends on local conditions, environmental impacts, and the needs of the surrounding community.</p>
</div></div>
</div></div></section>
<section class="tl"><div class="wrap"><h2>How scientists measure change</h2>${DATA.techniques.map((t,i)=>`<details><summary><span class="mono">0${i+1}</span> &nbsp; ${t[0]}</summary><p>Measures: ${t[1]}</p><p>${t[2]}</p><p>Equipment: ${t[3]}</p><p>What we learn: ${t[4]}</p></details>`).join("")}</div></section>`; },

safety() { return `
<section class="hero2 d" style="min-height:60svh"><svg class="ctr" viewBox="0 0 1200 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g class="cl" fill="none" stroke="#079FB2" stroke-opacity=".3">${[...Array(9)].map((_,i)=>`<path d="M300 ${20+i*40}Q600 ${-20+i*40} 800 ${40+i*40}T1250 ${10+i*40}"/>`).join("")}</g></svg><div class="wrap"><p class="mono">COASTAL SAFETY</p><h1 class="big">Bluff<br><em>Safety.</em></h1><div class="notice" style="max-width:34em">This site is not an official warning service. For closures, alerts and emergencies use the official sources below. In an emergency, call 911.</div></div></section>
<section><div class="wrap"><div><h2 style="font-size:clamp(2rem,4vw,3.2rem)">Why bluffs are hazardous</h2><p>The coastline of Encinitas is known for its steep sandstone bluffs, but these cliffs are also an ongoing safety concern. Waves, rainfall, and groundwater gradually weaken the bluffs, sometimes causing large sections to collapse with little warning. These failures can put beachgoers, nearby homes, roads, railways, and public access areas at risk.</p><p>Several locations in Encinitas have experienced significant bluff failures:</p><h3>Beacon’s Beach — A Recent Example of Bluff Instability</h3><p>Beacon’s Beach in Leucadia is a clear example of the ongoing risks with coastal bluff erosion in Encinitas. The surrounding beaches have experienced repeated landslide activity, including major damage in 2022 and in 2024. Most recently in November 2026, high tides, waves, and recent storms contributed to further damage along the bluff. The lowest section of the beach access trail collapsed, and significant cracks were discovered near the upper portion of the trail.</p><p>The City of Encinitas temporarily closed the trail while engineers assessed the stability of the site. Following an inspection, the parking lot, sidewalk, and observation area reopened on December 11, 2026. However, the beach access trail remains closed because of continued safety concerns.</p><p>Beacon’s demonstrates how bluff instability can affect more than the natural landscape. It can also damage public infrastructure, restrict beach access, and create safety concerns for the surrounding community. The repeated failures at this location highlight the importance of monitoring coastal bluffs and understanding how quickly conditions can change.</p><ul class="disc"><li>Grandview Beach: A major bluff failure in 2019 resulted in the deaths of three people. More recently, another collapse in September 2026 led to the closure of beach access.</li><li>Cardiff-by-the-Sea: The coastline is vulnerable to erosion and coastal flooding, particularly as narrower beaches allow waves to reach the base of the bluffs more frequently.</li></ul><p>These events show why bluff safety is an important issue for the Encinitas community. The City has installed warning signs and increased public education to help people recognize the risks. Visitors should follow posted closures, avoid standing or sitting directly beneath the bluffs, and stay away from unstable bluff edges.</p></div></div></section>
<section class="alt"><div class="wrap"><h2>Staying safe</h2>${[["Stay back from the edge","Keep well away from the top; edges can be undercut."],["Avoid the base of cliffs","10-foot rule: stay at least 10 feet from the base of the bluffs, and farther when you can. Do not sit or linger beneath steep or unstable bluffs."],["Respect barriers and closures","Posted signs and barriers exist for a reason."],["Follow official access instructions","Use designated beach access."],["Check before you go","Look at official sources for warnings before visiting."]].map((g,i)=>`<div class="row" style="grid-template-columns:90px 1fr"><span class="num">0${i+1}</span><div><h3>${g[0]}</h3><p>${g[1]}</p></div></div>`).join("")}</div></section>
<section><div class="wrap"><h2>Official warnings and resources</h2>${resList(DATA.safety.map(x=>({title:x.title,org:x.org,desc:x.desc,url:x.url})))}</div></section>`; },

resources() {
  const groups = [...new Set(DATA.sources.map(s => s.group))];
  return `<section class="hero2 d lib"><svg class="ctr" viewBox="0 0 1200 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g class="cl" fill="none" stroke="#079FB2" stroke-opacity=".3">${[...Array(9)].map((_,i)=>`<path d="M300 ${20+i*40}Q600 ${-20+i*40} 800 ${40+i*40}T1250 ${10+i*40}"/>`).join("")}</g></svg><div class="wrap"><p class="mono">RESOURCES &amp; ABOUT</p><h1 class="big">Resources<br><em>&amp; About.</em></h1></div></section>
<section><div class="wrap"><h2>Community resources</h2><p style="max-width:40em">Where to get reliable, official information about the Encinitas coast.</p>${resList(DATA.safety)}</div></section>
<section class="alt"><div class="wrap"><h2>Scientific Sources</h2>${groups.map(g=>`<h3 class="mono" style="margin-top:40px">${esc(g).toUpperCase()}</h3>${resList(DATA.sources.filter(s=>s.group===g))}`).join("")}</div></section>
<section class="alt"><div class="wrap"><h2>About the Initiative</h2>
<h3 class="mono" style="margin-top:24px">OUR MISSION</h3>
<p class="mstate">We aim to bridge the gap between coastal science and community awareness by providing accessible research, educational resources, and reliable information about the changing Encinitas coastline. By connecting coastal monitoring with community awareness, we hope to help Encinitas residents better understand the geological processes shaping their coastline.</p>
<p><strong>${esc(DATA.org.name)}</strong> is an independent, student-led educational initiative. It is <strong>not</strong> an official Scripps Institution of Oceanography or City of Encinitas platform.</p>
<p>We created this project to make coastal science more accessible. Our goals are to explain how bluffs change, share published survey information with clear sources, and encourage safe behavior near the coast.</p>
</div></section>
<section class="alt" id="disclaimer"><div class="wrap"><h2>Disclaimer</h2><ul class="disc">
<li><strong>Independent.</strong> BluffWatch is an independent, student-led educational initiative. It is not affiliated with, sponsored by, or endorsed by Scripps Institution of Oceanography, UC San Diego, the City of Encinitas, or any government agency. Those names are used only to identify the sources of public information.</li>
<li><strong>Educational purposes only.</strong> Content is for general educational and informational purposes. It is not professional geological, engineering, legal, real-estate or safety advice.</li>
<li><strong>Not a warning or hazard assessment.</strong> This site is not an emergency warning service, hazard assessment, or closure notice. Bluffs can fail without warning. Do not use this site to decide whether it is safe to be on or near a beach or bluff. Follow posted signs and official closures, and call 911 in an emergency.</li>
<li><strong>Past conditions, not real time.</strong> Survey information and research summaries describe conditions on the dates given. They may be outdated and do not show current conditions.</li>
<li><strong>No warranty.</strong> We work to summarize published sources accurately and link to the originals, but content is provided “as is,” without warranties of any kind about accuracy, completeness or fitness for a purpose. Where this site differs from an original source, the original governs.</li>
<li><strong>Third-party content.</strong> Links lead to sites we do not control, and we are not responsible for their content. Photographs, data and publications remain the property of their owners and are credited where shown.</li>
<li><strong>Assumption of risk and limitation of liability.</strong> Visiting coastal areas carries inherent risk. To the fullest extent permitted by law, BluffWatch and its student members are not liable for any loss, injury or damage arising from use of, or reliance on, this site.</li></ul></div></section>
<section><div class="wrap"><h2>Contact</h2><p>For general questions, educational collaboration or community partnerships:</p><p class="mono"><a href="mailto:${esc(DATA.org.contact)}">${esc(DATA.org.contact)}</a></p><p class="mono">Instagram: <a href="https://www.instagram.com/${esc(DATA.org.instagram)}/" target="_blank" rel="noopener noreferrer">@${esc(DATA.org.instagram)}</a></p></div></section>`; }
};

/* Map: schematic plot from verified coordinates only */
function drawMap() {
  const box = $("#mapbox"); if (!box) return;
  const L = DATA.locations.filter(l => l.verified && l.lat != null && l.lng != null);
  const b = {n:33.08, s:32.97, w:-117.32, e:-117.26};
  const x = lng => 60 + (lng - b.w) / (b.e - b.w) * 480, y = lat => 20 + (b.n - lat) / (b.n - b.s) * 360;
  box.innerHTML = `<svg class="map" viewBox="0 0 600 400" role="img" aria-label="Schematic map of the Encinitas coast with survey markers">${[33.06,33.04,33.02,33.00].map(t=>`<line x1="60" x2="540" y1="${y(t)}" y2="${y(t)}" stroke="#26363A" stroke-opacity=".14"/><text x="6" y="${y(t)+4}" font-size="10" font-family="IBM Plex Mono" fill="currentColor">${t.toFixed(2)}°N</text>`).join("")}<g class="cl" fill="none" stroke="#079FB2" stroke-opacity=".4">${[0,1,2,3,4].map(i=>`<path d="M${200+i*30} 0Q${260+i*20} 120 ${230+i*30} 200T${260+i*30} 400"/>`).join("")}</g><path d="M200 0Q260 120 230 200T260 400" fill="none" stroke="#FF914D" stroke-width="4"/><rect class="scan" x="0" y="0" width="3" height="400" fill="#079FB2" opacity=".5"/><text x="40" y="200" font-size="12" fill="currentColor">Pacific Ocean</text><text x="400" y="200" font-size="12" fill="currentColor">Land</text><text x="14" y="392" font-size="11" fill="currentColor">Schematic, not to scale. Positions come only from verified data.</text>
${L.map(l=>`<g tabindex="0" role="button" aria-label="${esc(l.name)}" data-id="${esc(l.id)}" style="cursor:pointer"><circle class="pulse" cx="${x(l.lng)}" cy="${y(l.lat)}" r="9" fill="none" stroke="#FF914D" stroke-width="2"/><circle cx="${x(l.lng)}" cy="${y(l.lat)}" r="9" fill="#FF914D" stroke="#fff" stroke-width="3"/><text x="${x(l.lng)+14}" y="${y(l.lat)+4}" font-size="12" fill="currentColor">${esc(l.name)}</text></g>`).join("")}</svg>
<p class="mono"><span style="color:#FF914D">●</span> Verified survey location &nbsp; <span style="color:#FF914D">━</span> Schematic shoreline</p>
${L.length ? "" : `<div class="ph"><strong>Empty state.</strong> No verified locations yet. Add them to <code>DATA.locations</code> with coordinates from survey records.</div>`}`;
  box.querySelectorAll("g[data-id]").forEach(g => {
    const show = () => { const l = L.find(q => q.id === g.dataset.id); const ss = DATA.surveys.filter(s => s.locationId === l.id);
      $("#locinfo").innerHTML = `<h3>${esc(l.name)}</h3><p>${esc(l.description)}</p>${ss.length ? `<ul>${ss.map(s=>`<li>${fmt(s.surveyDate)} — ${link(s.sourceUrl, s.title)}</li>`).join("")}</ul>` : "<p>No surveys linked yet.</p>"}`; };
    g.onclick = show; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } };
  });
}
/* Chart: only real numeric records, one series per location+type+units */
function drawChart() {
  const box = $("#chartbox"); if (!box) return;
  const num = DATA.surveys.filter(s => typeof s.value === "number");
  if (!num.length) { box.innerHTML = `<div class="ph"><strong>No chart yet.</strong> No verified measurements have been entered, and we do not display sample or fake data. Add surveys with a numeric <code>value</code> and <code>units</code> to <code>DATA.surveys</code>.</div>`; return; }
  const key = s => [s.locationId, s.measurementType, s.units, s.method].join("|");
  const groups = {}; num.forEach(s => (groups[key(s)] ||= []).push(s));
  box.innerHTML = Object.values(groups).map(g => {
    g.sort((a,b) => a.surveyDate.localeCompare(b.surveyDate));
    const t = d => new Date(d).getTime(), t0 = t(g[0].surveyDate), t1 = t(g[g.length-1].surveyDate) || t0 + 1, vs = g.map(s => s.value), lo = Math.min(...vs, 0), hi = Math.max(...vs, 1);
    const X = d => 50 + (t1 === t0 ? .5 : (t(d) - t0) / (t1 - t0)) * 500, Y = v => 170 - (v - lo) / (hi - lo || 1) * 140;
    return `<div class="card" style="margin-bottom:14px"><h3>${esc(g[0].measurementType)} (${esc(g[0].units)})</h3><svg class="map" viewBox="0 0 600 200" role="img" aria-label="Chart of ${esc(g[0].measurementType)} over survey dates"><polyline fill="none" stroke="#176F75" stroke-width="2" points="${g.map(s=>X(s.surveyDate)+","+Y(s.value)).join(" ")}"/>${g.map(s=>`<circle cx="${X(s.surveyDate)}" cy="${Y(s.value)}" r="5" fill="#FF914D"><title>${esc(s.surveyDate)}: ${s.value} ${esc(s.units)}</title></circle>`).join("")}</svg><p class="mono">Location: ${esc(g[0].locationId)} · Method: ${esc(g[0].method)} · Sources: ${g.map(s=>link(s.sourceUrl,s.surveyDate)).join(", ")}</p>${g.some(s=>s.notes)?`<p>${esc(g.map(s=>s.notes).filter(Boolean).join(" "))}</p>`:""}</div>`;
  }).join("");
}

function fx() {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches; if (rm) return;
  const els = document.querySelectorAll("main section .wrap > *"); els.forEach(e => e.classList.add("rv"));
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold: .1});
  els.forEach(e => io.observe(e));
}
addEventListener("scroll", () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const y = scrollY; document.querySelectorAll("[data-p]").forEach(e => e.style.transform = `translateY(${y * e.dataset.p}px)`); }, {passive: true});
let slT = null, slI = 0, slPaused = false;
function slideShow(i) { const sl = document.querySelectorAll(".slide"); if (!sl.length) return; slI = (i + sl.length) % sl.length; sl.forEach((e, k) => e.classList.toggle("on", k === slI)); document.querySelectorAll(".dt").forEach((e, k) => e.setAttribute("aria-current", k === slI)); const c = $("#slcap"); if (c) c.textContent = sl[slI].dataset.cap || ""; const n = $("#slct"); if (n) n.textContent = `0${slI + 1} / 0${sl.length}`; }
function slideInit() { clearInterval(slT); const sl = document.querySelectorAll(".slide"); if (!sl.length) return; slPaused = matchMedia("(prefers-reduced-motion: reduce)").matches; slideShow(0); slT = setInterval(() => { if (!slPaused && sl.length > 1) slideShow(slI + 1); }, 5000); }
function route() {
  const r = (location.hash.slice(1) || "home"); const isArt = r.startsWith("article-"); const p = isArt ? "monitoring" : (pages[r] ? r : "home");
  $("#main").innerHTML = isArt ? articlePage(r.slice(8)) : pages[p](); document.title = isArt ? (((DATA.articles.find(x => x.id === r.slice(8)) || {}).title || "Article") + " · BluffWatch") : (p === "home" ? "" : p[0].toUpperCase() + p.slice(1) + " · ") + "BluffWatch";
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", "false");
  drawMap(); drawChart(); fx(); slideInit(); const hl = $("#herologo"); if (hl) hl.src = $(".brand img").src; window.scrollTo(0, 0); document.body.classList.toggle("home", p === "home"); document.body.classList.remove("scrolled");
}
$("#menu").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#menu").setAttribute("aria-expanded", o); };
addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 40), {passive: true});
addEventListener("hashchange", route); route();