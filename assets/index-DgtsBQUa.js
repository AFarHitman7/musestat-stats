(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=!1,t=null;async function n(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok){let e=`${t.status} ${t.statusText}`;try{e=(await t.json()).detail||e}catch{}throw Error(e)}return t.json()}function r(){return e}async function i(r=!1){if(t&&!r)return t;if(!window.__MUSESTAT_STATIC__)try{return t=await n(`/api/meta`),e=!1,t}catch{}let i=await n(`./data/index.json`);return t={version:String(i.version),generated_at:i.generated_at,timezone:i.timezone,ranges:i.ranges,years:i.years,compare:!1,static:!0,recent_limit:i.recent_limit},e=!0,t}async function a(t,r=`all`){return n(e?`./data/dashboard-${t.replace(`:`,`-`)}.json`:`/api/dashboard?range=${encodeURIComponent(t)}&source=${encodeURIComponent(r)}`)}async function o(t){return n(e?`./data/wrapped-${t}.json`:`/api/wrapped?year=${t}`)}async function s(t){if(e)throw Error(`Taste matching needs the private dashboard. Start MuseStat on your laptop to compare.`);let n=await fetch(`/api/compare`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(t)});if(!n.ok){let e=`Comparison failed.`;try{e=(await n.json()).detail||e}catch{}throw Error(e)}return n.json()}async function c(){if(e)throw Error(`Status is only available on the private dashboard.`);return n(`/api/status`)}var l=new Intl.NumberFormat(`en-US`);function u(e){return l.format(Math.round(e||0))}function d(e){if(!e)return`0 h`;let t=e/3600;return t<1?`${Math.round(e/60)} min`:t<100?`${t.toFixed(1)} h`:`${u(t)} h`}function f(e,t,n){if(!e||!t)return`No plays yet`;let r=new Date(e),i=new Date(t),a=new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(r)===new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(i);return`${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,...a?{}:{year:`numeric`},...n?{timeZone:n}:{}}).format(r)} — ${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,...n?{timeZone:n}:{}}).format(i)}`}function p(e){return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`}).format(new Date(e+`T12:00:00`))}function m(e){return new Intl.DateTimeFormat(`en-GB`,{month:`short`}).format(new Date(`${e}-02T12:00:00`))}function h(e){if(!e)return`never`;let t=new Date(e);return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(t)}function g(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function _(e,t){return`<span class="dot dot-${g(e)}" aria-hidden="true"></span>${t?`<span class="dot-label">${g(t)}</span>`:``}`}function v(e,t,n=``){return`<div class="section-head">
    <p class="eyebrow">${g(e)}</p>
    <h2>${g(t)}</h2>
    ${n?`<p class="section-sub">${g(n)}</p>`:``}
  </div>`}function y(e,t,n=``,r=``){return`<div class="stat ${r?`stat-${r}`:``}">
    <span class="stat-label">${g(e)}</span>
    <strong class="stat-value">${t}</strong>
    ${n?`<span class="stat-note">${n}</span>`:``}
  </div>`}function b(e){return`<div class="empty"><p>${g(e)}</p></div>`}var x=`#ff9b7a`,S=`#91a7ff`;function ee(e,t=190,n=`week`){if(!e.length)return`<div class="empty">No timeline data yet.</div>`;let r={top:18,right:8,bottom:28,left:34},i=920-r.left-r.right,a=t-r.top-r.bottom,o=e.map(e=>e.musicbee+e.navidrome),s=Math.max(1,...o),c=i/e.length,l=Math.max(2,Math.min(14,c*.72)),u=[0,.5,1].map(e=>{let t=r.top+a*(1-e);return`<line x1="${r.left}" x2="${920-r.right}" y1="${t}" y2="${t}" class="grid"/>
        <text x="${r.left-8}" y="${t+3}" text-anchor="end" class="axis">${Math.round(s*e)}</text>`}).join(``),d=e.map((e,t)=>{let n=r.left+t*c+(c-l)/2,i=e.musicbee+e.navidrome,o=e.musicbee/s*a,u=e.navidrome/s*a,d=r.top+a-o-u,f=`${p(e.date)} · ${i} ${i===1?`play`:`plays`} · MusicBee ${e.musicbee} · Navidrome ${e.navidrome}`;return`<g class="week" data-label="${g(f)}">
        <rect x="${r.left+t*c}" y="${r.top}" width="${c}" height="${a}" fill="transparent"/>
        ${e.musicbee?`<rect x="${n}" y="${r.top+a-o}" width="${l}" height="${o}" rx="1.5" fill="${x}"/>`:``}
        ${e.navidrome?`<rect x="${n}" y="${d}" width="${l}" height="${u}" rx="1.5" fill="${S}"/>`:``}
        <title>${g(f)}</title>
      </g>`}).join(``),f=``;return`<div class="ribbon-wrap">
    <svg class="ribbon" viewBox="0 0 920 ${t}" role="img" aria-label="Plays over time, split by MusicBee and Navidrome">
      ${u}${d}${e.map((e,n)=>{let i=e.date.slice(0,4);return i!==f||n===0?(f=i,`<text x="${r.left+n*c}" y="${t-8}" class="axis axis-strong">${e.date.slice(0,4)}</text>`):``}).join(``)}
    </svg>
    <div class="ribbon-readout" data-readout>Hover a ${n} to inspect it.</div>
  </div>`}function C(e){let t=e.querySelector(`.ribbon`),n=e.querySelector(`[data-readout]`);if(!t||!n)return;let r=Array.from(t.querySelectorAll(`.week`)),i=e=>{let t=e.closest(`.week`);t&&(n.textContent=t.dataset.label??``,r.forEach(e=>e.classList.toggle(`is-active`,e===t)))};t.addEventListener(`pointermove`,e=>i(e.target)),t.addEventListener(`pointerdown`,e=>i(e.target)),t.addEventListener(`pointerleave`,()=>{r.forEach(e=>e.classList.remove(`is-active`)),n.textContent=`Hover a period to inspect it.`})}function w(e,t){let n=Array.from({length:24},(e,t)=>t),r=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],i=r.map((n,r)=>e[r].map((e,r)=>{let i=t?e/t:0,a=`${n} ${String(r).padStart(2,`0`)}:00 · ${e} ${e===1?`play`:`plays`}`;return`<div class="heat-cell" style="--i:${i.toFixed(3)}" title="${g(a)}" aria-label="${g(a)}"></div>`}).join(``)).join(``);return`<div class="heat-scroll">
    <div class="heatmap" role="img" aria-label="Listening heatmap by weekday and hour">
      <div class="heat-y">${r.map(e=>`<span>${e}</span>`).join(``)}</div>
      <div class="heat-grid">${i}</div>
      <div class="heat-x">${n.map(e=>`<span>${e%3==0?e===0?`12a`:e===12?`12p`:e>12?`${e-12}p`:`${e}a`:``}</span>`).join(``)}</div>
    </div>
  </div>`}function T(e,t=170){if(!e.length)return`<div class="empty">No monthly data yet.</div>`;let n={top:12,right:8,bottom:26,left:30},r=920-n.left-n.right,i=t-n.top-n.bottom,a=Math.max(1,...e.map(e=>e.musicbee+e.navidrome)),o=r/e.length,s=Math.max(3,Math.min(34,o*.64)),c=e.map((e,t)=>{let r=e.musicbee+e.navidrome,c=n.left+t*o+(o-s)/2,l=e.musicbee/a*i,u=e.navidrome/a*i;return`<g>
        <rect x="${c}" y="${n.top+i-l}" width="${s}" height="${l}" fill="${x}" rx="2"/>
        <rect x="${c}" y="${n.top+i-l-u}" width="${s}" height="${u}" fill="${S}" rx="2"/>
        <title>${g(`${e.month}: ${r} plays`)}</title>
      </g>`}).join(``),l=e.map((r,i)=>i%(e.length>18?3:1)==0?`<text x="${n.left+i*o+o/2}" y="${t-8}" text-anchor="middle" class="axis">${g(m(r.month))}</text>`:``).join(``);return`<svg class="monthly" viewBox="0 0 920 ${t}" role="img" aria-label="Monthly plays by source">
    <line x1="${n.left}" x2="${920-n.right}" y1="${n.top+i}" y2="${n.top+i}" class="grid"/>
    ${c}${l}
  </svg>`}function E(e,t){let n=Math.max(0,Math.min(100,e)),r=2*Math.PI*58,i=r*(1-n/100);return`<div class="ring-wrap">
    <svg class="ring" viewBox="0 0 150 150" role="img" aria-label="${g(`${t}: ${n}%`)}">
      <circle cx="75" cy="75" r="58" class="ring-track"/>
      <circle cx="75" cy="75" r="58" class="ring-value" stroke-dasharray="${r}" stroke-dashoffset="${i}"/>
    </svg>
    <div class="ring-copy"><strong>${Math.round(n)}%</strong><span>${g(t)}</span></div>
  </div>`}function D(e,t){let n=e.summary,r=e.meta.range,i=r.key===`7d`||r.key===`30d`,a=i?e.series.daily:e.series.weekly,o=f(e.meta.coverage.start,e.meta.coverage.end,e.meta.timezone),s=e.sources.map(e=>{let t=e.id===`musicbee`?`the room`:`the pocket`,n=e.id===`musicbee`?`${u(e.plays)} dated plays${e.legacy?` + ${u(e.legacy)} before tracking`:``}`:`${u(e.plays)} plays recorded by Navidrome`;return`<article class="source-card source-${e.id}">
        <div class="source-top">
          <span class="source-title">${_(e.id,e.label)}</span>
          <span class="source-place">${t}</span>
        </div>
        <strong class="source-count">${u(e.plays)}</strong>
        <span class="source-note">${n}</span>
        <div class="source-bar"><span style="width:${e.share}%"></span></div>
        <div class="source-foot">
          <span>${e.share}% of recorded plays</span>
          <span>${e.status===`ok`?`synced ${h(e.last_sync??null)}`:`not synced yet`}</span>
        </div>
      </article>`}).join(``),c=e.top.tracks.slice(0,10),l=Math.max(1,...c.map(e=>e.plays+e.legacy)),p=c.map((e,t)=>O(e,t,l)).join(``),m=e.recent.slice(0,8).map(e=>`<li class="recent-row">
        <span class="recent-time">${g(e.time)}</span>
        <span class="recent-main"><strong>${g(e.title)}</strong><span>${g(e.artist)}</span></span>
        <span class="recent-source">${_(e.source)}</span>
      </li>`).join(``),x=e.years.length?`Tracking spans ${e.years.length} ${e.years.length===1?`year`:`years`}${n.legacy?`, plus ${u(n.legacy)} listens from before daily tracking`:``}.`:`No plays recorded yet.`;return{html:`
    <section class="hero">
      <div class="hero-head">
        <p class="eyebrow">${g(r.label)} <span class="eyebrow-sep">/</span> ${g(o)}</p>
        <h1>Two rooms.<span class="accent">One listening history.</span></h1>
      </div>
      <div class="hero-body">
        <div class="hero-copy">
          <p class="lede">MusicBee on the laptop. Navidrome in your pocket. Both land in one local ledger, with no streaming account in between.</p>
          <div class="hero-figure">
            <strong>${u(n.plays)}</strong>
            <div class="hero-figure-copy">
              <span>recorded plays</span>
              <span>${u(n.tracks)} tracks<br />${u(n.artists)} artists</span>
            </div>
          </div>
          <p class="hero-foot">${g(x)}</p>
        </div>
        <div class="ribbon-panel">
          <div class="chart-head">
            <span class="chart-title">${i?`Daily`:`Weekly`} signal</span>
            <span class="legend">
              <span class="legend-item">${_(`musicbee`,`MusicBee`)}</span>
              <span class="legend-item">${_(`navidrome`,`Navidrome`)}</span>
            </span>
          </div>
          ${ee(a,190,i?`day`:`week`)}
          <div class="ribbon-foot">
            <span>Peak ${i?`day`:`week`}: ${g(te(e))}</span>
            <span>${u(n.active_days)} active days</span>
          </div>
        </div>
      </div>
    </section>

    <section class="source-row">${s||b(`No sources configured.`)}</section>

    <section class="stat-row">
      ${y(`Tracks`,u(n.tracks),`canonical recordings`)}
      ${y(`Artists`,u(n.artists),`across both players`)}
      ${y(`Listening`,d(n.listening_seconds),n.unknown_duration_plays?`${u(n.unknown_duration_plays)} plays without duration`:`from known track lengths`)}
      ${y(`Active days`,u(n.active_days),`avg ${n.average_per_active_day} plays on those days`)}
      ${y(`Longest streak`,`${u(n.longest_streak)} d`,n.current_streak?`${u(n.current_streak)} days current`:`consecutive listening days`)}
    </section>

    <section class="two-col">
      <div class="panel panel-tracks">
        ${v(`Rotation`,`Top in rotation`,`Recorded plays in this range. Earlier MusicBee counts appear only in all-time views.`)}
        <ol class="track-list">${p||`<li class="empty">No tracks in this period.</li>`}</ol>
      </div>
      <div class="panel">
        ${v(`Clock`,`When you listen`,`Ambiguous same-timestamp plays are left out of the hour grid.`)}
        ${e.heatmap?w(e.heatmap.cells,e.heatmap.max):b(`Hour detail is available on the private dashboard.`)}
        ${k(e)}
        <div class="heat-foot">
          <span>${g(ne(e))}</span>
          <span>${u(n.ambiguous_plays)} ambiguous plays</span>
        </div>
      </div>
    </section>

    <section class="two-col two-col-wide">
      <div class="panel">
        ${v(`Calendar`,`The long view`,`Monthly recorded plays, split by source.`)}
        ${T(e.series.monthly)}
        <div class="legend legend-foot">
          <span class="legend-item">${_(`musicbee`,`MusicBee`)}</span>
          <span class="legend-item">${_(`navidrome`,`Navidrome`)}</span>
          <span class="legend-item">${u(n.plays)} plays · ${d(n.listening_seconds)}</span>
        </div>
      </div>
      <div class="panel">
        ${v(`Latest`,`Just played`,t?`The latest plays in this snapshot.`:`Straight from the local ledger.`)}
        <ul class="recent-list">${m||`<li class="empty">Nothing yet.</li>`}</ul>
      </div>
    </section>
    `,bind(e){C(e)}}}function O(e,t,n){let r=e.plays+e.legacy,i=Math.max(2,r/n*100),a=r?e.musicbee/r*100:0,o=r?e.navidrome/r*100:0,s=r?e.legacy/r*100:0;return`<li class="track-row">
    <span class="rank">${String(t+1).padStart(2,`0`)}</span>
    <span class="track-main">
      <strong>${g(e.title)}</strong>
      <span>${g(e.artist)}${e.album?` · <em>${g(e.album)}</em>`:``}</span>
    </span>
    <span class="track-bar" aria-hidden="true" style="width:${i}%">
      <span class="track-bar-mb" style="width:${a}%"></span>
      <span class="track-bar-nav" style="width:${o}%"></span>
      <span class="track-bar-legacy" style="width:${s}%"></span>
    </span>
    <span class="track-plays">
      <strong>${u(r)}</strong>
      <small>${e.legacy?`+${u(e.legacy)} earlier`:`plays`}</small>
    </span>
  </li>`}function te(e){let t=e.summary.busiest_day;return t?`${p(t.date)} · ${u(t.plays)} plays`:`none yet`}function ne(e){let t=e.summary.busiest_day;return t?`Busiest day: ${p(t.date)} (${u(t.plays)} plays)`:`No active day yet`}function k(e){let t=e.series.hourly;if(!t.length)return``;let n=t.map((e,t)=>({value:e,hour:t})).sort((e,t)=>t.value-e.value).slice(0,4).filter(e=>e.value>0);if(!n.length)return``;let r=n[0].value;return`<div class="hour-bars"><strong>Busiest hours</strong>${n.map(e=>`<div class="hour-row">
        <span>${String(e.hour).padStart(2,`0`)}:00</span>
        <i><b style="width:${e.value/r*100}%"></b></i>
        <span>${u(e.value)}</span>
      </div>`).join(``)}</div>`}function A(e){let t=e.top.artists.slice(0,15),n=Math.max(1,...t.map(e=>e.plays+e.legacy)),r=e.top.albums.slice(0,12),i=e.top.genres.slice(0,14),a=e.top.tracks,o=t.map((e,t)=>`<li class="artist-row">
        <span class="rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="artist-name">${g(e.name)}</span>
        ${j(e,n)}
        <span class="artist-plays">${u(e.plays+e.legacy)}<small>${e.legacy?`+${u(e.legacy)}`:`plays`}</small></span>
      </li>`).join(``),s=r.map((e,t)=>`<article class="album-card">
        <span class="album-index">${String(t+1).padStart(2,`0`)}</span>
        <strong>${g(e.name)}</strong>
        <span>${g(e.artist??``)}</span>
        <div class="album-foot">${j(e,Math.max(1,r[0].plays+r[0].legacy))}<b>${u(e.plays+e.legacy)}</b></div>
      </article>`).join(``),c=i.map(e=>`<span class="chip">${g(e.name)} <b>${u(e.plays+e.legacy)}</b></span>`).join(``),l=a.map(e=>M(e)).join(``),f=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],m=Math.max(1,...e.series.weekday),h=e.series.weekday.map((e,t)=>`<div class="weekday-row">
        <span>${f[t]}</span>
        <div class="weekday-bar"><i style="width:${e/m*100}%"></i></div>
        <b>${u(e)}</b>
      </div>`).join(``),y=e.recent.slice(0,18).map(e=>`<li class="recent-row">
        <span class="recent-time">${g(p(e.day))} ${g(e.time)}</span>
        <span class="recent-main"><strong>${g(e.title)}</strong><span>${g(e.artist)}${e.album?` · <em>${g(e.album)}</em>`:``}</span></span>
        <span class="recent-source">${_(e.source)}</span>
      </li>`).join(``),x=e.years.map(e=>`<article class="year-card">
        <span class="year-number">${e.year}</span>
        <strong>${u(e.plays)} plays</strong>
        <span>${g(e.top_artist)}</span>
        <span class="year-track">${g(e.top_track)}</span>
      </article>`).join(``);return{html:`
    <header class="view-head">
      <p class="eyebrow">The archive / ${g(e.meta.range.label)}</p>
      <h1>Every play leaves a mark.</h1>
      <p class="lede">Rankings, habits, and the parts of the library that keep pulling you back.</p>
    </header>

    <section class="two-col">
      <div class="panel">
        ${v(`Artists`,`Who earns the repeat`,`${u(e.summary.artists)} artists in this range.`)}
        <ol class="artist-list">${o||b(`No artists yet.`)}</ol>
      </div>
      <div class="panel">
        ${v(`Clock`,`Your listening week`,`Recorded plays by local weekday, then hour of day.`)}
        <div class="weekday-chart">${h}</div>
        <div class="divider"></div>
        ${e.heatmap?w(e.heatmap.cells,e.heatmap.max):b(`Hour detail is only in the private dashboard.`)}
      </div>
    </section>

    <section class="panel">
      ${v(`Albums`,`Records you wore out`,`Play counts roll up the album tags from each source.`)}
      <div class="album-grid">${s||b(`No albums yet.`)}</div>
    </section>

    <section class="panel">
      ${v(`Genres`,`The palette`,`Raw tags, counted as they are tagged. Unknown stays visible.`)}
      <div class="chips">${c||b(`No genre tags yet.`)}</div>
    </section>

    <section class="panel">
      ${v(`Tracks`,`The full ledger`,`${u(e.summary.plays)} plays · ${d(e.summary.listening_seconds)} of known listening time.`)}
      <label class="search">
        <span class="sr-only">Filter tracks</span>
        <input id="track-search" type="search" placeholder="Filter by track, artist, or album" autocomplete="off" />
      </label>
      <div class="table-scroll table-tall">
        <table class="track-table">
          <thead><tr><th>#</th><th>Track</th><th>Album</th><th>Source</th><th class="num">Plays</th></tr></thead>
          <tbody id="track-body">${l||`<tr><td colspan="5" class="empty">No tracks yet.</td></tr>`}</tbody>
        </table>
      </div>
      <p class="table-note" id="track-count">${u(a.length)} ranked tracks shown.</p>
    </section>

    <section class="two-col">
      <div class="panel">
        ${v(`Recent`,`The last page`,`Newest recorded plays first.`)}
        <ul class="recent-list recent-list-tall">${y||b(`Nothing yet.`)}</ul>
      </div>
      <div class="panel">
        ${v(`Years`,`The shelf`,`Every year with recorded plays.`)}
        <div class="year-grid">${x||b(`No years yet.`)}</div>
      </div>
    </section>
    `,bind(e){let t=e.querySelector(`#track-search`),n=e.querySelector(`#track-body`),r=e.querySelector(`#track-count`);if(!t||!n||!r)return;let i=Array.from(n.querySelectorAll(`tr[data-search]`));t.addEventListener(`input`,()=>{let e=t.value.trim().toLowerCase(),n=0;for(let t of i){let r=!e||(t.dataset.search??``).includes(e);t.hidden=!r,r&&(n+=1)}r.textContent=`${n} of ${i.length} ranked tracks shown.`})}}}function j(e,t){let n=e.plays+e.legacy,r=n?e.musicbee/n*100:0,i=n?e.navidrome/n*100:0;return`<span class="name-bar" aria-hidden="true">
    <span class="name-bar-fill" style="width:${Math.max(2,n/t*100)}%">
      <i class="fill-mb" style="width:${r}%"></i><i class="fill-nav" style="width:${i}%"></i>
    </span>
  </span>`}function M(e){let t=e.plays+e.legacy;return`<tr data-search="${g(`${e.title} ${e.artist} ${e.album}`.toLowerCase())}">
    <td class="rank-cell">${u(t)}</td>
    <td><strong>${g(e.title)}</strong><span class="cell-sub">${g(e.artist)}</span></td>
    <td class="cell-muted">${g(e.album)}</td>
    <td><span class="source-pair">${e.musicbee?_(`musicbee`):``}${e.navidrome?_(`navidrome`):``}${e.legacy?`<span class="dot dot-legacy" title="Before daily tracking"></span>`:``}</span></td>
    <td class="num">${e.legacy?`<strong>${u(t)}</strong><span class="cell-sub">${u(e.plays)} logged</span>`:u(t)}</td>
  </tr>`}function N(e,t,n){let r=t.map(t=>`<button class="year-pill ${t===e.year?`is-active`:``}" data-year="${t}" type="button">${t}</button>`).join(``),i=e.top.tracks.slice(0,5).map((e,t)=>`<li class="wrapped-track">
        <span class="wrapped-rank">${t+1}</span>
        <span class="wrapped-track-main"><strong>${g(e.title)}</strong><span>${g(e.artist)}</span></span>
        <b>${u(e.plays+e.legacy)}</b>
      </li>`).join(``),a=e.top.artists.slice(0,5).map((e,t)=>`<li><span>${String(t+1).padStart(2,`0`)}</span>${g(e.name)}<b>${u(e.plays+e.legacy)}</b></li>`).join(``),o=e.traits.map(e=>`<div class="trait"><strong>${g(e.label)}</strong><span>${g(e.evidence)}</span></div>`).join(``),s=e.previous?e.previous.plays<20?`Only ${u(e.previous.plays)} plays in ${e.previous.year}, so the comparison is noisy.`:`${e.previous.plays>e.summary.plays?`Down`:`Up`} ${Math.abs(e.previous.change_pct??0).toFixed(0)}% from ${u(e.previous.plays)} plays in ${e.previous.year}.`:`No earlier year to compare yet.`,c=e.new_artists.slice(0,12).map(e=>`<span class="chip">${g(e)}</span>`).join(``),l=e.sources.map(e=>`<div class="poster-source">
        <span>${_(e.id,e.label)}</span>
        <b>${u(e.plays)}</b>
        <small>${e.share}%</small>
      </div>`).join(``),f=Math.max(1,...e.monthly.map(e=>e.musicbee+e.navidrome)),m=e.monthly.map(e=>`<span>
        <i class="nav" style="height:${e.navidrome/f*100}%"></i>
        <i class="mb" style="height:${e.musicbee/f*100}%"></i>
      </span>`).join(``),h=[...e.sources].sort((e,t)=>t.plays-e.plays)[0];return{html:`
    <header class="view-head view-head-row">
      <div>
        <p class="eyebrow">Year in review</p>
        <h1>${e.year} in <span class="accent">repeat.</span></h1>
        <p class="lede">The year measured in plays, not streams. ${e.new_artist_count?`${u(e.new_artist_count)} artists entered your history.`:``}</p>
      </div>
      <div class="year-pills" role="group" aria-label="Choose a year">${r}</div>
    </header>

    <section class="wrapped-hero">
      <article class="poster" id="wrapped-poster">
        <div class="poster-kicker"><span>MUSESTAT</span><span>YEAR IN SOUND</span></div>
        <div class="poster-year">${e.year}</div>
        <div class="poster-total">
          <strong>${u(e.summary.plays)}</strong>
          <span>plays<br />${d(e.summary.listening_seconds)}</span>
        </div>
        <div class="poster-months" aria-hidden="true">${m}</div>
        <div class="poster-artist">
          <span>Top artist</span>
          <strong>${g(e.top.artists[0]?.name??`—`)}</strong>
        </div>
        <div class="poster-sources">${l}</div>
        <div class="poster-foot"><span>${g(e.summary.busiest_day?`Busiest day ${p(e.summary.busiest_day.date)}`:``)}</span><span>LOCAL LEDGER</span></div>
      </article>
      <div class="wrapped-side">
        <div class="panel panel-flush">
          ${v(`Top five`,`On repeat`,`Recorded plays; earlier MusicBee counts included where known.`)}
          <ol class="wrapped-tracks">${i||b(`No plays this year.`)}</ol>
        </div>
        <div class="traits">${o||`<div class="trait"><strong>Quiet year</strong><span>Not enough plays to read a pattern.</span></div>`}</div>
      </div>
    </section>

    <section class="stat-row">
      ${P(`Plays`,u(e.summary.plays),`recorded this year`)}
      ${P(`Hours`,d(e.summary.listening_seconds),`known track lengths`)}
      ${P(`Active days`,u(e.summary.active_days),`${u(e.summary.tracks)} unique tracks`)}
      ${P(`Longest streak`,`${u(e.longest_streak)} d`,`consecutive listening`)}
      ${P(`Top source`,h?.label??`—`,h?`${h.share}% of plays`:``)}
    </section>

    <section class="two-col">
      <div class="panel">
        ${v(`Shape`,`The year, month by month`,`Two channels, one calendar.`)}
        ${T(e.monthly,210)}
      </div>
      <div class="panel">
        ${v(`Artists`,`The supporting cast`,`Top five by plays.`)}
        <ol class="mini-ranked">${a||b(`No artists yet.`)}</ol>
        <div class="divider"></div>
        <p class="mini-note">${g(s)}</p>
      </div>
    </section>

    <section class="two-col">
      <div class="panel">
        ${v(`New`,`First-time artists`,`Artists whose first recorded play happened this year.`)}
        <div class="chips">${c||b(`No new artists recorded.`)}</div>
        ${e.new_artist_count>12?`<p class="mini-note">+${u(e.new_artist_count-12)} more first listens.</p>`:``}
      </div>
      <div class="panel">
        ${v(`Moment`,`The peak`,`The day with the most plays.`)}
        <div class="peak">
          <strong>${e.busiest_day?u(e.busiest_day.plays):`0`}</strong>
          <span>${e.busiest_day?`plays on ${p(e.busiest_day.date)}`:`no plays yet`}</span>
        </div>
        <button class="button button-primary" id="share-card" type="button">Download share card</button>
        <p class="mini-note">A 1080 × 1350 PNG. Nothing is uploaded.</p>
      </div>
    </section>
    `,bind(t){t.querySelectorAll(`.year-pill`).forEach(e=>{e.addEventListener(`click`,()=>n(Number(e.dataset.year)))}),t.querySelector(`#share-card`)?.addEventListener(`click`,()=>{F(e).catch(e=>alert(String(e)))})}}}function P(e,t,n){return`<div class="stat"><span class="stat-label">${g(e)}</span><strong class="stat-value">${g(t)}</strong><span class="stat-note">${g(n)}</span></div>`}async function F(e){await document.fonts.ready;let t=document.createElement(`canvas`);t.width=1080,t.height=1350;let n=t.getContext(`2d`);if(!n)throw Error(`Canvas is unavailable.`);n.fillStyle=`#0b0e16`,n.fillRect(0,0,1080,1350);let r=n.createRadialGradient(880,180,20,880,180,620);r.addColorStop(0,`rgba(145,167,255,0.28)`),r.addColorStop(1,`rgba(145,167,255,0)`),n.fillStyle=r,n.fillRect(0,0,1080,900);let i=n.createRadialGradient(140,1180,20,140,1180,520);i.addColorStop(0,`rgba(255,155,122,0.22)`),i.addColorStop(1,`rgba(255,155,122,0)`),n.fillStyle=i,n.fillRect(0,700,1080,650),n.fillStyle=`#f3ede2`,n.font=`600 22px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`,n.fillText(`MUSESTAT / YEAR IN SOUND`,72,96),n.font=`700 220px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`,n.fillText(String(e.year),64,300),n.font=`600 30px 'Inter Variable', Inter, sans-serif`,n.fillStyle=`#ff9b7a`,n.fillText(`${u(e.summary.plays)} plays · ${d(e.summary.listening_seconds)}`,72,360),n.fillStyle=`#f3ede2`,n.font=`500 28px 'Inter Variable', Inter, sans-serif`,n.fillText(`TOP TRACKS`,72,450),e.top.tracks.slice(0,5).forEach((e,t)=>{let r=520+t*88;n.fillStyle=`#6f7890`,n.font=`500 26px 'Space Grotesk Variable', sans-serif`,n.fillText(String(t+1).padStart(2,`0`),72,r),n.fillStyle=`#f3ede2`,n.font=`600 34px 'Space Grotesk Variable', sans-serif`,n.fillText(I(e.title,40),136,r),n.fillStyle=`#a6acbc`,n.font=`400 24px 'Inter Variable', sans-serif`,n.fillText(I(`${e.artist} · ${u(e.plays+e.legacy)} plays`,52),136,r+32)}),n.strokeStyle=`rgba(243,237,226,0.14)`,n.beginPath(),n.moveTo(72,1010),n.lineTo(1008,1010),n.stroke();let a=e.sources,o=72;a.forEach(e=>{n.fillStyle=e.id===`musicbee`?`#ff9b7a`:`#91a7ff`,n.fillRect(o,1060,18,18),n.fillStyle=`#f3ede2`,n.font=`600 28px 'Space Grotesk Variable', sans-serif`,n.fillText(`${e.label} ${u(e.plays)}`,o+32,1078),o+=360}),n.fillStyle=`#a6acbc`,n.font=`400 24px 'Inter Variable', sans-serif`,n.fillText(`Top artist: ${I(e.top.artists[0]?.name??`—`,34)}`,72,1150),n.fillText(`Busiest day: ${e.busiest_day?p(e.busiest_day.date):`—`}`,72,1190),n.fillText(`One local ledger. MusicBee + Navidrome.`,72,1260),n.fillStyle=`#6f7890`,n.font=`500 20px 'Space Grotesk Variable', sans-serif`,n.fillText(`NO STREAMING ACCOUNT REQUIRED`,72,1300);let s=await new Promise(e=>t.toBlob(e,`image/png`));if(!s)throw Error(`Could not render the share card.`);let c=URL.createObjectURL(s),l=document.createElement(`a`);l.href=c,l.download=`musestat-${e.year}.png`,l.click(),setTimeout(()=>URL.revokeObjectURL(c),3e3)}function I(e,t){return e.length>t?`${e.slice(0,t-1)}…`:e}function L(e,t){let n=e.ranges.map(e=>`<option value="${g(e.key)}" ${e.key===t?`selected`:``}>${g(e.label)}</option>`).join(``);return e.static?{html:`
      <header class="view-head">
        <p class="eyebrow">Taste match</p>
        <h1>Find the overlap.</h1>
        <p class="lede">Playlist and profile matching runs on your laptop, against your own ledger. This snapshot is read-only.</p>
      </header>
      <section class="panel compare-locked">
        <div class="locked-mark">↗</div>
        <h2>Open the private dashboard</h2>
        <p>Start MuseStat on the laptop, then open this page over Tailscale or at <code>127.0.0.1:8765</code>. Your preferences never leave the laptop.</p>
        <p class="mini-note">Works with pasted track lists, public ListenBrainz playlists, and public ListenBrainz or Last.fm profiles.</p>
      </section>
      `,bind(){}}:{html:`
    <header class="view-head">
      <p class="eyebrow">Taste match</p>
      <h1>Find the overlap.</h1>
      <p class="lede">Paste a playlist or a public profile. MuseStat compares it with your own ledger and explains the number.</p>
    </header>

    <section class="compare-grid">
      <div class="panel compare-form">
        <div class="segmented" role="tablist" aria-label="Compare source">
          <button type="button" class="segment is-active" data-mode="text" role="tab" aria-selected="true">Track list</button>
          <button type="button" class="segment" data-mode="url" role="tab" aria-selected="false">Public link</button>
        </div>
        <div id="compare-fields">
          <label class="field" id="field-text">
            <span>Paste tracks</span>
            <textarea id="compare-value" rows="9" placeholder="Artist - Track&#10;Frank Sinatra - Fly Me to the Moon&#10;Mac DeMarco - Chamber of Reflection"></textarea>
            <small>One track per line. CSV with artist and title columns also works.</small>
          </label>
          <label class="field" id="field-url" hidden>
            <span>Playlist or profile URL</span>
            <input id="compare-url" type="url" placeholder="https://listenbrainz.org/playlist/… or https://listenbrainz.org/user/…" />
            <small>Public ListenBrainz playlists and profiles, public Last.fm profiles. Spotify track lists need an export.</small>
          </label>
        </div>
        <div class="form-row">
          <label class="field field-inline">
            <span>Compare against</span>
            <select id="compare-range">${n}</select>
          </label>
          <button class="button button-primary" id="compare-run" type="button">Find the match</button>
        </div>
        <p class="compare-error" id="compare-error" role="alert"></p>
      </div>
      <div class="panel compare-aside">
        ${v(`How it works`,`The honest version`)}
        <p><strong>Playlist:</strong> the share of distinct, identifiable tracks you have played at least once in the selected range. Unreadable entries lower the denominator, not your score.</p>
        <p><strong>Profile:</strong> your top 50 artists in the selected range against the profile's public all-time top 50. The score adds the smaller share for every shared artist. Identical top lists score 100.</p>
        <p class="mini-note">Not a recommendation engine. No account, no tracking, no upload of your history.</p>
        <div class="divider"></div>
        <p class="mini-note">Try the public ListenBrainz profile of someone whose taste you know, or paste a playlist you have been circling.</p>
      </div>
    </section>

    <section id="compare-result" class="compare-result" aria-live="polite"></section>
    `,bind(e){let t=`text`,n=e.querySelector(`#compare-value`),r=e.querySelector(`#compare-url`),i=e.querySelector(`#compare-range`),a=e.querySelector(`#compare-error`),o=e.querySelector(`#compare-result`),c=e.querySelector(`#compare-run`),l=e.querySelector(`#field-text`),u=e.querySelector(`#field-url`);e.querySelectorAll(`.segment`).forEach(n=>{n.addEventListener(`click`,()=>{t=n.dataset.mode??`text`,e.querySelectorAll(`.segment`).forEach(e=>{e.classList.toggle(`is-active`,e===n),e.setAttribute(`aria-selected`,String(e===n))}),l&&u&&(l.hidden=t!==`text`,u.hidden=t!==`url`)})}),c?.addEventListener(`click`,async()=>{if(!a||!o||!c)return;a.textContent=``;let e=t===`text`?n?.value??``:r?.value??``;if(!e.trim())a.textContent=t===`text`?`Paste at least one track.`:`Paste a supported public link.`;else{c.disabled=!0,c.textContent=`Reading…`,o.innerHTML=`<div class="panel loading">Comparing your ledger with that list…</div>`;try{let n=await s({mode:t,value:e,range:i?.value??`all`});o.innerHTML=R(n)}catch(e){o.innerHTML=``,a.textContent=e instanceof Error?e.message:String(e)}finally{c.disabled=!1,c.textContent=`Find the match`}}})}}}function R(e){let t=e.kind===`profile`;return`<div class="result-card">
    <div class="result-top">
      ${E(e.score,t?`artist overlap`:`playlist heard`)}
      <div class="result-copy">
        <p class="eyebrow">${t?`Profile match`:`Playlist overlap`}</p>
        <h2>${g(e.label)}</h2>
        <p>${g(e.explanation??``)}</p>
        ${e.provider?`<p class="mini-note">${g(e.provider===`listenbrainz`?`ListenBrainz`:e.provider)}${e.profile?` · ${g(e.profile)}`:``}</p>`:``}
      </div>
    </div>
    ${t?B(e):z(e)}
  </div>`}function z(e){let t=(e.heard_tracks??[]).map(e=>`<li><span>${g(e.title)}<small>${g(e.artist)}</small></span><b>${u(e.plays)}</b></li>`).join(``),n=(e.unheard??[]).map(e=>`<li><span>${g(e.title)}<small>${g(e.artist)}</small></span><b>—</b></li>`).join(``),r=(e.unmatched??[]).map(e=>`<li><span>${g(e.title)}<small>${g(e.artist||`artist unknown`)}</small></span><b>?</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>In your history <span>${u(e.heard??0)}</span></h3>
      <ul class="result-list">${t||`<li class="empty">None of these tracks are in your history yet.</li>`}</ul>
    </div>
    <div class="result-block">
      <h3>Not played yet <span>${u((e.matched??0)-(e.heard??0))}</span></h3>
      <ul class="result-list">${n||`<li class="empty">You have played every identifiable track.</li>`}</ul>
      ${r?`<h3 class="result-sub">Could not identify <span>${u(e.unmatched_count??0)}</span></h3><ul class="result-list muted">${r}</ul>`:``}
    </div>
  </div>`}function B(e){let t=(e.shared_artists??[]).map(e=>typeof e==`string`?`<li><span>${g(e)}</span></li>`:`<li class="share-row">
        <span class="share-name">${g(e.name)}</span>
        <span class="share-bars"><i class="share-you" style="width:${e.your_share}%"></i><i class="share-them" style="width:${e.their_share}%"></i></span>
        <b>${e.your_share}% / ${e.their_share}%</b>
      </li>`).join(``),n=(e.my_top??[]).map(e=>`<li><span>${g(e.name)}</span><b>${u(e.plays)}</b></li>`).join(``),r=(e.their_top??[]).map(e=>`<li><span>${g(e.name)}</span><b>${u(e.plays)}</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>Shared artists <span>${u(e.overlap_count??0)}</span></h3>
      <ul class="result-list share-list">${t||`<li class="empty">No shared artists in either top 50.</li>`}</ul>
    </div>
    <div class="result-block">
      <div class="result-columns">
        <div><h3>You</h3><ul class="result-list">${n}</ul></div>
        <div><h3>Them</h3><ul class="result-list">${r}</ul></div>
      </div>
    </div>
  </div>`}function V(e,t,n){if(e.static)return{html:`
      <header class="view-head">
        <p class="eyebrow">Status</p>
        <h1>A published snapshot.</h1>
        <p class="lede">This page was generated ${g(h(e.generated_at))} from the local ledger. Source health and the database live on the laptop.</p>
      </header>
      <section class="panel">
        ${v(`Snapshot`,`What is public`,`Only the allowlisted aggregate leaves the laptop.`)}
        <p>Ranges: ${e.ranges.map(e=>`<span class="chip">${g(e.label)}</span>`).join(` `)}</p>
        <p class="mini-note">No database, file paths, account names, or raw play events are in this build. Open the private dashboard for live sync status and playlist matching.</p>
      </section>`,bind(){}};let r=n?.sources??[],i=n?.publish,a=n?.web,o=r.map(e=>`<tr>
        <td><strong>${g(e.id===`musicbee`?`MusicBee`:`Navidrome`)}</strong></td>
        <td class="num">${u(Number(e.plays??0))}</td>
        <td class="num">${u(Number(e.legacy??0))}</td>
        <td class="num">${u(Number(e.tracks??0))}</td>
        <td>${g(String(e.first??`—`).slice(0,10))} → ${g(String(e.last??`—`).slice(0,10))}</td>
        <td>${g(h(String(e.last_sync??``)))}</td>
        <td>${g(String(e.status??`never`))}</td>
      </tr>`).join(``),s=r.filter(e=>e.message).map(e=>`<p class="notice">${g(e.id)}: ${g(e.message)}</p>`).join(``);return{html:`
    <header class="view-head">
      <p class="eyebrow">Status</p>
      <h1>The engine room.</h1>
      <p class="lede">Both inputs, the local database, and the publish target. No credentials are shown here.</p>
    </header>

    <section class="stat-row">
      ${y(`Database`,`local`,g(String(n?.database??``)))}
      ${y(`Snapshot`,g(String(a?.built?`built`:`missing`)),g(String(a?.dist??``)))}
      ${y(`Publish`,g(String(i?.remote?`remote set`:`local only`)),g(String(i?.directory??``)))}
      ${y(`Timezone`,g(e.timezone),`generated ${h(e.generated_at)}`)}
    </section>

    <section class="panel">
      ${v(`Sources`,`Coverage`,`Recorded plays are dated. Legacy counts are earlier MusicBee totals with no recoverable timestamp.`)}
      <div class="table-scroll">
        <table class="track-table status-table">
          <thead><tr><th>Source</th><th class="num">Plays</th><th class="num">Legacy</th><th class="num">Tracks</th><th>Coverage</th><th>Last sync</th><th>State</th></tr></thead>
          <tbody>${o||`<tr><td colspan="7" class="empty">Run a sync to see source health.</td></tr>`}</tbody>
        </table>
      </div>
      ${s}
    </section>

    <section class="two-col">
      <div class="panel">
        ${v(`Publish`,`The daily hand-off`,`Only this static build goes to GitHub.`)}
        <dl class="status-list">
          <dt>Directory</dt><dd><code>${g(String(i?.directory??``))}</code></dd>
          <dt>Remote</dt><dd>${i?.remote?`<code>${g(String(i.remote))}</code>`:`not configured`}</dd>
          <dt>Branch</dt><dd><code>${g(String(i?.branch??`main`))}</code></dd>
        </dl>
        <p class="mini-note">Set <code>publish.remote</code> in config.toml, then run <code>musestat publish</code>. The daily task will commit and push from a separate checkout.</p>
      </div>
      <div class="panel">
        ${v(`Rules`,`What the numbers mean`)}
        <ul class="rules">
          <li><strong>Recorded plays</strong> have a timestamp from MusicBee or Navidrome.</li>
          <li><strong>Legacy</strong> is MusicBee play count left after the one recoverable last-play anchor. It only appears in all-time rankings.</li>
          <li><strong>Ambiguous</strong> means Symfonium submitted several offline listens with one timestamp. They count as plays, but stay out of the hour grid.</li>
          <li><strong>Listening time</strong> uses known track lengths. Legacy plays have no duration.</li>
        </ul>
      </div>
    </section>

    <section class="panel">
      ${v(`Coverage note`,`What is reliable`,t?`${f(t.meta.coverage.start,t.meta.coverage.end,t.meta.timezone)} · ${u(t.summary.ambiguous_plays)} ambiguous plays · ${u(t.summary.legacy)} legacy counts`:``)}
      <p>Navidrome history starts when its scrobble recording was enabled. Old play totals are not turned into invented dates. If a source stops, the last successful snapshot stays available and sync status says what failed.</p>
      <p class="mini-note">Commands: <code>musestat sync</code> · <code>musestat serve</code> · <code>musestat daily</code> · <code>musestat doctor</code></p>
    </section>
    `,bind(){}}}var H=[`overview`,`explore`,`wrapped`,`compare`,`status`],U={overview:`<svg viewBox="0 0 24 24"><path d="M4 19V9m5 10V5m5 14v-7m5 7V8"/></svg>`,explore:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="m14.5 9.5-1.6 3.4-3.4 1.6 1.6-3.4z"/></svg>`,wrapped:`<svg viewBox="0 0 24 24"><path d="M5 20V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v13l-7-3.5z"/></svg>`,compare:`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14M4 9h8M12 15h8"/></svg>`,status:`<svg viewBox="0 0 24 24"><path d="M4 17h4l2-8 4 12 2-6h4"/></svg>`},W={view:`overview`,range:`all`,source:`all`,year:null},G,K=0,q=new Map,J=document.querySelector(`#app`);function Y(){let e=location.hash.replace(/^#\/?/,``).split(`?`)[0];return H.includes(e)?e:`overview`}function re(){return`
  <div class="app">
    <aside class="rail">
      <a class="brand" href="#/overview">
        <span class="brand-mark">M</span>
        <span>musestat<small>local ledger</small></span>
      </a>
      <nav class="nav" aria-label="Main">${H.map(e=>`<a href="#/${e}" data-nav="${e}" class="${e===W.view?`is-active`:``}">
      ${U[e]}<span>${X(e)}</span>
    </a>`).join(``)}</nav>
      <div class="rail-foot">
        <div class="source-key">
          <strong>Two channels</strong>
          <span><i class="dot dot-musicbee"></i>MusicBee · laptop</span>
          <span><i class="dot dot-navidrome"></i>Navidrome · phone</span>
        </div>
        <div class="ledger-line" data-rail-foot>Reading the local database…</div>
      </div>
    </aside>
    <div class="frame">
      <header class="topbar">
        <a class="mobile-brand" href="#/overview"><span class="brand-mark">M</span><span>musestat</span></a>
        <div class="range-pills" id="range-pills" role="group" aria-label="Date range"></div>
        <div class="topbar-right">
          <div class="segmented" id="source-switch" role="group" aria-label="Source"></div>
          <span class="mode-badge" id="mode-badge"><i></i><span>private</span></span>
        </div>
      </header>
      <main id="view" class="view" aria-live="polite"></main>
      <footer class="foot">
        <span><strong>MuseStat</strong> · built from a local SQLite ledger</span>
        <span data-foot-meta></span>
      </footer>
    </div>
  </div>
  <nav class="mobile-nav" aria-label="Main mobile">${H.map(e=>`<a href="#/${e}" data-nav="${e}" class="${e===W.view?`is-active`:``}">
      ${U[e]}<span>${X(e)}</span>
    </a>`).join(``)}</nav>`}function X(e){return{overview:`Overview`,explore:`Explore`,wrapped:`Wrapped`,compare:`Compare`,status:`Status`}[e]}function Z(){let e=document.querySelector(`#range-pills`);e&&(e.innerHTML=G.ranges.map(e=>`<button class="pill ${e.key===W.range?`is-active`:``}" data-range="${g(e.key)}" type="button">${g(e.label)}</button>`).join(``),e.querySelectorAll(`[data-range]`).forEach(e=>{e.addEventListener(`click`,()=>{W.range=e.dataset.range??`all`,Z(),$()})}));let t=document.querySelector(`#source-switch`);t&&(G.static?t.hidden=!0:(t.innerHTML=[[`all`,`Both`,`Both players`],[`musicbee`,`MusicBee`,`MusicBee only`],[`navidrome`,`Navidrome`,`Navidrome only`]].map(([e,t,n])=>`<button class="segment ${W.source===e?`is-active`:``}" data-source="${e}" type="button" title="${n}">${e===`all`?``:`<i class="dot dot-${e}"></i>`}<span>${t}</span></button>`).join(``),t.querySelectorAll(`[data-source]`).forEach(e=>{e.addEventListener(`click`,()=>{W.source=e.dataset.source??`all`,Z(),$()})}))),document.querySelectorAll(`[data-nav]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.nav===W.view)});let n=document.querySelector(`#mode-badge span`);n&&(n.textContent=G.static?`snapshot`:`private · live`);let r=document.querySelector(`[data-rail-foot]`);r&&(r.innerHTML=G.static?`Snapshot<br>${g(h(G.generated_at))}`:`Live from the laptop<br>${g(G.timezone)}`);let i=document.querySelector(`[data-foot-meta]`);i&&(i.textContent=`${G.static?`Snapshot`:`Live`} · generated ${h(G.generated_at)} · ${G.timezone}`)}async function Q(e,t){let n=`${e}|${t}`,r=q.get(n);if(r)return r;let i=await a(e,t);return q.set(n,i),i}async function $(){let e=++K,t=document.querySelector(`#view`);if(t){t.innerHTML=`<div class="skeleton">Reading the ledger…</div>`,Z();try{if(W.view===`compare`){let{html:n,bind:r}=L(G,W.range);if(e!==K)return;t.innerHTML=n,r(t);return}if(W.view===`wrapped`){let n=await o(W.year??G.years[0]??new Date().getFullYear());if(e!==K)return;let{html:r,bind:i}=N(n,G.years,e=>{W.year=e,$()});t.innerHTML=r,i(t);return}if(W.view===`status`){let[n,i]=await Promise.all([Q(W.range,W.source),r()?Promise.resolve(null):c().catch(()=>null)]);if(e!==K)return;let{html:a,bind:o}=V(G,n,i);t.innerHTML=a,o(t);return}let n=await Q(W.range,W.source);if(e!==K)return;if(W.view===`explore`){let{html:e,bind:r}=A(n);t.innerHTML=e,r(t);return}let{html:i,bind:a}=D(n,G.static);t.innerHTML=i,a(t)}catch(n){if(e!==K)return;t.innerHTML=`<div class="error-panel"><h2>Could not read the ledger.</h2><p>${g(n instanceof Error?n.message:String(n))}</p></div>`}}}async function ie(){try{G=await i()}catch(e){J.innerHTML=`<div class="skeleton" style="padding:40px;text-align:center">MuseStat could not load its metadata.<br>${g(e instanceof Error?e.message:String(e))}</div>`;return}location.hash||history.replaceState(null,``,`#/overview`),W.view=Y(),G.years.length&&(W.year=G.years[0]),G.ranges.some(e=>e.key===`all`)||(W.range=G.ranges[0]?.key??`all`),J.innerHTML=re(),Z(),await $(),window.addEventListener(`hashchange`,()=>{let e=Y();e!==W.view&&(W.view=e,$())})}ie();