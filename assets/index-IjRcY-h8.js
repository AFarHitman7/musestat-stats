(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=!1,t=null;async function n(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok){let e=`${t.status} ${t.statusText}`;try{e=(await t.json()).detail||e}catch{}throw Error(e)}return t.json()}function r(){return e}async function i(r=!1){if(t&&!r)return t;if(!window.__MUSESTAT_STATIC__)try{return t=await n(`/api/meta`),e=!1,t}catch{}let i=await n(`./data/index.json`);return t={version:String(i.version),generated_at:i.generated_at,timezone:i.timezone,ranges:i.ranges,years:i.years,compare:!1,static:!0,recent_limit:i.recent_limit},e=!0,t}async function a(t,r=`all`){return n(e?`./data/dashboard-${t.replace(`:`,`-`)}.json`:`/api/dashboard?range=${encodeURIComponent(t)}&source=${encodeURIComponent(r)}`)}async function o(t){return n(e?`./data/wrapped-${t}.json`:`/api/wrapped?year=${t}`)}async function s(t){if(e)throw Error(`Taste matching needs the private dashboard. Start MuseStat on your laptop to compare.`);let n=await fetch(`/api/compare`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(t)});if(!n.ok){let e=`Comparison failed.`;try{e=(await n.json()).detail||e}catch{}throw Error(e)}return n.json()}async function c(){if(e)throw Error(`Status is only available on the private dashboard.`);return n(`/api/status`)}var l=null;async function u(){if(!e)throw Error(`The local comparison API is available.`);return l||=await n(`./data/compare.json`),l}var d=new Intl.NumberFormat(`en-US`);function f(e){return d.format(Math.round(e||0))}function p(e){if(!e)return`0 h`;let t=e/3600;return t<1?`${Math.round(e/60)} min`:t<100?`${t.toFixed(1)} h`:`${f(t)} h`}function m(e,t,n){if(!e||!t)return`No plays yet`;let r=new Date(e),i=new Date(t),a=new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(r)===new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(i);return`${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,...a?{}:{year:`numeric`},...n?{timeZone:n}:{}}).format(r)} — ${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,...n?{timeZone:n}:{}}).format(i)}`}function h(e){return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`}).format(new Date(e+`T12:00:00`))}function g(e){return new Intl.DateTimeFormat(`en-GB`,{month:`short`}).format(new Date(`${e}-02T12:00:00`))}function _(e){if(!e)return`never`;let t=new Date(e);return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(t)}function v(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function y(e,t){return`<span class="dot dot-${v(e)}" aria-hidden="true"></span>${t?`<span class="dot-label">${v(t)}</span>`:``}`}function b(e,t,n=``){return`<div class="section-head">
    <p class="eyebrow">${v(e)}</p>
    <h2>${v(t)}</h2>
    ${n?`<p class="section-sub">${v(n)}</p>`:``}
  </div>`}function x(e,t,n=``,r=``){return`<div class="stat ${r?`stat-${r}`:``}">
    <span class="stat-label">${v(e)}</span>
    <strong class="stat-value">${t}</strong>
    ${n?`<span class="stat-note">${n}</span>`:``}
  </div>`}function S(e){return`<div class="empty"><p>${v(e)}</p></div>`}var C=`#ff9b7a`,w=`#91a7ff`;function ee(e,t=190,n=`week`){if(!e.length)return`<div class="empty">No timeline data yet.</div>`;let r={top:18,right:8,bottom:28,left:34},i=920-r.left-r.right,a=t-r.top-r.bottom,o=e.map(e=>e.musicbee+e.navidrome),s=Math.max(1,...o),c=i/e.length,l=Math.max(2,Math.min(14,c*.72)),u=[0,.5,1].map(e=>{let t=r.top+a*(1-e);return`<line x1="${r.left}" x2="${920-r.right}" y1="${t}" y2="${t}" class="grid"/>
        <text x="${r.left-8}" y="${t+3}" text-anchor="end" class="axis">${Math.round(s*e)}</text>`}).join(``),d=e.map((e,t)=>{let n=r.left+t*c+(c-l)/2,i=e.musicbee+e.navidrome,o=e.musicbee/s*a,u=e.navidrome/s*a,d=r.top+a-o-u,f=`${h(e.date)} · ${i} ${i===1?`play`:`plays`} · MusicBee ${e.musicbee} · Navidrome ${e.navidrome}`;return`<g class="week" data-label="${v(f)}">
        <rect x="${r.left+t*c}" y="${r.top}" width="${c}" height="${a}" fill="transparent"/>
        ${e.musicbee?`<rect x="${n}" y="${r.top+a-o}" width="${l}" height="${o}" rx="1.5" fill="${C}"/>`:``}
        ${e.navidrome?`<rect x="${n}" y="${d}" width="${l}" height="${u}" rx="1.5" fill="${w}"/>`:``}
        <title>${v(f)}</title>
      </g>`}).join(``),f=``;return`<div class="ribbon-wrap">
    <svg class="ribbon" viewBox="0 0 920 ${t}" role="img" aria-label="Plays over time, split by MusicBee and Navidrome">
      ${u}${d}${e.map((e,n)=>{let i=e.date.slice(0,4);return i!==f||n===0?(f=i,`<text x="${r.left+n*c}" y="${t-8}" class="axis axis-strong">${e.date.slice(0,4)}</text>`):``}).join(``)}
    </svg>
    <div class="ribbon-readout" data-readout>Hover a ${n} to inspect it.</div>
  </div>`}function te(e){let t=e.querySelector(`.ribbon`),n=e.querySelector(`[data-readout]`);if(!t||!n)return;let r=Array.from(t.querySelectorAll(`.week`)),i=e=>{let t=e.closest(`.week`);t&&(n.textContent=t.dataset.label??``,r.forEach(e=>e.classList.toggle(`is-active`,e===t)))};t.addEventListener(`pointermove`,e=>i(e.target)),t.addEventListener(`pointerdown`,e=>i(e.target)),t.addEventListener(`pointerleave`,()=>{r.forEach(e=>e.classList.remove(`is-active`)),n.textContent=`Hover a period to inspect it.`})}function T(e,t){let n=Array.from({length:24},(e,t)=>t),r=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],i=r.map((n,r)=>e[r].map((e,r)=>{let i=t?e/t:0,a=`${n} ${String(r).padStart(2,`0`)}:00 · ${e} ${e===1?`play`:`plays`}`;return`<div class="heat-cell" style="--i:${i.toFixed(3)}" title="${v(a)}" aria-label="${v(a)}"></div>`}).join(``)).join(``);return`<div class="heat-scroll">
    <div class="heatmap" role="img" aria-label="Listening heatmap by weekday and hour">
      <div class="heat-y">${r.map(e=>`<span>${e}</span>`).join(``)}</div>
      <div class="heat-grid">${i}</div>
      <div class="heat-x">${n.map(e=>`<span>${e%3==0?e===0?`12a`:e===12?`12p`:e>12?`${e-12}p`:`${e}a`:``}</span>`).join(``)}</div>
    </div>
  </div>`}function E(e,t=170){if(!e.length)return`<div class="empty">No monthly data yet.</div>`;let n={top:12,right:8,bottom:26,left:30},r=920-n.left-n.right,i=t-n.top-n.bottom,a=Math.max(1,...e.map(e=>e.musicbee+e.navidrome)),o=r/e.length,s=Math.max(3,Math.min(34,o*.64)),c=e.map((e,t)=>{let r=e.musicbee+e.navidrome,c=n.left+t*o+(o-s)/2,l=e.musicbee/a*i,u=e.navidrome/a*i;return`<g>
        <rect x="${c}" y="${n.top+i-l}" width="${s}" height="${l}" fill="${C}" rx="2"/>
        <rect x="${c}" y="${n.top+i-l-u}" width="${s}" height="${u}" fill="${w}" rx="2"/>
        <title>${v(`${e.month}: ${r} plays`)}</title>
      </g>`}).join(``),l=e.map((r,i)=>i%(e.length>18?3:1)==0?`<text x="${n.left+i*o+o/2}" y="${t-8}" text-anchor="middle" class="axis">${v(g(r.month))}</text>`:``).join(``);return`<svg class="monthly" viewBox="0 0 920 ${t}" role="img" aria-label="Monthly plays by source">
    <line x1="${n.left}" x2="${920-n.right}" y1="${n.top+i}" y2="${n.top+i}" class="grid"/>
    ${c}${l}
  </svg>`}function ne(e,t){let n=Math.max(0,Math.min(100,e)),r=2*Math.PI*58,i=r*(1-n/100);return`<div class="ring-wrap">
    <svg class="ring" viewBox="0 0 150 150" role="img" aria-label="${v(`${t}: ${n}%`)}">
      <circle cx="75" cy="75" r="58" class="ring-track"/>
      <circle cx="75" cy="75" r="58" class="ring-value" stroke-dasharray="${r}" stroke-dashoffset="${i}"/>
    </svg>
    <div class="ring-copy"><strong>${Math.round(n)}%</strong><span>${v(t)}</span></div>
  </div>`}function re(e,t){let n=e.summary,r=e.meta.range,i=r.key===`7d`||r.key===`30d`,a=i?e.series.daily:e.series.weekly,o=m(e.meta.coverage.start,e.meta.coverage.end,e.meta.timezone),s=e.sources.map(e=>{let t=e.id===`musicbee`?`the room`:`the pocket`,n=e.id===`musicbee`?`${f(e.plays)} dated plays${e.legacy?` + ${f(e.legacy)} before tracking`:``}`:`${f(e.plays)} plays recorded by Navidrome`;return`<article class="source-card source-${e.id}">
        <div class="source-top">
          <span class="source-title">${y(e.id,e.label)}</span>
          <span class="source-place">${t}</span>
        </div>
        <strong class="source-count">${f(e.plays)}</strong>
        <span class="source-note">${n}</span>
        <div class="source-bar"><span style="width:${e.share}%"></span></div>
        <div class="source-foot">
          <span>${e.share}% of recorded plays</span>
          <span>${e.status===`ok`?`synced ${_(e.last_sync??null)}`:`not synced yet`}</span>
        </div>
      </article>`}).join(``),c=e.top.tracks.slice(0,10),l=Math.max(1,...c.map(e=>e.plays+e.legacy)),u=c.map((e,t)=>ie(e,t,l)).join(``),d=e.recent.slice(0,8).map(e=>`<li class="recent-row">
        <span class="recent-time">${v(e.time)}</span>
        <span class="recent-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}</span></span>
        <span class="recent-source">${y(e.source)}</span>
      </li>`).join(``),h=e.years.length?`Tracking spans ${e.years.length} ${e.years.length===1?`year`:`years`}${n.legacy?`, plus ${f(n.legacy)} listens from before daily tracking`:``}.`:`No plays recorded yet.`;return{html:`
    <section class="hero">
      <div class="hero-head">
        <p class="eyebrow">${v(r.label)} <span class="eyebrow-sep">/</span> ${v(o)}</p>
        <h1>Two rooms.<span class="accent">One listening history.</span></h1>
      </div>
      <div class="hero-body">
        <div class="hero-copy">
          <p class="lede">MusicBee on the laptop. Navidrome in your pocket. Both land in one local ledger, with no streaming account in between.</p>
          <div class="hero-figure">
            <strong>${f(n.plays)}</strong>
            <div class="hero-figure-copy">
              <span>recorded plays</span>
              <span>${f(n.tracks)} tracks<br />${f(n.artists)} artists</span>
            </div>
          </div>
          <p class="hero-foot">${v(h)}</p>
        </div>
        <div class="ribbon-panel">
          <div class="chart-head">
            <span class="chart-title">${i?`Daily`:`Weekly`} signal</span>
            <span class="legend">
              <span class="legend-item">${y(`musicbee`,`MusicBee`)}</span>
              <span class="legend-item">${y(`navidrome`,`Navidrome`)}</span>
            </span>
          </div>
          ${ee(a,190,i?`day`:`week`)}
          <div class="ribbon-foot">
            <span>Peak ${i?`day`:`week`}: ${v(ae(e))}</span>
            <span>${f(n.active_days)} active days</span>
          </div>
        </div>
      </div>
    </section>

    <section class="source-row">${s||S(`No sources configured.`)}</section>

    <section class="stat-row">
      ${x(`Tracks`,f(n.tracks),`canonical recordings`)}
      ${x(`Artists`,f(n.artists),`across both players`)}
      ${x(`Listening`,p(n.listening_seconds),n.unknown_duration_plays?`${f(n.unknown_duration_plays)} plays without duration`:`from known track lengths`)}
      ${x(`Active days`,f(n.active_days),`avg ${n.average_per_active_day} plays on those days`)}
      ${x(`Longest streak`,`${f(n.longest_streak)} d`,n.current_streak?`${f(n.current_streak)} days current`:`consecutive listening days`)}
    </section>

    <section class="two-col">
      <div class="panel panel-tracks">
        ${b(`Rotation`,`Top in rotation`,`Recorded plays in this range. Earlier MusicBee counts appear only in all-time views.`)}
        <ol class="track-list">${u||`<li class="empty">No tracks in this period.</li>`}</ol>
      </div>
      <div class="panel">
        ${b(`Clock`,`When you listen`,`Ambiguous same-timestamp plays are left out of the hour grid.`)}
        ${e.heatmap?T(e.heatmap.cells,e.heatmap.max):S(`Hour detail is available on the private dashboard.`)}
        ${oe(e)}
        <div class="heat-foot">
          <span>${v(D(e))}</span>
          <span>${f(n.ambiguous_plays)} ambiguous plays</span>
        </div>
      </div>
    </section>

    <section class="two-col two-col-wide">
      <div class="panel">
        ${b(`Calendar`,`The long view`,`Monthly recorded plays, split by source.`)}
        ${E(e.series.monthly)}
        <div class="legend legend-foot">
          <span class="legend-item">${y(`musicbee`,`MusicBee`)}</span>
          <span class="legend-item">${y(`navidrome`,`Navidrome`)}</span>
          <span class="legend-item">${f(n.plays)} plays · ${p(n.listening_seconds)}</span>
        </div>
      </div>
      <div class="panel">
        ${b(`Latest`,`Just played`,t?`The latest plays in this snapshot.`:`Straight from the local ledger.`)}
        <ul class="recent-list">${d||`<li class="empty">Nothing yet.</li>`}</ul>
      </div>
    </section>
    `,bind(e){te(e)}}}function ie(e,t,n){let r=e.plays+e.legacy,i=Math.max(2,r/n*100),a=r?e.musicbee/r*100:0,o=r?e.navidrome/r*100:0,s=r?e.legacy/r*100:0;return`<li class="track-row">
    <span class="rank">${String(t+1).padStart(2,`0`)}</span>
    <span class="track-main">
      <strong>${v(e.title)}</strong>
      <span>${v(e.artist)}${e.album?` · <em>${v(e.album)}</em>`:``}</span>
    </span>
    <span class="track-bar" aria-hidden="true" style="width:${i}%">
      <span class="track-bar-mb" style="width:${a}%"></span>
      <span class="track-bar-nav" style="width:${o}%"></span>
      <span class="track-bar-legacy" style="width:${s}%"></span>
    </span>
    <span class="track-plays">
      <strong>${f(r)}</strong>
      <small>${e.legacy?`+${f(e.legacy)} earlier`:`plays`}</small>
    </span>
  </li>`}function ae(e){let t=e.summary.busiest_day;return t?`${h(t.date)} · ${f(t.plays)} plays`:`none yet`}function D(e){let t=e.summary.busiest_day;return t?`Busiest day: ${h(t.date)} (${f(t.plays)} plays)`:`No active day yet`}function oe(e){let t=e.series.hourly;if(!t.length)return``;let n=t.map((e,t)=>({value:e,hour:t})).sort((e,t)=>t.value-e.value).slice(0,4).filter(e=>e.value>0);if(!n.length)return``;let r=n[0].value;return`<div class="hour-bars"><strong>Busiest hours</strong>${n.map(e=>`<div class="hour-row">
        <span>${String(e.hour).padStart(2,`0`)}:00</span>
        <i><b style="width:${e.value/r*100}%"></b></i>
        <span>${f(e.value)}</span>
      </div>`).join(``)}</div>`}function se(e){let t=e.top.artists.slice(0,15),n=Math.max(1,...t.map(e=>e.plays+e.legacy)),r=e.top.albums.slice(0,12),i=e.top.genres.slice(0,14),a=e.top.tracks,o=t.map((e,t)=>`<li class="artist-row">
        <span class="rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="artist-name">${v(e.name)}</span>
        ${O(e,n)}
        <span class="artist-plays">${f(e.plays+e.legacy)}<small>${e.legacy?`+${f(e.legacy)}`:`plays`}</small></span>
      </li>`).join(``),s=r.map((e,t)=>`<article class="album-card">
        <span class="album-index">${String(t+1).padStart(2,`0`)}</span>
        <strong>${v(e.name)}</strong>
        <span>${v(e.artist??``)}</span>
        <div class="album-foot">${O(e,Math.max(1,r[0].plays+r[0].legacy))}<b>${f(e.plays+e.legacy)}</b></div>
      </article>`).join(``),c=i.map(e=>`<span class="chip">${v(e.name)} <b>${f(e.plays+e.legacy)}</b></span>`).join(``),l=a.map(e=>ce(e)).join(``),u=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],d=Math.max(1,...e.series.weekday),m=e.series.weekday.map((e,t)=>`<div class="weekday-row">
        <span>${u[t]}</span>
        <div class="weekday-bar"><i style="width:${e/d*100}%"></i></div>
        <b>${f(e)}</b>
      </div>`).join(``),g=e.recent.slice(0,18).map(e=>`<li class="recent-row">
        <span class="recent-time">${v(h(e.day))} ${v(e.time)}</span>
        <span class="recent-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}${e.album?` · <em>${v(e.album)}</em>`:``}</span></span>
        <span class="recent-source">${y(e.source)}</span>
      </li>`).join(``),_=e.years.map(e=>`<article class="year-card">
        <span class="year-number">${e.year}</span>
        <strong>${f(e.plays)} plays</strong>
        <span>${v(e.top_artist)}</span>
        <span class="year-track">${v(e.top_track)}</span>
      </article>`).join(``);return{html:`
    <header class="view-head">
      <p class="eyebrow">The archive / ${v(e.meta.range.label)}</p>
      <h1>Every play leaves a mark.</h1>
      <p class="lede">Rankings, habits, and the parts of the library that keep pulling you back.</p>
    </header>

    <section class="two-col">
      <div class="panel">
        ${b(`Artists`,`Who earns the repeat`,`${f(e.summary.artists)} artists in this range.`)}
        <ol class="artist-list">${o||S(`No artists yet.`)}</ol>
      </div>
      <div class="panel">
        ${b(`Clock`,`Your listening week`,`Recorded plays by local weekday, then hour of day.`)}
        <div class="weekday-chart">${m}</div>
        <div class="divider"></div>
        ${e.heatmap?T(e.heatmap.cells,e.heatmap.max):S(`Hour detail is only in the private dashboard.`)}
      </div>
    </section>

    <section class="panel">
      ${b(`Albums`,`Records you wore out`,`Play counts roll up the album tags from each source.`)}
      <div class="album-grid">${s||S(`No albums yet.`)}</div>
    </section>

    <section class="panel">
      ${b(`Genres`,`The palette`,`Raw tags, counted as they are tagged. Unknown stays visible.`)}
      <div class="chips">${c||S(`No genre tags yet.`)}</div>
    </section>

    <section class="panel">
      ${b(`Tracks`,`The full ledger`,`${f(e.summary.plays)} plays · ${p(e.summary.listening_seconds)} of known listening time.`)}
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
      <p class="table-note" id="track-count">${f(a.length)} ranked tracks shown.</p>
    </section>

    <section class="two-col">
      <div class="panel">
        ${b(`Recent`,`The last page`,`Newest recorded plays first.`)}
        <ul class="recent-list recent-list-tall">${g||S(`Nothing yet.`)}</ul>
      </div>
      <div class="panel">
        ${b(`Years`,`The shelf`,`Every year with recorded plays.`)}
        <div class="year-grid">${_||S(`No years yet.`)}</div>
      </div>
    </section>
    `,bind(e){let t=e.querySelector(`#track-search`),n=e.querySelector(`#track-body`),r=e.querySelector(`#track-count`);if(!t||!n||!r)return;let i=Array.from(n.querySelectorAll(`tr[data-search]`));t.addEventListener(`input`,()=>{let e=t.value.trim().toLowerCase(),n=0;for(let t of i){let r=!e||(t.dataset.search??``).includes(e);t.hidden=!r,r&&(n+=1)}r.textContent=`${n} of ${i.length} ranked tracks shown.`})}}}function O(e,t){let n=e.plays+e.legacy,r=n?e.musicbee/n*100:0,i=n?e.navidrome/n*100:0;return`<span class="name-bar" aria-hidden="true">
    <span class="name-bar-fill" style="width:${Math.max(2,n/t*100)}%">
      <i class="fill-mb" style="width:${r}%"></i><i class="fill-nav" style="width:${i}%"></i>
    </span>
  </span>`}function ce(e){let t=e.plays+e.legacy;return`<tr data-search="${v(`${e.title} ${e.artist} ${e.album}`.toLowerCase())}">
    <td class="rank-cell">${f(t)}</td>
    <td><strong>${v(e.title)}</strong><span class="cell-sub">${v(e.artist)}</span></td>
    <td class="cell-muted">${v(e.album)}</td>
    <td><span class="source-pair">${e.musicbee?y(`musicbee`):``}${e.navidrome?y(`navidrome`):``}${e.legacy?`<span class="dot dot-legacy" title="Before daily tracking"></span>`:``}</span></td>
    <td class="num">${e.legacy?`<strong>${f(t)}</strong><span class="cell-sub">${f(e.plays)} logged</span>`:f(t)}</td>
  </tr>`}function k(e,t,n){let r=t.map(t=>`<button class="year-pill ${t===e.year?`is-active`:``}" data-year="${t}" type="button">${t}</button>`).join(``),i=e.top.tracks.slice(0,5).map((e,t)=>`<li class="wrapped-track">
        <span class="wrapped-rank">${t+1}</span>
        <span class="wrapped-track-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}</span></span>
        <b>${f(e.plays+e.legacy)}</b>
      </li>`).join(``),a=e.top.artists.slice(0,5).map((e,t)=>`<li><span>${String(t+1).padStart(2,`0`)}</span>${v(e.name)}<b>${f(e.plays+e.legacy)}</b></li>`).join(``),o=e.traits.map(e=>`<div class="trait"><strong>${v(e.label)}</strong><span>${v(e.evidence)}</span></div>`).join(``),s=e.previous?e.previous.plays<20?`Only ${f(e.previous.plays)} plays in ${e.previous.year}, so the comparison is noisy.`:`${e.previous.plays>e.summary.plays?`Down`:`Up`} ${Math.abs(e.previous.change_pct??0).toFixed(0)}% from ${f(e.previous.plays)} plays in ${e.previous.year}.`:`No earlier year to compare yet.`,c=e.new_artists.slice(0,12).map(e=>`<span class="chip">${v(e)}</span>`).join(``),l=e.sources.map(e=>`<div class="poster-source">
        <span>${y(e.id,e.label)}</span>
        <b>${f(e.plays)}</b>
        <small>${e.share}%</small>
      </div>`).join(``),u=Math.max(1,...e.monthly.map(e=>e.musicbee+e.navidrome)),d=e.monthly.map(e=>`<span>
        <i class="nav" style="height:${e.navidrome/u*100}%"></i>
        <i class="mb" style="height:${e.musicbee/u*100}%"></i>
      </span>`).join(``),m=[...e.sources].sort((e,t)=>t.plays-e.plays)[0];return{html:`
    <header class="view-head view-head-row">
      <div>
        <p class="eyebrow">Year in review</p>
        <h1>${e.year} in <span class="accent">repeat.</span></h1>
        <p class="lede">The year measured in plays, not streams. ${e.new_artist_count?`${f(e.new_artist_count)} artists entered your history.`:``}</p>
      </div>
      <div class="year-pills" role="group" aria-label="Choose a year">${r}</div>
    </header>

    <section class="wrapped-hero">
      <article class="poster" id="wrapped-poster">
        <div class="poster-kicker"><span>MUSESTAT</span><span>YEAR IN SOUND</span></div>
        <div class="poster-year">${e.year}</div>
        <div class="poster-total">
          <strong>${f(e.summary.plays)}</strong>
          <span>plays<br />${p(e.summary.listening_seconds)}</span>
        </div>
        <div class="poster-months" aria-hidden="true">${d}</div>
        <div class="poster-artist">
          <span>Top artist</span>
          <strong>${v(e.top.artists[0]?.name??`—`)}</strong>
        </div>
        <div class="poster-sources">${l}</div>
        <div class="poster-foot"><span>${v(e.summary.busiest_day?`Busiest day ${h(e.summary.busiest_day.date)}`:``)}</span><span>LOCAL LEDGER</span></div>
      </article>
      <div class="wrapped-side">
        <div class="panel panel-flush">
          ${b(`Top five`,`On repeat`,`Recorded plays; earlier MusicBee counts included where known.`)}
          <ol class="wrapped-tracks">${i||S(`No plays this year.`)}</ol>
        </div>
        <div class="traits">${o||`<div class="trait"><strong>Quiet year</strong><span>Not enough plays to read a pattern.</span></div>`}</div>
      </div>
    </section>

    <section class="stat-row">
      ${A(`Plays`,f(e.summary.plays),`recorded this year`)}
      ${A(`Hours`,p(e.summary.listening_seconds),`known track lengths`)}
      ${A(`Active days`,f(e.summary.active_days),`${f(e.summary.tracks)} unique tracks`)}
      ${A(`Longest streak`,`${f(e.longest_streak)} d`,`consecutive listening`)}
      ${A(`Top source`,m?.label??`—`,m?`${m.share}% of plays`:``)}
    </section>

    <section class="two-col">
      <div class="panel">
        ${b(`Shape`,`The year, month by month`,`Two channels, one calendar.`)}
        ${E(e.monthly,210)}
      </div>
      <div class="panel">
        ${b(`Artists`,`The supporting cast`,`Top five by plays.`)}
        <ol class="mini-ranked">${a||S(`No artists yet.`)}</ol>
        <div class="divider"></div>
        <p class="mini-note">${v(s)}</p>
      </div>
    </section>

    <section class="two-col">
      <div class="panel">
        ${b(`New`,`First-time artists`,`Artists whose first recorded play happened this year.`)}
        <div class="chips">${c||S(`No new artists recorded.`)}</div>
        ${e.new_artist_count>12?`<p class="mini-note">+${f(e.new_artist_count-12)} more first listens.</p>`:``}
      </div>
      <div class="panel">
        ${b(`Moment`,`The peak`,`The day with the most plays.`)}
        <div class="peak">
          <strong>${e.busiest_day?f(e.busiest_day.plays):`0`}</strong>
          <span>${e.busiest_day?`plays on ${h(e.busiest_day.date)}`:`no plays yet`}</span>
        </div>
        <button class="button button-primary" id="share-card" type="button">Download share card</button>
        <p class="mini-note">A 1080 × 1350 PNG. Nothing is uploaded.</p>
      </div>
    </section>
    `,bind(t){t.querySelectorAll(`.year-pill`).forEach(e=>{e.addEventListener(`click`,()=>n(Number(e.dataset.year)))}),t.querySelector(`#share-card`)?.addEventListener(`click`,()=>{le(e).catch(e=>alert(String(e)))})}}}function A(e,t,n){return`<div class="stat"><span class="stat-label">${v(e)}</span><strong class="stat-value">${v(t)}</strong><span class="stat-note">${v(n)}</span></div>`}async function le(e){await document.fonts.ready;let t=document.createElement(`canvas`);t.width=1080,t.height=1350;let n=t.getContext(`2d`);if(!n)throw Error(`Canvas is unavailable.`);n.fillStyle=`#0b0e16`,n.fillRect(0,0,1080,1350);let r=n.createRadialGradient(880,180,20,880,180,620);r.addColorStop(0,`rgba(145,167,255,0.28)`),r.addColorStop(1,`rgba(145,167,255,0)`),n.fillStyle=r,n.fillRect(0,0,1080,900);let i=n.createRadialGradient(140,1180,20,140,1180,520);i.addColorStop(0,`rgba(255,155,122,0.22)`),i.addColorStop(1,`rgba(255,155,122,0)`),n.fillStyle=i,n.fillRect(0,700,1080,650),n.fillStyle=`#f3ede2`,n.font=`600 22px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`,n.fillText(`MUSESTAT / YEAR IN SOUND`,72,96),n.font=`700 220px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`,n.fillText(String(e.year),64,300),n.font=`600 30px 'Inter Variable', Inter, sans-serif`,n.fillStyle=`#ff9b7a`,n.fillText(`${f(e.summary.plays)} plays · ${p(e.summary.listening_seconds)}`,72,360),n.fillStyle=`#f3ede2`,n.font=`500 28px 'Inter Variable', Inter, sans-serif`,n.fillText(`TOP TRACKS`,72,450),e.top.tracks.slice(0,5).forEach((e,t)=>{let r=520+t*88;n.fillStyle=`#6f7890`,n.font=`500 26px 'Space Grotesk Variable', sans-serif`,n.fillText(String(t+1).padStart(2,`0`),72,r),n.fillStyle=`#f3ede2`,n.font=`600 34px 'Space Grotesk Variable', sans-serif`,n.fillText(j(e.title,40),136,r),n.fillStyle=`#a6acbc`,n.font=`400 24px 'Inter Variable', sans-serif`,n.fillText(j(`${e.artist} · ${f(e.plays+e.legacy)} plays`,52),136,r+32)}),n.strokeStyle=`rgba(243,237,226,0.14)`,n.beginPath(),n.moveTo(72,1010),n.lineTo(1008,1010),n.stroke();let a=e.sources,o=72;a.forEach(e=>{n.fillStyle=e.id===`musicbee`?`#ff9b7a`:`#91a7ff`,n.fillRect(o,1060,18,18),n.fillStyle=`#f3ede2`,n.font=`600 28px 'Space Grotesk Variable', sans-serif`,n.fillText(`${e.label} ${f(e.plays)}`,o+32,1078),o+=360}),n.fillStyle=`#a6acbc`,n.font=`400 24px 'Inter Variable', sans-serif`,n.fillText(`Top artist: ${j(e.top.artists[0]?.name??`—`,34)}`,72,1150),n.fillText(`Busiest day: ${e.busiest_day?h(e.busiest_day.date):`—`}`,72,1190),n.fillText(`One local ledger. MusicBee + Navidrome.`,72,1260),n.fillStyle=`#6f7890`,n.font=`500 20px 'Space Grotesk Variable', sans-serif`,n.fillText(`NO STREAMING ACCOUNT REQUIRED`,72,1300);let s=await new Promise(e=>t.toBlob(e,`image/png`));if(!s)throw Error(`Could not render the share card.`);let c=URL.createObjectURL(s),l=document.createElement(`a`);l.href=c,l.download=`musestat-${e.year}.png`,l.click(),setTimeout(()=>URL.revokeObjectURL(c),3e3)}function j(e,t){return e.length>t?`${e.slice(0,t-1)}…`:e}var ue=/\b(remaster(ed)?|deluxe|expanded|special edition|anniversary edition|mono|stereo|single version|album version|radio edit|bonus track|explicit|clean)\b/g,de=/\b(19|20)\d{2}\b|\b(remaster(ed)?|deluxe|expanded|edition|mono|stereo|version|mix|bonus|explicit|clean)\b/g;function M(e){return(e||``).normalize(`NFKD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,` `).trim()}function N(e){return M(M(e).replace(ue,` `))}function P(e){return N(e).replace(de,` `).replace(/\s+/g,` `).trim()}function F(e){let t=M(e),n=new Set;t&&n.add(t);for(let t of(e||``).split(/[;,]| feat\.?| featuring /i)){let e=M(t);e&&n.add(e)}return[...n]}function fe(e){let t={byName:new Map,byLoose:new Map,byTitle:new Map,byLooseTitle:new Map,tracks:e.tracks},n=(e,t,n)=>{let r=e.get(t);r?r.push(n):e.set(t,[n])};return e.tracks.forEach((e,r)=>{let[i,a]=e;for(let e of F(a))n(t.byName,`${e}\u0000${N(i)}`,r),n(t.byLoose,`${e}\u0000${P(i)}`,r);n(t.byTitle,N(i),r),n(t.byLooseTitle,P(i),r)}),t}function I(e){return(e[3]||0)+(e[4]||0)}function L(e,t){return!e||!e.length?null:e.reduce((e,n)=>I(t.tracks[n])>I(t.tracks[e])?n:e)}function pe(e){let t=(e||``).trim();if(!t)throw Error(`Paste a playlist or upload a file with at least one track.`);let n=t.split(/\r?\n/),r=n[0]||``,i=r.includes(`	`)?`	`:r.includes(`,`)?`,`:``;if(i){let e=r.split(i).map(e=>e.trim().toLowerCase()),t=e.findIndex(e=>[`artist`,`artist name`,`artist(s)`].includes(e)),a=e.findIndex(e=>[`title`,`track`,`track name`,`song`,`name`].includes(e));if(t>=0&&a>=0)return R(n.slice(1).map(e=>e.split(i)).filter(e=>e.length>Math.max(t,a)).map(e=>({artist:e[t].trim(),title:e[a].trim()})).filter(e=>e.title))}let a=[];for(let e of n){let t=e.trim();if(!t||t.startsWith(`#`))continue;let n;n=t.includes(`	`)?t.split(`	`).map(e=>e.trim()).filter(Boolean):t.includes(` | `)?t.split(` | `).map(e=>e.trim()).filter(Boolean):t.split(/\s+[-\u2013\u2014]\s+/).map(e=>e.trim()),n.length>=2?a.push({artist:n[0],title:n[1]}):a.push({artist:``,title:n[0]||``})}return R(a)}function R(e){let t=new Set,n=[];for(let r of e){let e=`${M(r.artist)}\u0000${N(r.title)}`;t.has(e)||(t.add(e),n.push(r))}if(!n.length)throw Error(`No tracks were found in that list.`);if(n.length>2e3)throw Error(`That playlist is too large. Try 2000 tracks or fewer.`);return n}function z(e,t){let n=fe(e),r=new Map,i=[];for(let a of t){let t=null;for(let e of F(a.artist))if(t=L(n.byName.get(`${e}\u0000${N(a.title)}`),n),t===null&&(t=L(n.byLoose.get(`${e}\u0000${P(a.title)}`),n)),t!==null)break;if(t===null&&!a.artist&&(t=L(n.byTitle.get(N(a.title)),n),t===null)){let e=n.byLooseTitle.get(P(a.title));e&&e.length===1&&(t=e[0])}if(t===null){i.push({artist:a.artist,title:a.title});continue}let o=e.tracks[t];r.set(t,{title:o[0],artist:o[1],album:o[2],plays:I(o)})}let a=[...r.values()],o=a.filter(e=>e.plays>0),s=a.length?Math.round(o.length/a.length*1e3)/10:0,c=[...new Set(o.map(e=>e.artist))].sort();return{kind:`playlist`,score:s,label:`${o.length} of ${a.length} tracks heard`,matched:a.length,heard:o.length,total:t.length,unmatched_count:i.length,unmatched:i.slice(0,25),unheard:a.filter(e=>e.plays===0).slice(0,25),heard_tracks:o.slice(0,25),shared_artists:c.slice(0,20),range:`all`,explanation:`Share of distinct, identifiable tracks you have played at least once (all-time public snapshot).`}}function me(e,t){let n=e.artists.slice(0,50).map(([e,t])=>({name:e,plays:t+0})),r=t.slice(0,50),i=n.reduce((e,t)=>e+t.plays,0)||1,a=r.reduce((e,t)=>e+t.plays,0)||1,o=new Map(n.map(e=>[M(e.name),{...e,share:e.plays/i}])),s=new Map(r.map(e=>[M(e.name),{...e,share:e.plays/a}])),c=new Map;for(let[e,t]of s)for(let n of F(t.name))c.set(n,e);let l=0,u=[],d=new Set;for(let[e,t]of o){let n=s.has(e)?e:``;if(!n)for(let e of F(t.name)){let t=c.get(e);if(t){n=t;break}}if(!n||d.has(n))continue;d.add(n);let r=s.get(n);if(!r)continue;let i=Math.min(t.share,r.share);l+=i,u.push({name:r.name,your_share:Math.round(t.share*1e3)/10,their_share:Math.round(r.share*1e3)/10,you:t.plays,them:r.plays})}return u.sort((e,t)=>Math.min(t.your_share,t.their_share)-Math.min(e.your_share,e.their_share)),{kind:`profile`,score:Math.round(l*1e3)/10,label:`${u.length} shared artists`,shared_artists:u.slice(0,20),overlap_count:u.length,my_top:n.slice(0,10),their_top:r.slice(0,10),range:`all`,explanation:`Overlap of artist shares: your public all-time top 50 against theirs. Identical lists score 100.`}}async function B(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok)throw t.status===404?Error(`That playlist or profile is private or does not exist.`):t.status===429?Error(`The provider rate-limited this request. Try again in a minute.`):Error(`The provider returned HTTP ${t.status}.`);return t.json()}function he(e){let t=(e||``).trim(),n;try{n=new URL(t)}catch{throw Error(`Links must start with http:// or https://`)}if(n.protocol!==`http:`&&n.protocol!==`https:`)throw Error(`Links must start with http:// or https://`);let r=n.hostname.toLowerCase();if(![`listenbrainz.org`,`www.listenbrainz.org`,`last.fm`,`www.last.fm`,`open.spotify.com`,`spotify.com`].includes(r))throw Error(`Supported links: public ListenBrainz playlists and profiles, Last.fm profiles, and Spotify track lists only.`);if(r.includes(`spotify`))throw Error(`Spotify restricts public playlist contents to the playlist owner. Export the playlist as CSV or paste an Artist – Track list instead.`);let i=t.match(/listenbrainz\.org\/playlist\/([0-9a-fA-F-]{36})/);if(i)return{kind:`playlist`,provider:`listenbrainz`,id:i[1]};let a=t.match(/listenbrainz\.org\/user\/([^/?#]+)/);if(a)return{kind:`profile`,provider:`listenbrainz`,id:decodeURIComponent(a[1])};let o=t.match(/last\.fm\/user\/([^/?#]+)/);if(o)return{kind:`profile`,provider:`lastfm`,id:decodeURIComponent(o[1])};throw Error(`That link doesn't contain a supported playlist or profile.`)}async function V(e){let t=await u();if(e.mode===`text`)return z(t,pe(e.value));let n=he(e.value);if(n.provider===`lastfm`)throw Error(`Last.fm profiles need a free API key, which the public snapshot does not hold. Use a public ListenBrainz profile.`);if(n.kind===`profile`){let e=((await B(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(n.id)}/artists?range=all_time&count=50&offset=0`)).payload?.artists??[]).map(e=>({name:e.artist_name||``,plays:Number(e.listen_count)||0})).filter(e=>e.name);if(!e.length)throw Error(`That profile has no public listening statistics yet.`);return me(t,e)}let r=((await B(`https://api.listenbrainz.org/1/playlist/${n.id}`)).playlist?.track??[]).map(e=>({artist:e.creator||``,title:e.title||``})).filter(e=>e.title);if(!r.length)throw Error(`That ListenBrainz playlist has no readable tracks.`);return z(t,r)}function ge(e,t){let n=e.static?`<option value="all" selected>All time (public snapshot)</option>`:e.ranges.map(e=>`<option value="${v(e.key)}" ${e.key===t?`selected`:``}>${v(e.label)}</option>`).join(``);return{html:`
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
            <select id="compare-range" ${e.static?`disabled`:``}>${n}</select>
          </label>
          <button class="button button-primary" id="compare-run" type="button">Find the match</button>
        </div>
        <p class="compare-error" id="compare-error" role="alert"></p>
      </div>
      <div class="panel compare-aside">
        ${b(`How it works`,`The honest version`)}
        <p><strong>Playlist:</strong> the share of distinct, identifiable tracks you have played at least once in the selected range. Unreadable entries lower the denominator, not your score.</p>
        <p><strong>Profile:</strong> ${e.static?`your public all-time top 50`:`your top 50 in the selected range`} against the profile's public all-time top 50. The score adds the smaller share for every shared artist. Identical top lists score 100.</p>
        <p class="mini-note">Not a recommendation engine. No account, no tracking, no upload of your history.${e.static?` The public snapshot compares against all-time plays.`:``}</p>
        <div class="divider"></div>
        <p class="mini-note">Try the public ListenBrainz profile of someone whose taste you know, or paste a playlist you have been circling.</p>
      </div>
    </section>

    <section id="compare-result" class="compare-result" aria-live="polite"></section>
    `,bind(t){let n=`text`,r=t.querySelector(`#compare-value`),i=t.querySelector(`#compare-url`),a=t.querySelector(`#compare-range`),o=t.querySelector(`#compare-error`),c=t.querySelector(`#compare-result`),l=t.querySelector(`#compare-run`),u=t.querySelector(`#field-text`),d=t.querySelector(`#field-url`);t.querySelectorAll(`.segment`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.mode??`text`,t.querySelectorAll(`.segment`).forEach(t=>{t.classList.toggle(`is-active`,t===e),t.setAttribute(`aria-selected`,String(t===e))}),u&&d&&(u.hidden=n!==`text`,d.hidden=n!==`url`)})}),l?.addEventListener(`click`,async()=>{if(!o||!c||!l)return;o.textContent=``;let t=n===`text`?r?.value??``:i?.value??``;if(!t.trim())o.textContent=n===`text`?`Paste at least one track.`:`Paste a supported public link.`;else{l.disabled=!0,l.textContent=`Reading…`,c.innerHTML=`<div class="panel loading">Comparing your ledger with that list…</div>`;try{let r=e.static?await V({mode:n,value:t}):await s({mode:n,value:t,range:a?.value??`all`});c.innerHTML=_e(r)}catch(e){c.innerHTML=``,o.textContent=e instanceof Error?e.message:String(e)}finally{l.disabled=!1,l.textContent=`Find the match`}}})}}}function _e(e){let t=e.kind===`profile`;return`<div class="result-card">
    <div class="result-top">
      ${ne(e.score,t?`artist overlap`:`playlist heard`)}
      <div class="result-copy">
        <p class="eyebrow">${t?`Profile match`:`Playlist overlap`}</p>
        <h2>${v(e.label)}</h2>
        <p>${v(e.explanation??``)}</p>
        ${e.provider?`<p class="mini-note">${v(e.provider===`listenbrainz`?`ListenBrainz`:e.provider)}${e.profile?` · ${v(e.profile)}`:``}</p>`:``}
      </div>
    </div>
    ${t?ye(e):ve(e)}
  </div>`}function ve(e){let t=(e.heard_tracks??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>${f(e.plays)}</b></li>`).join(``),n=(e.unheard??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>—</b></li>`).join(``),r=(e.unmatched??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist||`artist unknown`)}</small></span><b>?</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>In your history <span>${f(e.heard??0)}</span></h3>
      <ul class="result-list">${t||`<li class="empty">None of these tracks are in your history yet.</li>`}</ul>
    </div>
    <div class="result-block">
      <h3>Not played yet <span>${f((e.matched??0)-(e.heard??0))}</span></h3>
      <ul class="result-list">${n||`<li class="empty">You have played every identifiable track.</li>`}</ul>
      ${r?`<h3 class="result-sub">Could not identify <span>${f(e.unmatched_count??0)}</span></h3><ul class="result-list muted">${r}</ul>`:``}
    </div>
  </div>`}function ye(e){let t=(e.shared_artists??[]).map(e=>typeof e==`string`?`<li><span>${v(e)}</span></li>`:`<li class="share-row">
        <span class="share-name">${v(e.name)}</span>
        <span class="share-bars"><i class="share-you" style="width:${e.your_share}%"></i><i class="share-them" style="width:${e.their_share}%"></i></span>
        <b>${e.your_share}% / ${e.their_share}%</b>
      </li>`).join(``),n=(e.my_top??[]).map(e=>`<li><span>${v(e.name)}</span><b>${f(e.plays)}</b></li>`).join(``),r=(e.their_top??[]).map(e=>`<li><span>${v(e.name)}</span><b>${f(e.plays)}</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>Shared artists <span>${f(e.overlap_count??0)}</span></h3>
      <ul class="result-list share-list">${t||`<li class="empty">No shared artists in either top 50.</li>`}</ul>
    </div>
    <div class="result-block">
      <div class="result-columns">
        <div><h3>You</h3><ul class="result-list">${n}</ul></div>
        <div><h3>Them</h3><ul class="result-list">${r}</ul></div>
      </div>
    </div>
  </div>`}function be(e,t,n){if(e.static)return{html:`
      <header class="view-head">
        <p class="eyebrow">Status</p>
        <h1>A published snapshot.</h1>
        <p class="lede">This page was generated ${v(_(e.generated_at))} from the local ledger. Source health and the database live on the laptop.</p>
      </header>
      <section class="panel">
        ${b(`Snapshot`,`What is public`,`Only the allowlisted aggregate leaves the laptop.`)}
        <p>Ranges: ${e.ranges.map(e=>`<span class="chip">${v(e.label)}</span>`).join(` `)}</p>
        <p class="mini-note">No database, file paths, account names, or raw play events are in this build. Open the private dashboard for live sync status and playlist matching.</p>
      </section>`,bind(){}};let r=n?.sources??[],i=n?.publish,a=n?.web,o=r.map(e=>`<tr>
        <td><strong>${v(e.id===`musicbee`?`MusicBee`:`Navidrome`)}</strong></td>
        <td class="num">${f(Number(e.plays??0))}</td>
        <td class="num">${f(Number(e.legacy??0))}</td>
        <td class="num">${f(Number(e.tracks??0))}</td>
        <td>${v(String(e.first??`—`).slice(0,10))} → ${v(String(e.last??`—`).slice(0,10))}</td>
        <td>${v(_(String(e.last_sync??``)))}</td>
        <td>${v(String(e.status??`never`))}</td>
      </tr>`).join(``),s=r.filter(e=>e.message).map(e=>`<p class="notice">${v(e.id)}: ${v(e.message)}</p>`).join(``);return{html:`
    <header class="view-head">
      <p class="eyebrow">Status</p>
      <h1>The engine room.</h1>
      <p class="lede">Both inputs, the local database, and the publish target. No credentials are shown here.</p>
    </header>

    <section class="stat-row">
      ${x(`Database`,`local`,v(String(n?.database??``)))}
      ${x(`Snapshot`,v(String(a?.built?`built`:`missing`)),v(String(a?.dist??``)))}
      ${x(`Publish`,v(String(i?.remote?`remote set`:`local only`)),v(String(i?.directory??``)))}
      ${x(`Timezone`,v(e.timezone),`generated ${_(e.generated_at)}`)}
    </section>

    <section class="panel">
      ${b(`Sources`,`Coverage`,`Recorded plays are dated. Legacy counts are earlier MusicBee totals with no recoverable timestamp.`)}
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
        ${b(`Publish`,`The daily hand-off`,`Only this static build goes to GitHub.`)}
        <dl class="status-list">
          <dt>Directory</dt><dd><code>${v(String(i?.directory??``))}</code></dd>
          <dt>Remote</dt><dd>${i?.remote?`<code>${v(String(i.remote))}</code>`:`not configured`}</dd>
          <dt>Branch</dt><dd><code>${v(String(i?.branch??`main`))}</code></dd>
        </dl>
        <p class="mini-note">Set <code>publish.remote</code> in config.toml, then run <code>musestat publish</code>. The daily task will commit and push from a separate checkout.</p>
      </div>
      <div class="panel">
        ${b(`Rules`,`What the numbers mean`)}
        <ul class="rules">
          <li><strong>Recorded plays</strong> have a timestamp from MusicBee or Navidrome.</li>
          <li><strong>Legacy</strong> is MusicBee play count left after the one recoverable last-play anchor. It only appears in all-time rankings.</li>
          <li><strong>Ambiguous</strong> means Symfonium submitted several offline listens with one timestamp. They count as plays, but stay out of the hour grid.</li>
          <li><strong>Listening time</strong> uses known track lengths. Legacy plays have no duration.</li>
        </ul>
      </div>
    </section>

    <section class="panel">
      ${b(`Coverage note`,`What is reliable`,t?`${m(t.meta.coverage.start,t.meta.coverage.end,t.meta.timezone)} · ${f(t.summary.ambiguous_plays)} ambiguous plays · ${f(t.summary.legacy)} legacy counts`:``)}
      <p>Navidrome history starts when its scrobble recording was enabled. Old play totals are not turned into invented dates. If a source stops, the last successful snapshot stays available and sync status says what failed.</p>
      <p class="mini-note">Commands: <code>musestat sync</code> · <code>musestat serve</code> · <code>musestat daily</code> · <code>musestat doctor</code></p>
    </section>
    `,bind(){}}}var H=[`overview`,`explore`,`wrapped`,`compare`,`status`],U={overview:`<svg viewBox="0 0 24 24"><path d="M4 19V9m5 10V5m5 14v-7m5 7V8"/></svg>`,explore:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="m14.5 9.5-1.6 3.4-3.4 1.6 1.6-3.4z"/></svg>`,wrapped:`<svg viewBox="0 0 24 24"><path d="M5 20V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v13l-7-3.5z"/></svg>`,compare:`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14M4 9h8M12 15h8"/></svg>`,status:`<svg viewBox="0 0 24 24"><path d="M4 17h4l2-8 4 12 2-6h4"/></svg>`},W={view:`overview`,range:`all`,source:`all`,year:null},G,K=0,q=new Map,J=document.querySelector(`#app`);function Y(){let e=location.hash.replace(/^#\/?/,``).split(`?`)[0];return H.includes(e)?e:`overview`}function xe(){return`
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
    </a>`).join(``)}</nav>`}function X(e){return{overview:`Overview`,explore:`Explore`,wrapped:`Wrapped`,compare:`Compare`,status:`Status`}[e]}function Z(){let e=document.querySelector(`#range-pills`);e&&(e.innerHTML=G.ranges.map(e=>`<button class="pill ${e.key===W.range?`is-active`:``}" data-range="${v(e.key)}" type="button">${v(e.label)}</button>`).join(``),e.querySelectorAll(`[data-range]`).forEach(e=>{e.addEventListener(`click`,()=>{W.range=e.dataset.range??`all`,Z(),$()})}));let t=document.querySelector(`#source-switch`);t&&(G.static?t.hidden=!0:(t.innerHTML=[[`all`,`Both`,`Both players`],[`musicbee`,`MusicBee`,`MusicBee only`],[`navidrome`,`Navidrome`,`Navidrome only`]].map(([e,t,n])=>`<button class="segment ${W.source===e?`is-active`:``}" data-source="${e}" type="button" title="${n}">${e===`all`?``:`<i class="dot dot-${e}"></i>`}<span>${t}</span></button>`).join(``),t.querySelectorAll(`[data-source]`).forEach(e=>{e.addEventListener(`click`,()=>{W.source=e.dataset.source??`all`,Z(),$()})}))),document.querySelectorAll(`[data-nav]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.nav===W.view)});let n=document.querySelector(`#mode-badge span`);n&&(n.textContent=G.static?`snapshot`:`private · live`);let r=document.querySelector(`[data-rail-foot]`);r&&(r.innerHTML=G.static?`Snapshot<br>${v(_(G.generated_at))}`:`Live from the laptop<br>${v(G.timezone)}`);let i=document.querySelector(`[data-foot-meta]`);i&&(i.textContent=`${G.static?`Snapshot`:`Live`} · generated ${_(G.generated_at)} · ${G.timezone}`)}async function Q(e,t){let n=`${e}|${t}`,r=q.get(n);if(r)return r;let i=await a(e,t);return q.set(n,i),i}async function $(){let e=++K,t=document.querySelector(`#view`);if(t){t.innerHTML=`<div class="skeleton">Reading the ledger…</div>`,Z();try{if(W.view===`compare`){let{html:n,bind:r}=ge(G,W.range);if(e!==K)return;t.innerHTML=n,r(t);return}if(W.view===`wrapped`){let n=await o(W.year??G.years[0]??new Date().getFullYear());if(e!==K)return;let{html:r,bind:i}=k(n,G.years,e=>{W.year=e,$()});t.innerHTML=r,i(t);return}if(W.view===`status`){let[n,i]=await Promise.all([Q(W.range,W.source),r()?Promise.resolve(null):c().catch(()=>null)]);if(e!==K)return;let{html:a,bind:o}=be(G,n,i);t.innerHTML=a,o(t);return}let n=await Q(W.range,W.source);if(e!==K)return;if(W.view===`explore`){let{html:e,bind:r}=se(n);t.innerHTML=e,r(t);return}let{html:i,bind:a}=re(n,G.static);t.innerHTML=i,a(t)}catch(n){if(e!==K)return;t.innerHTML=`<div class="error-panel"><h2>Could not read the ledger.</h2><p>${v(n instanceof Error?n.message:String(n))}</p></div>`}}}async function Se(){try{G=await i()}catch(e){J.innerHTML=`<div class="skeleton" style="padding:40px;text-align:center">MuseStat could not load its metadata.<br>${v(e instanceof Error?e.message:String(e))}</div>`;return}location.hash||history.replaceState(null,``,`#/overview`),W.view=Y(),G.years.length&&(W.year=G.years[0]),G.ranges.some(e=>e.key===`all`)||(W.range=G.ranges[0]?.key??`all`),J.innerHTML=xe(),Z(),await $(),window.addEventListener(`hashchange`,()=>{let e=Y();e!==W.view&&(W.view=e,$())})}Se();