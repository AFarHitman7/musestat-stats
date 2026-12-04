(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=!1,t=null;async function n(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok){let e=`${t.status} ${t.statusText}`;try{e=(await t.json()).detail||e}catch{}throw Error(e)}return t.json()}function r(){return e}async function i(r=!1){if(t&&!r)return t;if(!window.__MUSESTAT_STATIC__)try{return t=await n(`/api/meta`),e=!1,t}catch{}let i=await n(`./data/index.json`);return t={version:String(i.version),generated_at:i.generated_at,timezone:i.timezone,ranges:i.ranges,years:i.years,compare:!1,static:!0,recent_limit:i.recent_limit},e=!0,t}async function a(t,r=`all`){return n(e?`./data/dashboard-${t.replace(`:`,`-`)}.json`:`/api/dashboard?range=${encodeURIComponent(t)}&source=${encodeURIComponent(r)}`)}async function o(t){return n(e?`./data/wrapped-${t}.json`:`/api/wrapped?year=${t}`)}async function s(t){if(e)throw Error(`Taste matching needs the private dashboard. Start MuseStat on your laptop to compare.`);let n=await fetch(`/api/compare`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(t)});if(!n.ok){let e=`Comparison failed.`;try{e=(await n.json()).detail||e}catch{}throw Error(e)}return n.json()}async function c(){if(e)throw Error(`Status is only available on the private dashboard.`);return n(`/api/status`)}var l=null;async function u(){if(!e)throw Error(`The local comparison API is available.`);return l||=await n(`./data/compare.json`),l}var d=new Intl.NumberFormat(`en-US`);function f(e){return d.format(Math.round(e||0))}function p(e){if(!e)return`0 h`;let t=e/3600;return t<1?`${Math.round(e/60)} min`:t<100?`${t.toFixed(1)} h`:`${f(t)} h`}function m(e,t,n){if(!e||!t)return`No plays yet`;let r=new Date(e),i=new Date(t),a=new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(r)===new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(i);return`${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,...a?{}:{year:`numeric`},...n?{timeZone:n}:{}}).format(r)} — ${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,...n?{timeZone:n}:{}}).format(i)}`}function h(e){return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`}).format(new Date(e+`T12:00:00`))}function g(e){return new Intl.DateTimeFormat(`en-GB`,{month:`short`}).format(new Date(`${e}-02T12:00:00`))}function _(e){if(!e)return`never`;let t=new Date(e);return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(t)}function v(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function y(e,t){return`<span class="dot dot-${v(e)}" aria-hidden="true"></span>${t?`<span class="dot-label">${v(t)}</span>`:``}`}function b(e){return`<div class="empty"><p>${v(e)}</p></div>`}var x=`#1c4ed8`,S=`#d94f1e`;function ee(e,t=190,n=`week`){if(!e.length)return`<div class="empty">No timeline data yet.</div>`;let r={top:18,right:8,bottom:28,left:34},i=920-r.left-r.right,a=t-r.top-r.bottom,o=e.map(e=>e.musicbee+e.navidrome),s=Math.max(1,...o),c=i/e.length,l=Math.max(2,Math.min(14,c*.72)),u=[0,.5,1].map(e=>{let t=r.top+a*(1-e);return`<line x1="${r.left}" x2="${920-r.right}" y1="${t}" y2="${t}" class="grid"/>
        <text x="${r.left-8}" y="${t+3}" text-anchor="end" class="axis">${Math.round(s*e)}</text>`}).join(``),d=e.map((e,t)=>{let n=r.left+t*c+(c-l)/2,i=e.musicbee+e.navidrome,o=e.musicbee/s*a,u=e.navidrome/s*a,d=r.top+a-o-u,f=`${h(e.date)} · ${i} ${i===1?`play`:`plays`} · MusicBee ${e.musicbee} · Navidrome ${e.navidrome}`;return`<g class="week" data-label="${v(f)}">
        <rect x="${r.left+t*c}" y="${r.top}" width="${c}" height="${a}" fill="transparent"/>
        ${e.musicbee?`<rect x="${n}" y="${r.top+a-o}" width="${l}" height="${o}" rx="0" fill="${x}"/>`:``}
        ${e.navidrome?`<rect x="${n}" y="${d}" width="${l}" height="${u}" rx="0" fill="${S}"/>`:``}
        <title>${v(f)}</title>
      </g>`}).join(``),f=``;return`<div class="ribbon-wrap">
    <svg class="ribbon" viewBox="0 0 920 ${t}" role="img" aria-label="Plays over time, split by MusicBee and Navidrome">
      ${u}${d}${e.map((e,n)=>{let i=e.date.slice(0,4);return i!==f||n===0?(f=i,`<text x="${r.left+n*c}" y="${t-8}" class="axis axis-strong">${e.date.slice(0,4)}</text>`):``}).join(``)}
    </svg>
    <div class="ribbon-readout" data-readout>Hover a ${n} to inspect it.</div>
  </div>`}function te(e){let t=e.querySelector(`.ribbon`),n=e.querySelector(`[data-readout]`);if(!t||!n)return;let r=Array.from(t.querySelectorAll(`.week`)),i=e=>{let t=e.closest(`.week`);t&&(n.textContent=t.dataset.label??``,r.forEach(e=>e.classList.toggle(`is-active`,e===t)))};t.addEventListener(`pointermove`,e=>i(e.target)),t.addEventListener(`pointerdown`,e=>i(e.target)),t.addEventListener(`pointerleave`,()=>{r.forEach(e=>e.classList.remove(`is-active`)),n.textContent=`Hover a period to inspect it.`})}function C(e,t){let n=Array.from({length:24},(e,t)=>t),r=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],i=r.map((n,r)=>e[r].map((e,r)=>{let i=t?e/t:0,a=`${n} ${String(r).padStart(2,`0`)}:00 · ${e} ${e===1?`play`:`plays`}`;return`<div class="heat-cell" style="--i:${i.toFixed(3)}" title="${v(a)}" aria-label="${v(a)}"></div>`}).join(``)).join(``);return`<div class="heat-scroll">
    <div class="heatmap" role="img" aria-label="Listening heatmap by weekday and hour">
      <div class="heat-y">${r.map(e=>`<span>${e}</span>`).join(``)}</div>
      <div class="heat-grid">${i}</div>
      <div class="heat-x">${n.map(e=>`<span>${e%3==0?e===0?`12a`:e===12?`12p`:e>12?`${e-12}p`:`${e}a`:``}</span>`).join(``)}</div>
    </div>
  </div>`}function w(e,t=170){if(!e.length)return`<div class="empty">No monthly data yet.</div>`;let n={top:12,right:8,bottom:26,left:30},r=920-n.left-n.right,i=t-n.top-n.bottom,a=Math.max(1,...e.map(e=>e.musicbee+e.navidrome)),o=r/e.length,s=Math.max(3,Math.min(34,o*.64)),c=e.map((e,t)=>{let r=e.musicbee+e.navidrome,c=n.left+t*o+(o-s)/2,l=e.musicbee/a*i,u=e.navidrome/a*i;return`<g>
        <rect x="${c}" y="${n.top+i-l}" width="${s}" height="${l}" fill="${x}" rx="0"/>
        <rect x="${c}" y="${n.top+i-l-u}" width="${s}" height="${u}" fill="${S}" rx="0"/>
        <title>${v(`${e.month}: ${r} plays`)}</title>
      </g>`}).join(``),l=e.map((r,i)=>i%(e.length>18?3:1)==0?`<text x="${n.left+i*o+o/2}" y="${t-8}" text-anchor="middle" class="axis">${v(g(r.month))}</text>`:``).join(``);return`<svg class="monthly" viewBox="0 0 920 ${t}" role="img" aria-label="Monthly plays by source">
    <line x1="${n.left}" x2="${920-n.right}" y1="${n.top+i}" y2="${n.top+i}" class="grid"/>
    ${c}${l}
  </svg>`}function ne(e,t){let n=e.summary,r=e.meta.range,i=r.key===`7d`||r.key===`30d`,a=i?e.series.daily:e.series.weekly,o=m(e.meta.coverage.start,e.meta.coverage.end,e.meta.timezone),s=e.top.tracks.slice(0,10),c=Math.max(1,...s.map(e=>e.plays+e.legacy)),l=s.map((e,t)=>T(e,t,c)).join(``),u=e.recent.slice(0,8).map(e=>`<li class="recent-row">
        <span class="recent-time">${v(e.day.slice(5))} ${v(e.time)}</span>
        <span class="recent-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}</span></span>
        <span class="recent-source">${y(e.source)}</span>
      </li>`).join(``),d=e.sources.map(e=>`<tr>
        <td><span class="source-chip">${y(e.id,e.label)}</span></td>
        <td class="num">${f(e.plays)}</td>
        <td class="num">${f(e.legacy)}</td>
        <td class="muted">${e.first?`${v(e.first.slice(0,10))} → ${v(e.last?.slice(0,10)??``)}`:`—`}</td>
        <td class="muted">${v(_(e.last_sync??null))}</td>
        <td class="${e.status===`ok`?`status-ok`:`status-error`}">${v(e.status??`never`)}</td>
      </tr>`).join(``);return{html:`
    <section class="metrics">
      <div class="metric metric-lead">
        <span class="metric-label">Recorded plays</span>
        <strong class="metric-value">${f(n.plays)}</strong>
        <span class="metric-note">${v(r.label)} · ${v(o)}</span>
      </div>
      <div class="metric">
        <span class="metric-label">Tracks</span>
        <strong class="metric-value">${f(n.tracks)}</strong>
        <span class="metric-note">canonical recordings</span>
      </div>
      <div class="metric">
        <span class="metric-label">Artists</span>
        <strong class="metric-value">${f(n.artists)}</strong>
        <span class="metric-note">across both sources</span>
      </div>
      <div class="metric">
        <span class="metric-label">Listening</span>
        <strong class="metric-value">${p(n.listening_seconds)}</strong>
        <span class="metric-note">known track lengths</span>
      </div>
      <div class="metric">
        <span class="metric-label">Active days</span>
        <strong class="metric-value">${f(n.active_days)}</strong>
        <span class="metric-note">avg ${n.average_per_active_day} plays</span>
      </div>
    </section>

    <section class="sheet activity-sheet">
      <div class="section-bar">
        <div>
          <span class="label">Activity</span>
          <h2>${i?`Daily`:`Weekly`} plays</h2>
        </div>
        <div class="section-tools">
          <div class="legend">
            <span class="legend-item">${y(`musicbee`,`MusicBee`)}</span>
            <span class="legend-item">${y(`navidrome`,`Navidrome`)}</span>
          </div>
          <span class="section-note">Peak ${i?`day`:`week`}: ${v(re(e))}</span>
        </div>
      </div>
      ${ee(a,180,i?`day`:`week`)}
      <div class="ribbon-foot">
        <span>${f(n.plays)} recorded · ${f(n.legacy)} earlier · ${f(n.active_days)} active days</span>
        <span>${f(n.current_streak)} day current streak / ${f(n.longest_streak)} longest</span>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Rotation</span><h2>Top tracks</h2></div>
          <span class="section-note">${f(n.tracks)} tracks in range</span>
        </div>
        <ol class="track-list">${l||`<li class="empty">No tracks in this period.</li>`}</ol>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Clock</span><h2>When you listen</h2></div>
          <span class="section-note">${f(n.ambiguous_plays)} ambiguous</span>
        </div>
        ${e.heatmap?C(e.heatmap.cells,e.heatmap.max):b(`Hour detail is available on the private dashboard.`)}
        ${ie(e)}
        <div class="heat-foot">
          <span>${v(E(e))}</span>
          <span>${f(n.listening_seconds/3600)} h</span>
        </div>
      </section>
    </div>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Calendar</span><h2>Monthly plays</h2></div>
          <div class="legend">
            <span class="legend-item">${y(`musicbee`,`MusicBee`)}</span>
            <span class="legend-item">${y(`navidrome`,`Navidrome`)}</span>
          </div>
        </div>
        ${w(e.series.monthly,190)}
        <div class="ribbon-foot">
          <span>${f(n.plays)} plays · ${p(n.listening_seconds)}</span>
          <span>${e.years.length} ${e.years.length===1?`year`:`years`} of history</span>
        </div>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Recent</span><h2>Latest plays</h2></div>
          <span class="section-note">${t?`snapshot`:`live`}</span>
        </div>
        <ul class="recent-list">${u||`<li class="empty">Nothing yet.</li>`}</ul>
      </section>
    </div>

    <section class="sheet" style="margin-top:12px">
      <div class="section-bar">
        <div><span class="label">Sources</span><h2>Input health</h2></div>
        <span class="section-note">${f(n.ambiguous_plays)} ambiguous plays excluded from the hour grid</span>
      </div>
      <div class="table-scroll">
        <table class="source-table source-table-wide">
          <thead><tr><th>Source</th><th class="num">Played</th><th class="num">Earlier</th><th>Coverage</th><th>Last sync</th><th>State</th></tr></thead>
          <tbody>${d}</tbody>
        </table>
      </div>
    </section>
    `,bind(e){te(e)}}}function T(e,t,n){let r=e.plays+e.legacy,i=Math.max(2,r/n*100),a=r?e.musicbee/r*100:0,o=r?e.navidrome/r*100:0,s=r?e.legacy/r*100:0;return`<li class="track-row">
    <span class="rank">${String(t+1).padStart(2,`0`)}</span>
    <span class="track-main">
      <strong>${v(e.title)}</strong>
      <span>${v(e.artist)}${e.album?` / ${v(e.album)}`:``}</span>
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
  </li>`}function re(e){let t=e.summary.busiest_day;return t?`${h(t.date)} · ${f(t.plays)}`:`none`}function E(e){let t=e.summary.busiest_day;return t?`Busiest ${h(t.date)} · ${f(t.plays)} plays`:`No active day`}function ie(e){let t=e.series.hourly;if(!t.length)return``;let n=t.map((e,t)=>({value:e,hour:t})).sort((e,t)=>t.value-e.value).slice(0,4).filter(e=>e.value>0);if(!n.length)return``;let r=n[0].value;return`<div class="hour-bars"><strong>Busiest hours</strong>${n.map(e=>`<div class="hour-row">
        <span>${String(e.hour).padStart(2,`0`)}:00</span>
        <i><b style="width:${e.value/r*100}%"></b></i>
        <span>${f(e.value)}</span>
      </div>`).join(``)}</div>`}function ae(e){let t=e.top.artists.slice(0,14),n=Math.max(1,...t.map(e=>e.plays+e.legacy)),r=e.top.albums.slice(0,14),i=Math.max(1,...r.map(e=>e.plays+e.legacy)),a=e.top.genres.slice(0,14),o=e.top.tracks,s=t.map((e,t)=>`<li class="artist-row">
        <span class="rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="artist-name">${v(e.name)}</span>
        ${D(e,n)}
        <span class="artist-plays">${f(e.plays+e.legacy)}</span>
      </li>`).join(``),c=r.map((e,t)=>`<tr>
        <td class="rank">${String(t+1).padStart(2,`0`)}</td>
        <td><span class="album-title">${v(e.name)}</span><span class="album-artist">${v(e.artist??``)}</span></td>
        <td style="width:30%">${D(e,i)}</td>
        <td class="num">${f(e.plays+e.legacy)}</td>
      </tr>`).join(``),l=a.map(e=>`<div class="genre-row"><span>${v(e.name)}</span><b>${f(e.plays+e.legacy)}</b></div>`).join(``),u=o.map(e=>oe(e)).join(``),d=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],m=Math.max(1,...e.series.weekday),g=e.series.weekday.map((e,t)=>`<div class="weekday-row">
        <span>${d[t]}</span>
        <div class="weekday-bar"><i style="width:${e/m*100}%"></i></div>
        <b>${f(e)}</b>
      </div>`).join(``),_=e.recent.slice(0,12).map(e=>`<li class="recent-row">
        <span class="recent-time">${v(h(e.day))} ${v(e.time)}</span>
        <span class="recent-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}${e.album?` / ${v(e.album)}`:``}</span></span>
        <span class="recent-source">${y(e.source)}</span>
      </li>`).join(``),x=e.years.map(e=>`<div class="year-row">
        <strong>${e.year}</strong>
        <span>${v(e.top_artist)} / ${v(e.top_track)}</span>
        <b>${f(e.plays)}</b>
      </div>`).join(``);return{html:`
    <div class="page-tools">
      <div>
        <span class="label">Explore</span>
        <div class="counts">${f(e.summary.plays)} plays · ${f(e.summary.tracks)} tracks · ${f(e.summary.artists)} artists · ${f(e.summary.albums)} albums · ${p(e.summary.listening_seconds)}</div>
      </div>
      <label class="search">
        <span>FILTER</span>
        <input id="track-search" type="search" placeholder="track, artist, album" autocomplete="off" />
      </label>
    </div>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Artists</span><h2>Most played</h2></div>
          <span class="section-note">plays + earlier counts</span>
        </div>
        <ol style="list-style:none;margin:0;padding:0">${s||`<li class="empty">No artists yet.</li>`}</ol>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Clock</span><h2>Listening by weekday</h2></div>
          <span class="section-note">${f(e.summary.ambiguous_plays)} ambiguous</span>
        </div>
        <div class="weekday-chart">${g}</div>
        <div class="divider"></div>
        ${e.heatmap?C(e.heatmap.cells,e.heatmap.max):b(`Hour detail is only in the private dashboard.`)}
      </section>
    </div>

    <section class="sheet" style="margin-top:12px">
      <div class="section-bar">
        <div><span class="label">Albums</span><h2>Most played</h2></div>
        <span class="section-note">${f(e.top.albums.length)} ranked</span>
      </div>
      <div class="table-scroll">
        <table class="data-table album-table">
          <thead><tr><th>#</th><th>Album</th><th></th><th class="num">Plays</th></tr></thead>
          <tbody>${c||`<tr><td colspan="4" class="empty">No albums yet.</td></tr>`}</tbody>
        </table>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Genres</span><h2>Tags</h2></div>
          <span class="section-note">raw tags</span>
        </div>
        <div class="genre-grid">${l||`<div class="empty">No genre tags yet.</div>`}</div>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Years</span><h2>History</h2></div>
          <span class="section-note">${e.years.length} years</span>
        </div>
        <div class="year-grid">${x||`<div class="empty">No years yet.</div>`}</div>
      </section>
    </div>

    <section class="sheet" style="margin-top:12px">
      <div class="section-bar">
        <div><span class="label">Tracks</span><h2>Ledger</h2></div>
        <span class="section-note" id="track-count">${f(o.length)} ranked</span>
      </div>
      <div class="table-scroll table-tall">
        <table class="data-table">
          <thead><tr><th>Track</th><th>Album</th><th>Sources</th><th class="num">Plays</th></tr></thead>
          <tbody id="track-body">${u||`<tr><td colspan="4" class="empty">No tracks yet.</td></tr>`}</tbody>
        </table>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Recent</span><h2>Latest plays</h2></div>
          <span class="section-note">${f(e.recent.length)} shown</span>
        </div>
        <ul class="recent-list">${_||`<li class="empty">Nothing yet.</li>`}</ul>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Coverage</span><h2>Sources</h2></div>
          <span class="section-note">recorded only</span>
        </div>
        <table class="source-table">
          <thead><tr><th>Source</th><th class="num">Plays</th><th class="num">Earlier</th><th>Status</th></tr></thead>
          <tbody>${e.sources.map(e=>`<tr>
                <td><span class="source-chip">${y(e.id,e.label)}</span></td>
                <td class="num">${f(e.plays)}</td>
                <td class="num">${f(e.legacy)}</td>
                <td class="${e.status===`ok`?`status-ok`:`status-error`}">${v(e.status??`never`)}</td>
              </tr>`).join(``)}</tbody>
        </table>
      </section>
    </div>
    `,bind(e){let t=e.querySelector(`#track-search`),n=e.querySelector(`#track-body`),r=e.querySelector(`#track-count`);if(!t||!n||!r)return;let i=Array.from(n.querySelectorAll(`tr[data-search]`));t.addEventListener(`input`,()=>{let e=t.value.trim().toLowerCase(),n=0;for(let t of i){let r=!e||(t.dataset.search??``).includes(e);t.hidden=!r,r&&(n+=1)}r.textContent=`${n} of ${i.length} ranked`})}}}function D(e,t){let n=e.plays+e.legacy,r=n?e.musicbee/n*100:0,i=n?e.navidrome/n*100:0;return`<span class="name-bar" aria-hidden="true">
    <span class="name-bar-fill" style="width:${Math.max(2,n/t*100)}%">
      <i class="fill-mb" style="width:${r}%"></i><i class="fill-nav" style="width:${i}%"></i>
    </span>
  </span>`}function oe(e){let t=e.plays+e.legacy;return`<tr data-search="${v(`${e.title} ${e.artist} ${e.album}`.toLowerCase())}">
    <td><strong>${v(e.title)}</strong><span class="album-artist">${v(e.artist)}</span></td>
    <td class="muted">${v(e.album)}</td>
    <td><span class="source-pair">${e.musicbee?y(`musicbee`):``}${e.navidrome?y(`navidrome`):``}${e.legacy?`<span class="dot dot-legacy" title="Earlier count"></span>`:``}</span></td>
    <td class="num">${e.legacy?`<strong>${f(t)}</strong><span class="album-artist">${f(e.plays)} logged</span>`:f(t)}</td>
  </tr>`}function se(e,t,n){let r=t.map(t=>`<button class="year-pill ${t===e.year?`is-active`:``}" data-year="${t}" type="button">${t}</button>`).join(``),i=e.top.tracks.slice(0,5).map((e,t)=>`<li class="wrapped-track">
        <span class="wrapped-rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="wrapped-track-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}</span></span>
        <b>${f(e.plays+e.legacy)}</b>
      </li>`).join(``),a=e.top.artists.slice(0,5).map((e,t)=>`<li><span>${String(t+1).padStart(2,`0`)}</span><span>${v(e.name)}</span><b>${f(e.plays+e.legacy)}</b></li>`).join(``),o=e.traits.map(e=>`<div class="trait"><strong>${v(e.label)}</strong><span>${v(e.evidence)}</span></div>`).join(``),s=e.previous?e.previous.plays<20?`${f(e.previous.plays)} plays in ${e.previous.year}; comparison is noisy.`:`${e.previous.plays>e.summary.plays?`Down`:`Up`} ${Math.abs(e.previous.change_pct??0).toFixed(0)}% from ${f(e.previous.plays)} plays in ${e.previous.year}.`:`No earlier year to compare.`,c=e.new_artists.slice(0,14).map(e=>`<span class="chip-static">${v(e)}</span>`).join(``),l=e.sources.map(e=>`<span>${y(e.id,e.label)} ${f(e.plays)}</span>`).join(``),u=Math.max(1,...e.monthly.map(e=>e.musicbee+e.navidrome)),d=e.monthly.map(e=>`<span>
        <i class="nav" style="height:${e.navidrome/u*100}%"></i>
        <i class="mb" style="height:${e.musicbee/u*100}%"></i>
      </span>`).join(``),m=e.monthly.map(e=>`<span>${v(e.month.slice(5))}</span>`).join(``),g=[...e.sources].sort((e,t)=>t.plays-e.plays)[0];return{html:`
    <div class="wrapped-top">
      <div>
        <span class="label">Year in review</span>
        <div class="counts" style="font-family:var(--mono);font-size:10px;color:var(--muted);margin-top:3px">${f(e.summary.plays)} plays · ${f(e.summary.tracks)} tracks · ${p(e.summary.listening_seconds)}</div>
      </div>
      <div class="year-pills" role="group" aria-label="Choose a year">${r}</div>
    </div>

    <div class="wrapped-layout">
      <article class="sleeve" id="wrapped-poster">
        <div class="sleeve-top"><span>YEAR IN SOUND</span><span>01—12 / ${e.year}</span></div>
        <div class="sleeve-year">${e.year}</div>
        <div class="sleeve-meta">
          <span><b>${f(e.summary.plays)}</b> plays</span>
          <span><b>${p(e.summary.listening_seconds)}</b></span>
          <span><b>${f(e.summary.artists)}</b> artists</span>
        </div>
        <div class="sleeve-months" aria-hidden="true">${d}</div>
        <div class="sleeve-months-labels" aria-hidden="true">${m}</div>
        <div class="sleeve-facts">
          <div>
            <span class="label">Top album</span>
            <strong>${v(e.top.albums[0]?.name??`—`)}</strong>
            <span>${e.top.albums[0]?`${f(e.top.albums[0].plays+e.top.albums[0].legacy)} plays`:``}</span>
          </div>
          <div>
            <span class="label">Top genre</span>
            <strong>${v(e.top.genres[0]?.name??`—`)}</strong>
            <span>${e.top.genres[0]?`${f(e.top.genres[0].plays+e.top.genres[0].legacy)} plays`:``}</span>
          </div>
        </div>
        <div class="sleeve-artist">
          <span class="label">Most played artist</span>
          <strong>${v(e.top.artists[0]?.name??`—`)}</strong>
        </div>
        <div class="sleeve-foot">
          <div class="sleeve-sources">${l}</div>
          <span>LOCAL LEDGER</span>
        </div>
      </article>

      <div class="wrapped-side">
        <section class="sheet">
          <div class="section-bar">
            <div><span class="label">Top five</span><h2>Tracks</h2></div>
            <span class="section-note">plays + earlier</span>
          </div>
          <ol class="wrapped-tracks">${i||b(`No plays this year.`)}</ol>
        </section>
        <div class="traits">${o||`<div class="trait"><strong>Quiet year</strong><span>Not enough plays to read a pattern.</span></div>`}</div>
      </div>
    </div>

    <section class="metrics" style="margin-top:12px">
      <div class="metric metric-lead">
        <span class="metric-label">Plays</span>
        <strong class="metric-value">${f(e.summary.plays)}</strong>
        <span class="metric-note">${e.year} · ${f(e.summary.legacy)} earlier</span>
      </div>
      <div class="metric"><span class="metric-label">Hours</span><strong class="metric-value">${p(e.summary.listening_seconds)}</strong><span class="metric-note">known lengths</span></div>
      <div class="metric"><span class="metric-label">Active days</span><strong class="metric-value">${f(e.summary.active_days)}</strong><span class="metric-note">${f(e.summary.tracks)} tracks</span></div>
      <div class="metric"><span class="metric-label">Longest streak</span><strong class="metric-value">${f(e.longest_streak)} d</strong><span class="metric-note">consecutive</span></div>
      <div class="metric"><span class="metric-label">Top source</span><strong class="metric-value" style="font-size:22px">${v(g?.label??`—`)}</strong><span class="metric-note">${g?`${g.share}% of plays`:``}</span></div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Calendar</span><h2>Month by month</h2></div>
          <div class="legend"><span class="legend-item">${y(`musicbee`,`MusicBee`)}</span><span class="legend-item">${y(`navidrome`,`Navidrome`)}</span></div>
        </div>
        ${w(e.monthly,200)}
        <div class="ribbon-foot"><span>${v(s)}</span><span>${f(e.summary.plays)} plays</span></div>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Artists</span><h2>Supporting cast</h2></div>
          <span class="section-note">top five</span>
        </div>
        <ol class="mini-ranked">${a||b(`No artists yet.`)}</ol>
      </section>
    </div>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">New</span><h2>First-time artists</h2></div>
          <span class="section-note">${f(e.new_artist_count)} total</span>
        </div>
        <div class="chips">${c||b(`No new artists recorded.`)}</div>
        ${e.new_artist_count>14?`<p class="mini-note">+${f(e.new_artist_count-14)} more first listens</p>`:``}
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Peak</span><h2>Busiest day</h2></div>
          <span class="section-note">${e.busiest_day?v(h(e.busiest_day.date)):`—`}</span>
        </div>
        <div class="peak">
          <strong>${e.busiest_day?f(e.busiest_day.plays):`0`}</strong>
          <span>plays</span>
        </div>
        <button class="button button-secondary" id="share-card" type="button">Download PNG</button>
        <p class="mini-note">A 1080 × 1350 PNG share card. Nothing is uploaded.</p>
      </section>
    </div>
    `,bind(t){t.querySelectorAll(`.year-pill`).forEach(e=>{e.addEventListener(`click`,()=>n(Number(e.dataset.year)))}),t.querySelector(`#share-card`)?.addEventListener(`click`,()=>{ce(e).catch(e=>alert(String(e)))})}}}async function ce(e){await document.fonts.ready;let t=document.createElement(`canvas`);t.width=1080,t.height=1350;let n=t.getContext(`2d`);if(!n)throw Error(`Canvas is unavailable.`);n.fillStyle=`#f2f2ee`,n.fillRect(0,0,1080,1350),n.fillStyle=`#1c4ed8`,n.fillRect(0,0,18,1350),n.fillStyle=`#d94f1e`,n.fillRect(960,0,120,18),n.fillStyle=`#141412`,n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`YEAR IN SOUND`,64,88),n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`01—12 / ${e.year}`,820,88),n.font=`600 230px 'Archivo Variable', Archivo, sans-serif`,n.fillText(String(e.year),52,300),n.font=`500 28px 'IBM Plex Mono', monospace`,n.fillStyle=`#65655d`,n.fillText(`${f(e.summary.plays)} plays / ${p(e.summary.listening_seconds)} / ${f(e.summary.artists)} artists`,64,356),n.fillStyle=`#141412`,n.font=`500 20px 'IBM Plex Mono', monospace`,n.fillText(`MOST PLAYED`,64,430),n.font=`600 40px 'Archivo Variable', Archivo, sans-serif`,n.fillText(O(e.top.artists[0]?.name??`—`,30),64,480),n.strokeStyle=`#b8b7ac`,n.beginPath(),n.moveTo(64,520),n.lineTo(1016,520),n.stroke(),n.fillStyle=`#65655d`,n.font=`500 20px 'IBM Plex Mono', monospace`,n.fillText(`TOP TRACKS`,64,570),e.top.tracks.slice(0,5).forEach((e,t)=>{let r=625+t*92;n.fillStyle=`#8a8a80`,n.font=`400 22px 'IBM Plex Mono', monospace`,n.fillText(String(t+1).padStart(2,`0`),64,r),n.fillStyle=`#141412`,n.font=`600 32px 'Archivo Variable', Archivo, sans-serif`,n.fillText(O(e.title,38),116,r),n.fillStyle=`#65655d`,n.font=`400 22px 'IBM Plex Mono', monospace`,n.fillText(O(`${e.artist} / ${f(e.plays+e.legacy)}`,52),116,r+28)}),n.fillStyle=`#1c4ed8`,n.fillRect(64,1140,14,14),n.fillStyle=`#141412`,n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`${f(e.sources.find(e=>e.id===`musicbee`)?.plays??0)} MusicBee`,92,1154),n.fillStyle=`#d94f1e`,n.fillRect(360,1140,14,14),n.fillStyle=`#141412`,n.fillText(`${f(e.sources.find(e=>e.id===`navidrome`)?.plays??0)} Navidrome`,388,1154),n.fillStyle=`#8a8a80`,n.font=`400 20px 'IBM Plex Mono', monospace`,n.fillText(`Busiest day: ${e.busiest_day?h(e.busiest_day.date):`—`} / ${e.longest_streak} day streak`,64,1230),n.fillText(`LOCAL LEDGER / NO STREAMING ACCOUNT`,64,1290);let r=await new Promise(e=>t.toBlob(e,`image/png`));if(!r)throw Error(`Could not render the share card.`);let i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`year-in-sound-${e.year}.png`,a.click(),setTimeout(()=>URL.revokeObjectURL(i),3e3)}function O(e,t){return e.length>t?`${e.slice(0,t-1)}…`:e}var k=/\b(remaster(ed)?|deluxe|expanded|special edition|anniversary edition|mono|stereo|single version|album version|radio edit|bonus track|explicit|clean)\b/g,A=/\b(19|20)\d{2}\b|\b(remaster(ed)?|deluxe|expanded|edition|mono|stereo|version|mix|bonus|explicit|clean)\b/g;function j(e){return(e||``).normalize(`NFKD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,` `).trim()}function M(e){return j(j(e).replace(k,` `))}function N(e){return M(e).replace(A,` `).replace(/\s+/g,` `).trim()}function P(e){let t=j(e),n=new Set;t&&n.add(t);for(let t of(e||``).split(/[;,]| feat\.?| featuring /i)){let e=j(t);e&&n.add(e)}return[...n]}function le(e){let t={byName:new Map,byLoose:new Map,byTitle:new Map,byLooseTitle:new Map,tracks:e.tracks},n=(e,t,n)=>{let r=e.get(t);r?r.push(n):e.set(t,[n])};return e.tracks.forEach((e,r)=>{let[i,a]=e;for(let e of P(a))n(t.byName,`${e}\u0000${M(i)}`,r),n(t.byLoose,`${e}\u0000${N(i)}`,r);n(t.byTitle,M(i),r),n(t.byLooseTitle,N(i),r)}),t}function F(e){return(e[3]||0)+(e[4]||0)}function I(e,t){return!e||!e.length?null:e.reduce((e,n)=>F(t.tracks[n])>F(t.tracks[e])?n:e)}function L(e){let t=(e||``).trim();if(!t)throw Error(`Paste a playlist or upload a file with at least one track.`);let n=t.split(/\r?\n/),r=n[0]||``,i=r.includes(`	`)?`	`:r.includes(`,`)?`,`:``;if(i){let e=r.split(i).map(e=>e.trim().toLowerCase()),t=e.findIndex(e=>[`artist`,`artist name`,`artist(s)`].includes(e)),a=e.findIndex(e=>[`title`,`track`,`track name`,`song`,`name`].includes(e));if(t>=0&&a>=0)return R(n.slice(1).map(e=>e.split(i)).filter(e=>e.length>Math.max(t,a)).map(e=>({artist:e[t].trim(),title:e[a].trim()})).filter(e=>e.title))}let a=[];for(let e of n){let t=e.trim();if(!t||t.startsWith(`#`))continue;let n;n=t.includes(`	`)?t.split(`	`).map(e=>e.trim()).filter(Boolean):t.includes(` | `)?t.split(` | `).map(e=>e.trim()).filter(Boolean):t.split(/\s+[-\u2013\u2014]\s+/).map(e=>e.trim()),n.length>=2?a.push({artist:n[0],title:n[1]}):a.push({artist:``,title:n[0]||``})}return R(a)}function R(e){let t=new Set,n=[];for(let r of e){let e=`${j(r.artist)}\u0000${M(r.title)}`;t.has(e)||(t.add(e),n.push(r))}if(!n.length)throw Error(`No tracks were found in that list.`);if(n.length>2e3)throw Error(`That playlist is too large. Try 2000 tracks or fewer.`);return n}function z(e,t){let n=le(e),r=new Map,i=[];for(let a of t){let t=null;for(let e of P(a.artist))if(t=I(n.byName.get(`${e}\u0000${M(a.title)}`),n),t===null&&(t=I(n.byLoose.get(`${e}\u0000${N(a.title)}`),n)),t!==null)break;if(t===null&&!a.artist&&(t=I(n.byTitle.get(M(a.title)),n),t===null)){let e=n.byLooseTitle.get(N(a.title));e&&e.length===1&&(t=e[0])}if(t===null){i.push({artist:a.artist,title:a.title});continue}let o=e.tracks[t];r.set(t,{title:o[0],artist:o[1],album:o[2],plays:F(o)})}let a=[...r.values()],o=a.filter(e=>e.plays>0),s=a.length?Math.round(o.length/a.length*1e3)/10:0,c=[...new Set(o.map(e=>e.artist))].sort();return{kind:`playlist`,score:s,label:`${o.length} of ${a.length} tracks heard`,matched:a.length,heard:o.length,total:t.length,unmatched_count:i.length,unmatched:i.slice(0,25),unheard:a.filter(e=>e.plays===0).slice(0,25),heard_tracks:o.slice(0,25),shared_artists:c.slice(0,20),range:`all`,explanation:`Share of distinct, identifiable tracks you have played at least once (all-time public snapshot).`}}function B(e,t){let n=e.artists.slice(0,50).map(([e,t])=>({name:e,plays:t+0})),r=t.slice(0,50),i=n.reduce((e,t)=>e+t.plays,0)||1,a=r.reduce((e,t)=>e+t.plays,0)||1,o=new Map(n.map(e=>[j(e.name),{...e,share:e.plays/i}])),s=new Map(r.map(e=>[j(e.name),{...e,share:e.plays/a}])),c=new Map;for(let[e,t]of s)for(let n of P(t.name))c.set(n,e);let l=0,u=[],d=new Set;for(let[e,t]of o){let n=s.has(e)?e:``;if(!n)for(let e of P(t.name)){let t=c.get(e);if(t){n=t;break}}if(!n||d.has(n))continue;d.add(n);let r=s.get(n);if(!r)continue;let i=Math.min(t.share,r.share);l+=i,u.push({name:r.name,your_share:Math.round(t.share*1e3)/10,their_share:Math.round(r.share*1e3)/10,you:t.plays,them:r.plays})}return u.sort((e,t)=>Math.min(t.your_share,t.their_share)-Math.min(e.your_share,e.their_share)),{kind:`profile`,score:Math.round(l*1e3)/10,label:`${u.length} shared artists`,shared_artists:u.slice(0,20),overlap_count:u.length,my_top:n.slice(0,10),their_top:r.slice(0,10),range:`all`,explanation:`Overlap of artist shares: your public all-time top 50 against theirs. Identical lists score 100.`}}async function V(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok)throw t.status===404?Error(`That playlist or profile is private or does not exist.`):t.status===429?Error(`The provider rate-limited this request. Try again in a minute.`):Error(`The provider returned HTTP ${t.status}.`);return t.json()}function H(e){let t=(e||``).trim(),n;try{n=new URL(t)}catch{throw Error(`Links must start with http:// or https://`)}if(n.protocol!==`http:`&&n.protocol!==`https:`)throw Error(`Links must start with http:// or https://`);let r=n.hostname.toLowerCase();if(![`listenbrainz.org`,`www.listenbrainz.org`,`last.fm`,`www.last.fm`,`open.spotify.com`,`spotify.com`].includes(r))throw Error(`Supported links: public ListenBrainz playlists and profiles, Last.fm profiles, and Spotify track lists only.`);if(r.includes(`spotify`))throw Error(`Spotify restricts public playlist contents to the playlist owner. Export the playlist as CSV or paste an Artist – Track list instead.`);let i=t.match(/listenbrainz\.org\/playlist\/([0-9a-fA-F-]{36})/);if(i)return{kind:`playlist`,provider:`listenbrainz`,id:i[1]};let a=t.match(/listenbrainz\.org\/user\/([^/?#]+)/);if(a)return{kind:`profile`,provider:`listenbrainz`,id:decodeURIComponent(a[1])};let o=t.match(/last\.fm\/user\/([^/?#]+)/);if(o)return{kind:`profile`,provider:`lastfm`,id:decodeURIComponent(o[1])};throw Error(`That link doesn't contain a supported playlist or profile.`)}async function U(e){let t=await u();if(e.mode===`text`)return z(t,L(e.value));let n=H(e.value);if(n.provider===`lastfm`)throw Error(`Last.fm profiles need a free API key, which the public snapshot does not hold. Use a public ListenBrainz profile.`);if(n.kind===`profile`){let e=((await V(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(n.id)}/artists?range=all_time&count=50&offset=0`)).payload?.artists??[]).map(e=>({name:e.artist_name||``,plays:Number(e.listen_count)||0})).filter(e=>e.name);if(!e.length)throw Error(`That profile has no public listening statistics yet.`);return B(t,e)}let r=((await V(`https://api.listenbrainz.org/1/playlist/${n.id}`)).playlist?.track??[]).map(e=>({artist:e.creator||``,title:e.title||``})).filter(e=>e.title);if(!r.length)throw Error(`That ListenBrainz playlist has no readable tracks.`);return z(t,r)}function ue(e,t,n){let r=e.static?`<option value="all" selected>All time (public)</option>`:e.ranges.map(e=>`<option value="${v(e.key)}" ${e.key===t?`selected`:``}>${v(e.label)}</option>`).join(``);return{html:`
    <div class="page-tools">
      <div>
        <span class="label">Compare</span>
        <div class="counts">Playlist coverage and public profile overlap. ${e.static?`All-time public snapshot.`:`Selected range.`}</div>
      </div>
    </div>

    <section class="compare-grid">
      <div class="sheet" style="display:flex;flex-direction:column;gap:12px">
        <div class="section-bar">
          <div><span class="label">Input</span><h2>Playlist or profile</h2></div>
        </div>
        <div class="segmented" role="tablist" aria-label="Compare source">
          <button type="button" class="segment is-active" data-mode="text" role="tab" aria-selected="true">Track list</button>
          <button type="button" class="segment" data-mode="url" role="tab" aria-selected="false">Public link</button>
        </div>
        <div id="compare-fields">
          <label class="field" id="field-text">
            <span>Paste tracks</span>
            <textarea id="compare-value" rows="8" placeholder="Artist - Track&#10;Frank Sinatra - Fly Me to the Moon&#10;Mac DeMarco - Chamber of Reflection"></textarea>
            <small>One track per line. CSV with artist and title columns also works.</small>
          </label>
          <label class="field" id="field-url" hidden>
            <span>Playlist or profile URL</span>
            <input id="compare-url" type="url" placeholder="https://listenbrainz.org/playlist/… or https://listenbrainz.org/user/…" />
            <small>ListenBrainz playlists and profiles. Last.fm needs an API key and the private dashboard. Spotify needs an export.</small>
          </label>
        </div>
        <div class="form-row">
          <label class="field field-inline">
            <span>Compare against</span>
            <select id="compare-range" ${e.static?`disabled`:``}>${r}</select>
          </label>
          <button class="button" id="compare-run" type="button">Find match</button>
        </div>
        <p class="compare-error" id="compare-error" role="alert"></p>
      </div>

      <aside class="sheet compare-aside">
        <div class="section-bar">
          <div><span class="label">Method</span><h2>How the number works</h2></div>
        </div>
        <p><strong>Playlist</strong> — distinct identifiable tracks you have played at least once, divided by distinct matched tracks. Unreadable lines are excluded from the denominator.</p>
        <p><strong>Profile</strong> — ${e.static?`your all-time top 50`:`your top 50 in the selected range`} against their public all-time top 50. Add the smaller share for each shared artist.</p>
        <p class="mini-note">No account, no tracking, no upload of your history.${e.static?` Public page: all-time plays only.`:``}</p>
      </aside>
    </section>

    <section id="compare-result" class="compare-result" aria-live="polite"></section>
    `,bind(t){let r=`text`,i=t.querySelector(`#compare-value`),a=t.querySelector(`#compare-url`),o=t.querySelector(`#compare-range`),c=t.querySelector(`#compare-error`),l=t.querySelector(`#compare-result`),u=t.querySelector(`#compare-run`),d=t.querySelector(`#field-text`),f=t.querySelector(`#field-url`);t.querySelectorAll(`.segment`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.mode??`text`,t.querySelectorAll(`.segment`).forEach(t=>{t.classList.toggle(`is-active`,t===e),t.setAttribute(`aria-selected`,String(t===e))}),d&&f&&(d.hidden=r!==`text`,f.hidden=r!==`url`)})}),u?.addEventListener(`click`,async()=>{if(!c||!l||!u)return;c.textContent=``;let t=r===`text`?i?.value??``:a?.value??``;if(!t.trim())c.textContent=r===`text`?`Paste at least one track.`:`Paste a supported public link.`;else{u.disabled=!0,u.textContent=`Reading…`,l.innerHTML=`<div class="sheet loading">Comparing…</div>`;try{let i=e.static?await U({mode:r,value:t}):await s({mode:r,value:t,range:o?.value??`all`,source:n});l.innerHTML=de(i)}catch(e){l.innerHTML=``,c.textContent=e instanceof Error?e.message:String(e)}finally{u.disabled=!1,u.textContent=`Find match`}}})}}}function de(e){let t=e.kind===`profile`,n=Math.max(0,Math.min(100,e.score));return`<div class="result-card">
    <div class="result-top">
      <div class="score-block">
        <strong class="score-value">${Math.round(n)}<span style="font-size:22px">%</span></strong>
        <span class="score-label">${t?`Artist overlap`:`Playlist coverage`}</span>
        <div class="score-bar"><i style="width:${n}%"></i></div>
      </div>
      <div class="result-copy">
        <p class="label">${t?`Profile match`:`Playlist overlap`}</p>
        <h2>${v(e.label)}</h2>
        <p>${v(e.explanation??``)}</p>
        ${e.provider?`<p class="mini-note">${v(e.provider===`listenbrainz`?`ListenBrainz`:e.provider)}${e.profile?` / ${v(e.profile)}`:``}</p>`:``}
      </div>
    </div>
    ${t?pe(e):fe(e)}
  </div>`}function fe(e){let t=(e.heard_tracks??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>${f(e.plays)}</b></li>`).join(``),n=(e.unheard??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>0</b></li>`).join(``),r=(e.unmatched??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist||`artist unknown`)}</small></span><b>?</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>Heard <span>${f(e.heard??0)}</span></h3>
      <ul class="result-list">${t||`<li class="empty">No matched tracks.</li>`}</ul>
    </div>
    <div class="result-block">
      <h3>Not played <span>${f((e.matched??0)-(e.heard??0))}</span></h3>
      <ul class="result-list">${n||`<li class="empty">Every matched track has been played.</li>`}</ul>
      ${r?`<h3 style="margin-top:14px">Unidentified <span>${f(e.unmatched_count??0)}</span></h3><ul class="result-list muted">${r}</ul>`:``}
    </div>
  </div>`}function pe(e){let t=(e.shared_artists??[]).map(e=>typeof e==`string`?`<li><span>${v(e)}</span></li>`:`<li class="share-row">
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
  </div>`}function me(e,t,n){if(e.static)return{html:`
      <div class="page-tools">
        <div>
          <span class="label">Status</span>
          <div class="counts">Public snapshot · generated ${v(_(e.generated_at))} · ${v(e.timezone)}</div>
        </div>
      </div>
      <section class="sheet">
        <div class="section-bar"><div><span class="label">Public build</span><h2>What is here</h2></div><span class="section-note">${v(e.ranges.length)} ranges</span></div>
        <p class="mini-note" style="font-size:10.5px;line-height:1.55;color:var(--muted)">Only the allowlisted aggregate is published: play counts, track and album names, a 20-play recent list, and the library index used for playlist matching. The SQLite database, file paths, account names, and tokens stay on the laptop.</p>
        <div class="divider"></div>
        <div class="chips">${e.ranges.map(e=>`<span class="chip-static">${v(e.label)}</span>`).join(``)}</div>
        <p class="mini-note">Private dashboard: <code>127.0.0.1:8765</code> · compare against custom ranges and Last.fm there.</p>
      </section>`,bind(){}};let r=n?.sources??[],i=n?.publish,a=n?.web,o=r.map(e=>`<tr>
        <td><strong>${v(e.id===`musicbee`?`MusicBee`:`Navidrome`)}</strong></td>
        <td class="num">${f(Number(e.plays??0))}</td>
        <td class="num">${f(Number(e.legacy??0))}</td>
        <td class="num">${f(Number(e.tracks??0))}</td>
        <td class="muted">${v(String(e.first??`—`).slice(0,10))} → ${v(String(e.last??`—`).slice(0,10))}</td>
        <td class="muted">${v(_(String(e.last_sync??``)))}</td>
        <td class="${e.status===`ok`?`status-ok`:`status-error`}">${v(String(e.status??`never`))}</td>
      </tr>`).join(``),s=r.filter(e=>e.message).map(e=>`<p class="notice">${v(e.id)}: ${v(e.message)}</p>`).join(``);return{html:`
    <div class="page-tools">
      <div>
        <span class="label">Status</span>
        <div class="counts">Sources, local database, publish target. No credentials shown.</div>
      </div>
    </div>

    <section class="metrics">
      <div class="metric metric-lead">
        <span class="metric-label">Database</span>
        <strong class="metric-value" style="font-size:22px">local SQLite</strong>
        <span class="metric-note" title="${v(String(n?.database??``))}">${v(String(n?.database??`—`))}</span>
      </div>
      <div class="metric"><span class="metric-label">Build</span><strong class="metric-value" style="font-size:22px">${v(String(a?.built?`built`:`missing`))}</strong><span class="metric-note" title="${v(String(a?.dist??``))}">${v(String(a?.dist??``))}</span></div>
      <div class="metric"><span class="metric-label">Publish</span><strong class="metric-value" style="font-size:22px">${v(String(i?.remote?`remote`:`local`))}</strong><span class="metric-note">${v(String(i?.branch??`main`))}</span></div>
      <div class="metric"><span class="metric-label">Timezone</span><strong class="metric-value" style="font-size:22px">${v(e.timezone)}</strong><span class="metric-note">generated ${v(_(e.generated_at))}</span></div>
    </section>

    <section class="sheet" style="margin-top:12px">
      <div class="section-bar">
        <div><span class="label">Sources</span><h2>Coverage</h2></div>
        <span class="section-note">recorded vs earlier</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Source</th><th class="num">Plays</th><th class="num">Earlier</th><th class="num">Tracks</th><th>Coverage</th><th>Last sync</th><th>State</th></tr></thead>
          <tbody>${o||`<tr><td colspan="7" class="empty">Run a sync to see source health.</td></tr>`}</tbody>
        </table>
      </div>
      ${s}
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar"><div><span class="label">Publish</span><h2>Target</h2></div><span class="section-note">static snapshot</span></div>
        <dl class="status-list">
          <dt>Directory</dt><dd><code>${v(String(i?.directory??``))}</code></dd>
          <dt>Remote</dt><dd>${i?.remote?`<code>${v(String(i.remote))}</code>`:`not configured`}</dd>
          <dt>Branch</dt><dd><code>${v(String(i?.branch??`main`))}</code></dd>
        </dl>
        <p class="mini-note">Daily task runs <code>musestat daily</code>. Pages rebuilds after the push.</p>
      </section>

      <section class="sheet">
        <div class="section-bar"><div><span class="label">Rules</span><h2>What counts</h2></div></div>
        <ul class="rules">
          <li><strong>Recorded</strong> plays have a timestamp from MusicBee or Navidrome.</li>
          <li><strong>Earlier</strong> counts are MusicBee lifetime plays without a recoverable date. All-time rankings only.</li>
          <li><strong>Ambiguous</strong> repeats share one timestamp; they count, but stay out of the hour grid.</li>
          <li><strong>Listening time</strong> uses known track lengths; earlier counts contribute none.</li>
        </ul>
      </section>
    </div>

    <section class="sheet" style="margin-top:12px">
      <div class="section-bar">
        <div><span class="label">Coverage note</span><h2>What is reliable</h2></div>
        <span class="section-note">${t?`${f(t.summary.ambiguous_plays)} ambiguous / ${f(t.summary.legacy)} earlier`:``}</span>
      </div>
      <p class="mini-note" style="font-size:10.5px;line-height:1.55;color:var(--muted)">${t?`${v(m(t.meta.coverage.start,t.meta.coverage.end,t.meta.timezone))}. `:``}Navidrome history starts when scrobble recording was enabled. Old play totals are not turned into invented dates. If a source stops, the last successful snapshot stays available and sync status says what failed.</p>
      <p class="mini-note">Commands: <code>musestat sync</code> · <code>musestat serve</code> · <code>musestat daily</code> · <code>musestat doctor</code></p>
    </section>
    `,bind(){}}}var W=[`overview`,`explore`,`wrapped`,`compare`,`status`],G={view:`overview`,range:`all`,source:`all`,year:null},K,q=0,J=new Map,Y=document.querySelector(`#app`);function X(){let e=location.hash.replace(/^#\/?/,``).split(`?`)[0];return W.includes(e)?e:`overview`}function he(e){return{overview:`Overview`,explore:`Explore`,wrapped:`Wrapped`,compare:`Compare`,status:`Status`}[e]}function ge(){return`
  <div class="app">
    <header class="topbar">
      <div class="topbar-inner">
        <nav class="tabs" aria-label="Views">${W.map(e=>`<a href="#/${e}" class="tab ${e===G.view?`is-active`:``}" data-nav="${e}">${he(e)}</a>`).join(``)}</nav>
        <div class="topbar-status">
          <span class="status-mark" aria-hidden="true"></span>
          <span data-mode>${K.static?`Snapshot`:`Live`}</span>
          <span class="status-sep">/</span>
          <span data-generated>${v(_(K.generated_at))}</span>
        </div>
      </div>
    </header>
    <div class="filters">
      <div class="filters-inner">
        <span class="filter-label">Range</span>
        <div id="range-pills" style="display:flex;gap:4px" role="group" aria-label="Date range"></div>
        <span class="filter-label" id="source-label">Source</span>
        <div id="source-switch" style="display:flex;gap:4px" role="group" aria-label="Source"></div>
      </div>
    </div>
    <main id="view" class="view" aria-live="polite"></main>
    <footer class="footer">
      <span><b>Local ledger</b> · MusicBee + Navidrome</span>
      <span data-foot-meta></span>
    </footer>
  </div>`}function Z(){let e=document.querySelector(`#range-pills`);e&&(e.innerHTML=K.ranges.map(e=>`<button class="chip ${e.key===G.range?`is-active`:``}" data-range="${v(e.key)}" type="button">${v(e.label)}</button>`).join(``),e.querySelectorAll(`[data-range]`).forEach(e=>{e.addEventListener(`click`,()=>{G.range=e.dataset.range??`all`,Z(),$()})}));let t=document.querySelector(`#source-switch`),n=document.querySelector(`#source-label`);t&&n&&(K.static?(t.hidden=!0,n.hidden=!0):(t.innerHTML=[[`all`,`All`,``],[`musicbee`,`MusicBee`,`mb`],[`navidrome`,`Navidrome`,`nav`]].map(([e,t,n])=>`<button class="chip source-chip ${G.source===e?`is-active`:``}" data-source="${e}" type="button">${n?`<span class="swatch swatch-${n}"></span>`:``}${t}</button>`).join(``),t.querySelectorAll(`[data-source]`).forEach(e=>{e.addEventListener(`click`,()=>{G.source=e.dataset.source??`all`,Z(),$()})}))),document.querySelectorAll(`[data-nav]`).forEach(e=>{let t=e.dataset.nav===G.view;e.classList.toggle(`is-active`,t),t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)});let r=document.querySelector(`[data-foot-meta]`);r&&(r.textContent=`${K.static?`Snapshot`:`Live`} · generated ${_(K.generated_at)} · ${K.timezone}`)}async function Q(e,t){let n=`${e}|${t}`,r=J.get(n);if(r)return r;let i=await a(e,t);return J.set(n,i),i}async function $(){let e=++q,t=document.querySelector(`#view`);if(t){t.innerHTML=`<div class="skeleton">Reading the ledger…</div>`,Z();try{if(G.view===`compare`){let{html:n,bind:r}=ue(K,G.range,G.source);if(e!==q)return;t.innerHTML=n,r(t);return}if(G.view===`wrapped`){let n=await o(G.year??K.years[0]??new Date().getFullYear());if(e!==q)return;let{html:r,bind:i}=se(n,K.years,e=>{G.year=e,$()});t.innerHTML=r,i(t);return}if(G.view===`status`){let[n,i]=await Promise.all([Q(G.range,G.source),r()?Promise.resolve(null):c().catch(()=>null)]);if(e!==q)return;let{html:a,bind:o}=me(K,n,i);t.innerHTML=a,o(t);return}let n=await Q(G.range,G.source);if(e!==q)return;if(G.view===`explore`){let{html:e,bind:r}=ae(n);t.innerHTML=e,r(t);return}let{html:i,bind:a}=ne(n,K.static);t.innerHTML=i,a(t)}catch(n){if(e!==q)return;t.innerHTML=`<div class="error-panel"><h2>Could not read the ledger.</h2><p>${v(n instanceof Error?n.message:String(n))}</p></div>`}}}async function _e(){try{K=await i()}catch(e){Y.innerHTML=`<div class="skeleton" style="padding:40px;text-align:center">Could not load metadata.<br>${v(e instanceof Error?e.message:String(e))}</div>`;return}location.hash||history.replaceState(null,``,`#/overview`),G.view=X(),K.years.length&&(G.year=K.years[0]),K.ranges.some(e=>e.key===`all`)||(G.range=K.ranges[0]?.key??`all`),Y.innerHTML=ge(),Z(),await $(),window.addEventListener(`hashchange`,()=>{let e=X();e!==G.view&&(G.view=e,$())})}_e();