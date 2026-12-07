(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=!1,t=null;async function n(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok){let e=`${t.status} ${t.statusText}`;try{e=(await t.json()).detail||e}catch{}throw Error(e)}return t.json()}function r(){return e}async function i(r=!1){if(t&&!r)return t;if(!window.__MUSESTAT_STATIC__)try{return t=await n(`/api/meta`),e=!1,t}catch{}let i=await n(`./data/index.json`);return t={version:String(i.version),generated_at:i.generated_at,timezone:i.timezone,ranges:i.ranges,years:i.years,sources:i.sources||[],compare:!1,static:!0,recent_limit:i.recent_limit},e=!0,t}async function a(t,r=`all`){return n(e?`./data/dashboard-${t.replace(`:`,`-`)}.json`:`/api/dashboard?range=${encodeURIComponent(t)}&source=${encodeURIComponent(r)}`)}async function o(t){return n(e?`./data/wrapped-${t}.json`:`/api/wrapped?year=${t}`)}async function s(t){if(e)throw Error(`Taste matching needs the private dashboard. Start MuseStat on your laptop to compare.`);let n=await fetch(`/api/compare`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(t)});if(!n.ok){let e=`Comparison failed.`;try{e=(await n.json()).detail||e}catch{}throw Error(e)}return n.json()}async function c(){if(e)throw Error(`Status is only available on the private dashboard.`);return n(`/api/status`)}var l=null;async function u(){if(!e)throw Error(`The local comparison API is available.`);return l||=await n(`./data/compare.json`),l}var d=new Intl.NumberFormat(`en-US`);function f(e){return d.format(Math.round(e||0))}function p(e){if(!e)return`0 h`;let t=e/3600;return t<1?`${Math.round(e/60)} min`:t<100?`${t.toFixed(1)} h`:`${f(t)} h`}function m(e,t,n){if(!e||!t)return`No plays yet`;let r=new Date(e),i=new Date(t),a=new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(r)===new Intl.DateTimeFormat(`en-GB`,{year:`numeric`,timeZone:n}).format(i);return`${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,...a?{}:{year:`numeric`},...n?{timeZone:n}:{}}).format(r)} — ${new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,...n?{timeZone:n}:{}}).format(i)}`}function h(e){return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`}).format(new Date(e+`T12:00:00`))}function g(e){return new Intl.DateTimeFormat(`en-GB`,{month:`short`}).format(new Date(`${e}-02T12:00:00`))}function _(e){if(!e)return`never`;let t=new Date(e);return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(t)}function v(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function y(e,t,n=`#96968f`){return`<span class="dot" data-source="${v(e)}" style="background:${v(n)}" aria-hidden="true"></span>${t?`<span class="dot-label">${v(t)}</span>`:``}`}function b(e){return`<div class="empty"><p>${v(e)}</p></div>`}var x=`#96968f`;function S(e,t,n=170,r=`week`){if(!e.length)return`<div class="empty">No timeline data yet.</div>`;let i={top:8,right:0,bottom:24,left:0},a=920-i.left-i.right,o=n-i.top-i.bottom,s=Math.max(1,...e.map(e=>e.total)),c=a/e.length,l=Math.max(2,Math.min(14,c*.72)),u=t.length?t:[{id:`unknown`,label:`Unknown`,color:x}],d=e.map((e,t)=>{let n=i.left+t*c+(c-l)/2,r=i.top+o,a=``;for(let t of u){let i=e.counts[t.id]||0;if(!i)continue;let c=i/s*o;r-=c,a+=`<rect x="${n}" y="${r}" width="${l}" height="${c}" fill="${v(t.color||x)}"/>`}let d=u.map(t=>`${t.label} ${e.counts[t.id]||0}`).join(` · `),f=`${h(e.date)} · ${e.total} ${e.total===1?`play`:`plays`} · ${d}`;return`<g class="week" data-label="${v(f)}">
        <rect x="${i.left+t*c}" y="${i.top}" width="${c}" height="${o}" fill="transparent"/>
        ${a}
        <title>${v(f)}</title>
      </g>`}).join(``),f=``,p=e.map((e,t)=>{let r=e.date.slice(0,4);return r!==f||t===0?(f=r,`<text x="${i.left+t*c}" y="${n-7}" class="axis">${e.date.slice(0,4)}</text>`):``}).join(``);return`<div class="ribbon-wrap">
    <svg class="ribbon" viewBox="0 0 920 ${n}" role="img" aria-label="Plays over time, split by source">
      <line x1="${i.left}" x2="${920-i.right}" y1="${i.top+o}" y2="${i.top+o}" class="grid"/>
      ${d}${p}
    </svg>
    <div class="ribbon-readout" data-readout>Hover a ${r} to inspect it.</div>
  </div>`}function ee(e){let t=e.querySelector(`.ribbon`),n=e.querySelector(`[data-readout]`);if(!t||!n)return;let r=Array.from(t.querySelectorAll(`.week`)),i=e=>{let t=e.closest(`.week`);t&&(n.textContent=t.dataset.label??``,r.forEach(e=>e.classList.toggle(`is-active`,e===t)))};t.addEventListener(`pointermove`,e=>i(e.target)),t.addEventListener(`pointerdown`,e=>i(e.target)),t.addEventListener(`pointerleave`,()=>{r.forEach(e=>e.classList.remove(`is-active`)),n.textContent=`Hover a period to inspect it.`})}function te(e,t){let n=Array.from({length:24},(e,t)=>t),r=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],i=r.map((n,r)=>e[r].map((e,r)=>{let i=t?e/t:0,a=`${n} ${String(r).padStart(2,`0`)}:00 · ${e} ${e===1?`play`:`plays`}`;return`<div class="heat-cell" style="--i:${i.toFixed(3)}" title="${v(a)}" aria-label="${v(a)}"></div>`}).join(``)).join(``);return`<div class="heat-scroll">
    <div class="heatmap" role="img" aria-label="Listening heatmap by weekday and hour">
      <div class="heat-y">${r.map(e=>`<span>${e}</span>`).join(``)}</div>
      <div class="heat-grid">${i}</div>
      <div class="heat-x">${n.map(e=>`<span>${e%3==0?e===0?`12a`:e===12?`12p`:e>12?`${e-12}p`:`${e}a`:``}</span>`).join(``)}</div>
    </div>
  </div>`}function C(e,t,n=180){if(!e.length)return`<div class="empty">No monthly data yet.</div>`;let r={top:8,right:0,bottom:24,left:0},i=920-r.left-r.right,a=n-r.top-r.bottom,o=Math.max(1,...e.map(e=>e.total)),s=i/e.length,c=Math.max(3,Math.min(34,s*.64)),l=t.length?t:[{id:`unknown`,label:`Unknown`,color:x}],u=e.map((e,t)=>{let n=r.left+t*s+(s-c)/2,i=r.top+a,u=``;for(let t of l){let r=e.counts[t.id]||0;if(!r)continue;let s=r/o*a;i-=s,u+=`<rect x="${n}" y="${i}" width="${c}" height="${s}" fill="${v(t.color||x)}"/>`}return`<g><title>${v(`${e.month}: ${e.total} plays`)}</title>${u}</g>`}).join(``),d=e.map((t,i)=>i%(e.length>18?3:1)==0?`<text x="${r.left+i*s+s/2}" y="${n-7}" text-anchor="middle" class="axis">${v(g(t.month))}</text>`:``).join(``);return`<svg class="monthly" viewBox="0 0 920 ${n}" role="img" aria-label="Monthly plays by source">
    <line x1="${r.left}" x2="${920-r.right}" y1="${r.top+a}" y2="${r.top+a}" class="grid"/>
    ${u}${d}
  </svg>`}function w(e){let t=e.summary,n=e.meta.range,r=n.key===`7d`||n.key===`30d`,i=r?e.series.daily:e.series.weekly,a=m(e.meta.coverage.start,e.meta.coverage.end,e.meta.timezone),o=e.top.tracks.slice(0,10),s=Math.max(1,...o.map(e=>e.plays+e.legacy)),c=e.sources.length?e.sources:e.meta.sources,l=o.map((e,t)=>ne(e,t,s,c)).join(``),u=e.recent.slice(0,8),d=``,g=u.map(t=>{let n=t.day===d?``:`<li class="recent-day">${v(h(t.day))}</li>`;return d=t.day,`${n}<li class="recent-row">
        <span class="recent-time">${v(t.time)}</span>
        <span class="recent-main"><strong>${v(t.title)}</strong><span>${v(t.artist)}</span></span>
        <span class="recent-source">${y(t.source,void 0,e.meta.sources.find(e=>e.id===t.source)?.color)}</span>
      </li>`}).join(``),b=e.sources.map(e=>`<span>${y(e.id,e.label,e.color)} <b>${f(e.plays)}</b></span>`).join(``);return{html:`
    <div class="page-meta">
      <span>${v(n.label)}</span>
      <span>${v(a)}</span>
      <span>Updated ${v(_(e.meta.generated_at))}</span>
    </div>

    <section class="summary">
      <div class="summary-main">
        <strong>${f(t.plays)}</strong>
        <span class="summary-after">recorded plays${t.legacy?` · ${f(t.legacy)} earlier counts`:``}</span>
      </div>
      <div class="summary-stats">
        <div><span>Tracks</span><b>${f(t.tracks)}</b></div>
        <div><span>Artists</span><b>${f(t.artists)}</b></div>
        <div><span>Listening</span><b>${p(t.listening_seconds)}</b></div>
        <div><span>Active days</span><b>${f(t.active_days)}</b></div>
      </div>
    </section>

    <section class="sheet" style="margin-top:22px">
      <div class="section-bar">
        <div><h2>Activity</h2></div>
        <div class="section-tools">
          <div class="legend">
            ${c.map(e=>`<span class="legend-item">${y(e.id,e.label,e.color)}</span>`).join(``)}
          </div>
          <span class="section-note">${r?`daily`:`weekly`} · peak ${v(re(e))}</span>
        </div>
      </div>
      ${S(i,c,170,r?`day`:`week`)}
      <div class="ribbon-foot">
        <span>${f(t.active_days)} active days · ${f(t.current_streak)} day streak / ${f(t.longest_streak)} longest</span>
        <span>${f(t.plays)} recorded</span>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><h2>Top tracks</h2></div>
          <span class="section-note">${f(t.tracks)} tracks</span>
        </div>
        <ol class="track-list">${l||`<li class="empty">No tracks in this period.</li>`}</ol>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><h2>Recent</h2></div>
        </div>
        <ul class="recent-list">${g||`<li class="empty">Nothing yet.</li>`}</ul>
      </section>
    </div>

    <div class="source-line">
      ${b}
      <span>${p(t.listening_seconds)}</span>
    </div>
    `,bind(e){ee(e)}}}function ne(e,t,n,r){let i=e.plays+e.legacy,a=Math.max(2,i/n*100),o=r.map(t=>({color:t.color,value:i?(e.by_source[t.id]||0)/i*100:0})),s=i?e.legacy/i*100:0;return`<li class="track-row">
    <span class="rank">${String(t+1).padStart(2,`0`)}</span>
    <span class="track-main">
      <strong>${v(e.title)}</strong>
      <span>${v(e.artist)}${e.album?` / ${v(e.album)}`:``}</span>
    </span>
    <span class="track-bar" aria-hidden="true" style="width:${a}%">
      ${o.map(e=>`<span style="background:${v(e.color)};width:${e.value}%"></span>`).join(``)}
      <span class="track-bar-legacy" style="width:${s}%"></span>
    </span>
    <span class="track-plays">
      <strong>${f(i)}</strong>
      <small>${e.legacy?`+${f(e.legacy)} earlier`:`plays`}</small>
    </span>
  </li>`}function re(e){let t=e.summary.busiest_day;return t?`${h(t.date)} · ${f(t.plays)}`:`none`}function ie(e){let t=e.top.artists.slice(0,14),n=Math.max(1,...t.map(e=>e.plays+e.legacy)),r=e.top.albums.slice(0,14),i=Math.max(1,...r.map(e=>e.plays+e.legacy)),a=e.top.genres.slice(0,14),o=e.top.tracks,s=e.sources.length?e.sources:e.meta.sources,c=t.map((e,t)=>`<li class="artist-row">
        <span class="rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="artist-name">${v(e.name)}</span>
        ${T(e,n,s)}
        <span class="artist-plays">${f(e.plays+e.legacy)}</span>
      </li>`).join(``),l=r.map((e,t)=>`<tr>
        <td class="rank">${String(t+1).padStart(2,`0`)}</td>
        <td><span class="album-title">${v(e.name)}</span><span class="album-artist">${v(e.artist??``)}</span></td>
        <td style="width:30%">${T(e,i,s)}</td>
        <td class="num">${f(e.plays+e.legacy)}</td>
      </tr>`).join(``),u=a.map(e=>`<div class="genre-row"><span>${v(e.name)}</span><b>${f(e.plays+e.legacy)}</b></div>`).join(``),d=o.map(e=>ae(e,s)).join(``),m=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],g=Math.max(1,...e.series.weekday),_=e.series.weekday.map((e,t)=>`<div class="weekday-row">
        <span>${m[t]}</span>
        <div class="weekday-bar"><i style="width:${e/g*100}%"></i></div>
        <b>${f(e)}</b>
      </div>`).join(``),x=e.recent.slice(0,12).map(e=>`<li class="recent-row">
        <span class="recent-time">${v(h(e.day))} ${v(e.time)}</span>
        <span class="recent-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}${e.album?` / ${v(e.album)}`:``}</span></span>
        <span class="recent-source">${y(e.source,void 0,s.find(t=>t.id===e.source)?.color)}</span>
      </li>`).join(``),S=e.years.map(e=>`<div class="year-row">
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
        <ol style="list-style:none;margin:0;padding:0">${c||`<li class="empty">No artists yet.</li>`}</ol>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Clock</span><h2>Listening by weekday</h2></div>
          <span class="section-note">${f(e.summary.ambiguous_plays)} ambiguous</span>
        </div>
        <div class="weekday-chart">${_}</div>
        <div class="divider"></div>
        ${e.heatmap?te(e.heatmap.cells,e.heatmap.max):b(`Hour detail is only in the private dashboard.`)}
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
          <tbody>${l||`<tr><td colspan="4" class="empty">No albums yet.</td></tr>`}</tbody>
        </table>
      </div>
    </section>

    <section class="sheet" style="margin-top:26px">
      <div class="section-bar">
        <div><h2>Monthly plays</h2></div>
        <div class="legend">
          ${s.map(e=>`<span class="legend-item">${y(e.id,e.label,e.color)}</span>`).join(``)}
        </div>
      </div>
      ${C(e.series.monthly,s,180)}
      <div class="ribbon-foot">
        <span>${f(e.summary.plays)} plays · ${p(e.summary.listening_seconds)}</span>
        <span>${e.years.length} ${e.years.length===1?`year`:`years`}</span>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><h2>Genres</h2></div>
          <span class="section-note">${f(e.top.genres.length)} tags</span>
        </div>
        <div class="genre-grid">${u||`<div class="empty">No genre tags yet.</div>`}</div>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><h2>Years</h2></div>
          <span class="section-note">${e.years.length} years</span>
        </div>
        <div class="year-grid">${S||`<div class="empty">No years yet.</div>`}</div>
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
          <tbody id="track-body">${d||`<tr><td colspan="4" class="empty">No tracks yet.</td></tr>`}</tbody>
        </table>
      </div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Recent</span><h2>Latest plays</h2></div>
          <span class="section-note">${f(e.recent.length)} shown</span>
        </div>
        <ul class="recent-list">${x||`<li class="empty">Nothing yet.</li>`}</ul>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Coverage</span><h2>Sources</h2></div>
          <span class="section-note">recorded only</span>
        </div>
        <table class="source-table">
          <thead><tr><th>Source</th><th class="num">Plays</th><th class="num">Earlier</th><th>Status</th></tr></thead>
          <tbody>${e.sources.map(e=>`<tr>
                <td><span class="source-chip">${y(e.id,e.label,e.color)}</span></td>
                <td class="num">${f(e.plays)}</td>
                <td class="num">${f(e.legacy)}</td>
                <td class="${e.status===`ok`?`status-ok`:`status-error`}">${v(e.status??`never`)}</td>
              </tr>`).join(``)}</tbody>
        </table>
      </section>
    </div>
    `,bind(e){let t=e.querySelector(`#track-search`),n=e.querySelector(`#track-body`),r=e.querySelector(`#track-count`);if(!t||!n||!r)return;let i=Array.from(n.querySelectorAll(`tr[data-search]`));t.addEventListener(`input`,()=>{let e=t.value.trim().toLowerCase(),n=0;for(let t of i){let r=!e||(t.dataset.search??``).includes(e);t.hidden=!r,r&&(n+=1)}r.textContent=`${n} of ${i.length} ranked`})}}}function T(e,t,n){let r=e.plays+e.legacy;return`<span class="name-bar" aria-hidden="true">
    <span class="name-bar-fill" style="width:${Math.max(2,r/t*100)}%">
      ${n.map(t=>`<i style="background:${v(t.color)};width:${r?(e.by_source[t.id]||0)/r*100:0}%"></i>`).join(``)}
    </span>
  </span>`}function ae(e,t){let n=e.plays+e.legacy,r=`${e.title} ${e.artist} ${e.album}`.toLowerCase(),i=t.filter(t=>(e.by_source[t.id]||0)>0).map(e=>y(e.id,void 0,e.color)).join(``);return`<tr data-search="${v(r)}">
    <td><strong>${v(e.title)}</strong><span class="album-artist">${v(e.artist)}</span></td>
    <td class="muted">${v(e.album)}</td>
    <td><span class="source-pair">${i}${e.legacy?`<span class="dot" style="background:var(--line-strong)" title="Earlier count"></span>`:``}</span></td>
    <td class="num">${e.legacy?`<strong>${f(n)}</strong><span class="album-artist">${f(e.plays)} logged</span>`:f(n)}</td>
  </tr>`}function oe(e,t,n){let r=e.sources.length?e.sources:e.meta.sources,i=t.map(t=>`<button class="year-pill ${t===e.year?`is-active`:``}" data-year="${t}" type="button">${t}</button>`).join(``),a=e.top.tracks.slice(0,5).map((e,t)=>`<li class="wrapped-track">
        <span class="wrapped-rank">${String(t+1).padStart(2,`0`)}</span>
        <span class="wrapped-track-main"><strong>${v(e.title)}</strong><span>${v(e.artist)}</span></span>
        <b>${f(e.plays+e.legacy)}</b>
      </li>`).join(``),o=e.top.artists.slice(0,5).map((e,t)=>`<li><span>${String(t+1).padStart(2,`0`)}</span><span>${v(e.name)}</span><b>${f(e.plays+e.legacy)}</b></li>`).join(``),s=e.traits.map(e=>`<div class="trait"><strong>${v(e.label)}</strong><span>${v(e.evidence)}</span></div>`).join(``),c=e.previous?e.previous.plays<20?`${f(e.previous.plays)} plays in ${e.previous.year}; comparison is noisy.`:`${e.previous.plays>e.summary.plays?`Down`:`Up`} ${Math.abs(e.previous.change_pct??0).toFixed(0)}% from ${f(e.previous.plays)} plays in ${e.previous.year}.`:`No earlier year to compare.`,l=e.new_artists.slice(0,14).map(e=>`<span>${v(e)}</span>`).join(``),u=e.sources.map(e=>`<span>${y(e.id,e.label,e.color)} ${f(e.plays)}</span>`).join(``),d=Math.max(1,...e.monthly.map(e=>e.total)),m=e.monthly.map(e=>`<span>
        ${r.map(t=>`<i style="background:${v(t.color)};height:${(e.counts[t.id]||0)/d*100}%"></i>`).join(``)}
      </span>`).join(``),g=e.monthly.map(e=>`<span>${v(e.month.slice(5))}</span>`).join(``),_=[...e.sources].sort((e,t)=>t.plays-e.plays)[0];return{html:`
    <div class="wrapped-top">
      <div>
        <span class="label">Year in review</span>
        <div class="counts" style="font-family:var(--mono);font-size:10px;color:var(--muted);margin-top:3px">${f(e.summary.plays)} plays · ${f(e.summary.tracks)} tracks · ${p(e.summary.listening_seconds)}</div>
      </div>
      <div class="year-pills" role="group" aria-label="Choose a year">${i}</div>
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
        <div class="sleeve-months" aria-hidden="true">${m}</div>
        <div class="sleeve-months-labels" aria-hidden="true">${g}</div>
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
          <div class="sleeve-sources">${u}</div>
          <span>${f(e.summary.plays)} PLAYS</span>
        </div>
      </article>

      <div class="wrapped-side">
        <section class="sheet">
          <div class="section-bar">
            <div><span class="label">Top five</span><h2>Tracks</h2></div>
            <span class="section-note">plays + earlier</span>
          </div>
          <ol class="wrapped-tracks">${a||b(`No plays this year.`)}</ol>
        </section>
        <div class="traits">${s||`<div class="trait"><strong>Quiet year</strong><span>Not enough plays to read a pattern.</span></div>`}</div>
      </div>
    </div>

    <section class="metrics metrics-five" style="margin-top:12px">
      <div class="metric metric-lead">
        <span class="metric-label">Plays</span>
        <strong class="metric-value">${f(e.summary.plays)}</strong>
        <span class="metric-note">${e.year} · ${f(e.summary.legacy)} earlier</span>
      </div>
      <div class="metric"><span class="metric-label">Hours</span><strong class="metric-value">${p(e.summary.listening_seconds)}</strong><span class="metric-note">known lengths</span></div>
      <div class="metric"><span class="metric-label">Active days</span><strong class="metric-value">${f(e.summary.active_days)}</strong><span class="metric-note">${f(e.summary.tracks)} tracks</span></div>
      <div class="metric"><span class="metric-label">Longest streak</span><strong class="metric-value">${f(e.longest_streak)} d</strong><span class="metric-note">consecutive</span></div>
      <div class="metric"><span class="metric-label">Top source</span><strong class="metric-value" style="font-size:22px">${v(_?.label??`—`)}</strong><span class="metric-note">${_?`${_.share}% of plays`:``}</span></div>
    </section>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Calendar</span><h2>Month by month</h2></div>
          <div class="legend">${r.map(e=>`<span class="legend-item">${y(e.id,e.label,e.color)}</span>`).join(``)}</div>
        </div>
        ${C(e.monthly,r,200)}
        <div class="ribbon-foot"><span>${v(c)}</span><span>${f(e.summary.plays)} plays</span></div>
      </section>

      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">Artists</span><h2>Top artists</h2></div>
          <span class="section-note">top five</span>
        </div>
        <ol class="mini-ranked">${o||b(`No artists yet.`)}</ol>
      </section>
    </div>

    <div class="grid grid-21">
      <section class="sheet">
        <div class="section-bar">
          <div><span class="label">New</span><h2>First-time artists</h2></div>
          <span class="section-note">${f(e.new_artist_count)} total</span>
        </div>
        <div class="name-list">${l||b(`No new artists recorded.`)}</div>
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
    `,bind(t){t.querySelectorAll(`.year-pill`).forEach(e=>{e.addEventListener(`click`,()=>n(Number(e.dataset.year)))}),t.querySelector(`#share-card`)?.addEventListener(`click`,()=>{se(e).catch(e=>alert(String(e)))})}}}async function se(e){await document.fonts.ready;let t=document.createElement(`canvas`);t.width=1080,t.height=1350;let n=t.getContext(`2d`);if(!n)throw Error(`Canvas is unavailable.`);n.fillStyle=`#fdfdfc`,n.fillRect(0,0,1080,1350),n.fillStyle=`#d4472b`,n.fillRect(0,0,1080,8),n.fillStyle=`#131312`,n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`YEAR IN SOUND`,64,88),n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`01—12 / ${e.year}`,820,88),n.font=`600 230px 'Instrument Sans Variable', 'Instrument Sans', sans-serif`,n.fillText(String(e.year),52,300),n.font=`500 28px 'IBM Plex Mono', monospace`,n.fillStyle=`#676761`,n.fillText(`${f(e.summary.plays)} plays / ${p(e.summary.listening_seconds)} / ${f(e.summary.artists)} artists`,64,356),n.fillStyle=`#131312`,n.font=`500 20px 'IBM Plex Mono', monospace`,n.fillText(`MOST PLAYED`,64,430),n.font=`600 40px 'Instrument Sans Variable', 'Instrument Sans', sans-serif`,n.fillText(E(e.top.artists[0]?.name??`—`,30),64,480),n.strokeStyle=`#b8b7ac`,n.beginPath(),n.moveTo(64,520),n.lineTo(1016,520),n.stroke(),n.fillStyle=`#676761`,n.font=`500 20px 'IBM Plex Mono', monospace`,n.fillText(`TOP TRACKS`,64,570),e.top.tracks.slice(0,5).forEach((e,t)=>{let r=625+t*92;n.fillStyle=`#96968f`,n.font=`400 22px 'IBM Plex Mono', monospace`,n.fillText(String(t+1).padStart(2,`0`),64,r),n.fillStyle=`#131312`,n.font=`600 32px 'Instrument Sans Variable', 'Instrument Sans', sans-serif`,n.fillText(E(e.title,38),116,r),n.fillStyle=`#676761`,n.font=`400 22px 'IBM Plex Mono', monospace`,n.fillText(E(`${e.artist} / ${f(e.plays+e.legacy)}`,52),116,r+28)});let r=64;for(let t of e.sources)n.fillStyle=t.color||`#96968f`,n.fillRect(r,1140,14,14),n.fillStyle=`#131312`,n.font=`500 22px 'IBM Plex Mono', monospace`,n.fillText(`${f(t.plays)} ${t.label}`,r+28,1154),r+=Math.max(220,n.measureText(`${f(t.plays)} ${t.label}`).width+60);n.fillStyle=`#96968f`,n.font=`400 20px 'IBM Plex Mono', monospace`,n.fillText(`Busiest day: ${e.busiest_day?h(e.busiest_day.date):`—`} / ${e.longest_streak} day streak`,64,1230),n.fillText(`NO STREAMING ACCOUNT`,64,1290);let i=await new Promise(e=>t.toBlob(e,`image/png`));if(!i)throw Error(`Could not render the share card.`);let a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=`year-in-sound-${e.year}.png`,o.click(),setTimeout(()=>URL.revokeObjectURL(a),3e3)}function E(e,t){return e.length>t?`${e.slice(0,t-1)}…`:e}var D=/\b(remaster(ed)?|deluxe|expanded|special edition|anniversary edition|mono|stereo|single version|album version|radio edit|bonus track|explicit|clean)\b/g,O=/\b(19|20)\d{2}\b|\b(remaster(ed)?|deluxe|expanded|edition|mono|stereo|version|mix|bonus|explicit|clean)\b/g;function k(e){return(e||``).normalize(`NFKD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,` `).trim()}function A(e){return k(k(e).replace(D,` `))}function j(e){return A(e).replace(O,` `).replace(/\s+/g,` `).trim()}function M(e){let t=k(e),n=new Set;t&&n.add(t);for(let t of(e||``).split(/[;,]| feat\.?| featuring /i)){let e=k(t);e&&n.add(e)}return[...n]}function ce(e){let t={byName:new Map,byLoose:new Map,byTitle:new Map,byLooseTitle:new Map,tracks:e.tracks},n=(e,t,n)=>{let r=e.get(t);r?r.push(n):e.set(t,[n])};return e.tracks.forEach((e,r)=>{let[i,a]=e;for(let e of M(a))n(t.byName,`${e}\u0000${A(i)}`,r),n(t.byLoose,`${e}\u0000${j(i)}`,r);n(t.byTitle,A(i),r),n(t.byLooseTitle,j(i),r)}),t}function N(e){return(e[3]||0)+(e[4]||0)}function P(e,t){return!e||!e.length?null:e.reduce((e,n)=>N(t.tracks[n])>N(t.tracks[e])?n:e)}function le(e){let t=(e||``).trim();if(!t)throw Error(`Paste a playlist or upload a file with at least one track.`);let n=t.split(/\r?\n/),r=n[0]||``,i=r.includes(`	`)?`	`:r.includes(`,`)?`,`:``;if(i){let e=r.split(i).map(e=>e.trim().toLowerCase()),t=e.findIndex(e=>[`artist`,`artist name`,`artist(s)`].includes(e)),a=e.findIndex(e=>[`title`,`track`,`track name`,`song`,`name`].includes(e));if(t>=0&&a>=0)return F(n.slice(1).map(e=>e.split(i)).filter(e=>e.length>Math.max(t,a)).map(e=>({artist:e[t].trim(),title:e[a].trim()})).filter(e=>e.title))}let a=[];for(let e of n){let t=e.trim();if(!t||t.startsWith(`#`))continue;let n;n=t.includes(`	`)?t.split(`	`).map(e=>e.trim()).filter(Boolean):t.includes(` | `)?t.split(` | `).map(e=>e.trim()).filter(Boolean):t.split(/\s+[-\u2013\u2014]\s+/).map(e=>e.trim()),n.length>=2?a.push({artist:n[0],title:n[1]}):a.push({artist:``,title:n[0]||``})}return F(a)}function F(e){let t=new Set,n=[];for(let r of e){let e=`${k(r.artist)}\u0000${A(r.title)}`;t.has(e)||(t.add(e),n.push(r))}if(!n.length)throw Error(`No tracks were found in that list.`);if(n.length>2e3)throw Error(`That playlist is too large. Try 2000 tracks or fewer.`);return n}function I(e,t){let n=ce(e),r=new Map,i=[];for(let a of t){let t=null;for(let e of M(a.artist))if(t=P(n.byName.get(`${e}\u0000${A(a.title)}`),n),t===null&&(t=P(n.byLoose.get(`${e}\u0000${j(a.title)}`),n)),t!==null)break;if(t===null&&!a.artist&&(t=P(n.byTitle.get(A(a.title)),n),t===null)){let e=n.byLooseTitle.get(j(a.title));e&&e.length===1&&(t=e[0])}if(t===null){i.push({artist:a.artist,title:a.title});continue}let o=e.tracks[t];r.set(t,{title:o[0],artist:o[1],album:o[2],plays:N(o)})}let a=[...r.values()],o=a.filter(e=>e.plays>0),s=a.length?Math.round(o.length/a.length*1e3)/10:0,c=[...new Set(o.map(e=>e.artist))].sort();return{kind:`playlist`,score:s,label:`${o.length} of ${a.length} tracks heard`,matched:a.length,heard:o.length,total:t.length,unmatched_count:i.length,unmatched:i.slice(0,25),unheard:a.filter(e=>e.plays===0).slice(0,25),heard_tracks:o.slice(0,25),shared_artists:c.slice(0,20),range:`all`,explanation:`Share of recognizable tracks you have played (all-time public snapshot).`}}function L(e,t){let n=e.artists.slice(0,50).map(([e,t])=>({name:e,plays:t+0})),r=t.slice(0,50),i=n.reduce((e,t)=>e+t.plays,0)||1,a=r.reduce((e,t)=>e+t.plays,0)||1,o=new Map(n.map(e=>[k(e.name),{...e,share:e.plays/i}])),s=new Map(r.map(e=>[k(e.name),{...e,share:e.plays/a}])),c=new Map;for(let[e,t]of s)for(let n of M(t.name))c.set(n,e);let l=0,u=[],d=new Set;for(let[e,t]of o){let n=s.has(e)?e:``;if(!n)for(let e of M(t.name)){let t=c.get(e);if(t){n=t;break}}if(!n||d.has(n))continue;d.add(n);let r=s.get(n);if(!r)continue;let i=Math.min(t.share,r.share);l+=i,u.push({name:r.name,your_share:Math.round(t.share*1e3)/10,their_share:Math.round(r.share*1e3)/10,you:t.plays,them:r.plays})}return u.sort((e,t)=>Math.min(t.your_share,t.their_share)-Math.min(e.your_share,e.their_share)),{kind:`profile`,score:Math.round(l*1e3)/10,label:`${u.length} shared artists`,shared_artists:u.slice(0,20),overlap_count:u.length,my_top:n.slice(0,10),their_top:r.slice(0,10),range:`all`,explanation:`Overlap of artist shares (top 50 each, public all-time).`}}async function R(e){let t=await fetch(e,{headers:{Accept:`application/json`}});if(!t.ok)throw t.status===404?Error(`That playlist or profile is private or does not exist.`):t.status===429?Error(`The provider rate-limited this request. Try again in a minute.`):Error(`The provider returned HTTP ${t.status}.`);return t.json()}function z(e){let t=(e||``).trim(),n;try{n=new URL(t)}catch{throw Error(`Links must start with http:// or https://`)}if(n.protocol!==`http:`&&n.protocol!==`https:`)throw Error(`Links must start with http:// or https://`);let r=n.hostname.toLowerCase();if(![`listenbrainz.org`,`www.listenbrainz.org`,`last.fm`,`www.last.fm`,`open.spotify.com`,`spotify.com`].includes(r))throw Error(`Supported links: public ListenBrainz playlists and profiles, Last.fm profiles, and Spotify track lists only.`);if(r.includes(`spotify`))throw Error(`Spotify restricts public playlist contents to the playlist owner. Export the playlist as CSV or paste an Artist – Track list instead.`);let i=t.match(/listenbrainz\.org\/playlist\/([0-9a-fA-F-]{36})/);if(i)return{kind:`playlist`,provider:`listenbrainz`,id:i[1]};let a=t.match(/listenbrainz\.org\/user\/([^/?#]+)/);if(a)return{kind:`profile`,provider:`listenbrainz`,id:decodeURIComponent(a[1])};let o=t.match(/last\.fm\/user\/([^/?#]+)/);if(o)return{kind:`profile`,provider:`lastfm`,id:decodeURIComponent(o[1])};throw Error(`That link doesn't contain a supported playlist or profile.`)}async function B(e){let t=await u();if(e.mode===`text`)return I(t,le(e.value));let n=z(e.value);if(n.provider===`lastfm`)throw Error(`Last.fm profiles need a free API key, which the public snapshot does not hold. Use a public ListenBrainz profile.`);if(n.kind===`profile`){let e=((await R(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(n.id)}/artists?range=all_time&count=50&offset=0`)).payload?.artists??[]).map(e=>({name:e.artist_name||``,plays:Number(e.listen_count)||0})).filter(e=>e.name);if(!e.length)throw Error(`That profile has no public listening statistics yet.`);return L(t,e)}let r=((await R(`https://api.listenbrainz.org/1/playlist/${n.id}`)).playlist?.track??[]).map(e=>({artist:e.creator||``,title:e.title||``})).filter(e=>e.title);if(!r.length)throw Error(`That ListenBrainz playlist has no readable tracks.`);return I(t,r)}function V(e,t,n){let r=e.static?`<option value="all" selected>All time (public)</option>`:e.ranges.map(e=>`<option value="${v(e.key)}" ${e.key===t?`selected`:``}>${v(e.label)}</option>`).join(``);return{html:`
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
        <p><strong>Playlist</strong> — the share of recognizable tracks you have played. Lines that cannot be matched are not counted.</p>
        <p><strong>Profile</strong> — your top 50 artists against their public top 50. Add the smaller share of each shared artist.</p>
        <p class="mini-note">No account, no tracking.${e.static?` Public page: all-time plays only.`:``}</p>
      </aside>
    </section>

    <section id="compare-result" class="compare-result" aria-live="polite"></section>
    `,bind(t){let r=`text`,i=t.querySelector(`#compare-value`),a=t.querySelector(`#compare-url`),o=t.querySelector(`#compare-range`),c=t.querySelector(`#compare-error`),l=t.querySelector(`#compare-result`),u=t.querySelector(`#compare-run`),d=t.querySelector(`#field-text`),f=t.querySelector(`#field-url`);t.querySelectorAll(`.segment`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.mode??`text`,t.querySelectorAll(`.segment`).forEach(t=>{t.classList.toggle(`is-active`,t===e),t.setAttribute(`aria-selected`,String(t===e))}),d&&f&&(d.hidden=r!==`text`,f.hidden=r!==`url`)})}),u?.addEventListener(`click`,async()=>{if(!c||!l||!u)return;c.textContent=``;let t=r===`text`?i?.value??``:a?.value??``;if(!t.trim())c.textContent=r===`text`?`Paste at least one track.`:`Paste a supported public link.`;else{u.disabled=!0,u.textContent=`Reading…`,l.innerHTML=`<div class="sheet loading">Comparing…</div>`;try{let i=e.static?await B({mode:r,value:t}):await s({mode:r,value:t,range:o?.value??`all`,source:n});l.innerHTML=H(i)}catch(e){l.innerHTML=``,c.textContent=e instanceof Error?e.message:String(e)}finally{u.disabled=!1,u.textContent=`Find match`}}})}}}function H(e){let t=e.kind===`profile`,n=Math.max(0,Math.min(100,e.score));return`<div class="result-card">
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
    ${t?ue(e):U(e)}
  </div>`}function U(e){let t=(e.heard_tracks??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>${f(e.plays)}</b></li>`).join(``),n=(e.unheard??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist)}</small></span><b>0</b></li>`).join(``),r=(e.unmatched??[]).map(e=>`<li><span>${v(e.title)}<small>${v(e.artist||`artist unknown`)}</small></span><b>?</b></li>`).join(``);return`<div class="result-grid">
    <div class="result-block">
      <h3>Heard <span>${f(e.heard??0)}</span></h3>
      <ul class="result-list">${t||`<li class="empty">No matched tracks.</li>`}</ul>
    </div>
    <div class="result-block">
      <h3>Not played <span>${f((e.matched??0)-(e.heard??0))}</span></h3>
      <ul class="result-list">${n||`<li class="empty">Every matched track has been played.</li>`}</ul>
      ${r?`<h3 style="margin-top:14px">Unidentified <span>${f(e.unmatched_count??0)}</span></h3><ul class="result-list muted">${r}</ul>`:``}
    </div>
  </div>`}function ue(e){let t=(e.shared_artists??[]).map(e=>typeof e==`string`?`<li><span>${v(e)}</span></li>`:`<li class="share-row">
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
  </div>`}function de(e,t,n){if(e.static)return{html:`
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
        <td><strong>${v(String(e.label??e.id))}</strong></td>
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
          <li><strong>Recorded</strong> plays have a timestamp from a configured source.</li>
          <li><strong>Earlier</strong> counts are lifetime totals from sources that expose them without dates. All-time rankings only.</li>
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
      <p class="mini-note" style="font-size:10.5px;line-height:1.55;color:var(--muted)">${t?`${v(m(t.meta.coverage.start,t.meta.coverage.end,t.meta.timezone))}. `:``}Each source starts when its own history was enabled. Old totals are not turned into invented dates. If a source stops, the last successful snapshot stays available and sync status says what failed.</p>
      <p class="mini-note">Commands: <code>musestat sync</code> · <code>musestat serve</code> · <code>musestat daily</code> · <code>musestat doctor</code></p>
    </section>
    `,bind(){}}}var W=[`overview`,`explore`,`wrapped`,`compare`,`status`],G={view:`overview`,range:`all`,source:`all`,year:null},K,q=0,J=new Map,Y=document.querySelector(`#app`);function X(){let e=location.hash.replace(/^#\/?/,``).split(`?`)[0];return W.includes(e)?e:`overview`}function fe(e){return{overview:`Overview`,explore:`Explore`,wrapped:`Wrapped`,compare:`Compare`,status:`Status`}[e]}function pe(){return`
  <div class="app">
    <header class="site-head">
      <div class="head-inner">
        <nav class="nav" aria-label="Views">${W.map(e=>`<a href="#/${e}" class="${e===G.view?`is-active`:``}" data-nav="${e}">${fe(e)}</a>`).join(``)}</nav>
        <div class="controls">
          <label class="control" id="range-control"><span>Range</span><select id="range-select" aria-label="Date range"></select></label>
          <label class="control" id="source-control"><span>Source</span><select id="source-select" aria-label="Source"></select></label>
        </div>
      </div>
    </header>
    <main id="view" class="view" aria-live="polite"></main>
    <footer class="footer">
      <span><b data-source-footer>Listening sources</b></span>
      <span data-foot-meta></span>
    </footer>
  </div>`}function Z(){let e=document.querySelector(`#range-select`);e&&(e.innerHTML=K.ranges.map(e=>`<option value="${v(e.key)}" ${e.key===G.range?`selected`:``}>${v(e.label)}</option>`).join(``),e.onchange=()=>{G.range=e.value,Z(),$()});let t=document.querySelector(`#source-select`),n=document.querySelector(`#source-control`),r=document.querySelector(`#range-control`);r&&(r.hidden=G.view===`wrapped`||K.static&&(G.view===`compare`||G.view===`status`)),K.sources.some(e=>e.id===G.source)||(G.source=`all`),t&&n&&(K.static||G.view===`wrapped`||K.sources.length<2?n.hidden=!0:(n.hidden=!1,t.innerHTML=[[`all`,`Both`],...K.sources.map(e=>[e.id,e.label])].map(([e,t])=>`<option value="${e}" ${G.source===e?`selected`:``}>${t}</option>`).join(``),t.onchange=()=>{G.source=t.value||`all`,Z(),$()})),document.querySelectorAll(`[data-nav]`).forEach(e=>{let t=e.dataset.nav===G.view;e.classList.toggle(`is-active`,t),t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)});let i=document.querySelector(`[data-foot-meta]`);i&&(i.textContent=`${K.static?`Snapshot`:`Live`} · ${_(K.generated_at)} · ${K.timezone}`);let a=document.querySelector(`[data-source-footer]`);a&&(a.textContent=K.sources.map(e=>e.label).join(` + `)||`Listening sources`)}async function Q(e,t){let n=`${e}|${t}`,r=J.get(n);if(r)return r;let i=await a(e,t);return J.set(n,i),i}async function $(){let e=++q,t=document.querySelector(`#view`);if(t){t.innerHTML=`<div class="skeleton">Reading the ledger…</div>`,Z();try{if(G.view===`compare`){let{html:n,bind:r}=V(K,G.range,G.source);if(e!==q)return;t.innerHTML=n,r(t);return}if(G.view===`wrapped`){let n=await o(G.year??K.years[0]??new Date().getFullYear());if(e!==q)return;let{html:r,bind:i}=oe(n,K.years,e=>{G.year=e,$()});t.innerHTML=r,i(t);return}if(G.view===`status`){let[n,i]=await Promise.all([Q(G.range,G.source),r()?Promise.resolve(null):c().catch(()=>null)]);if(e!==q)return;let{html:a,bind:o}=de(K,n,i);t.innerHTML=a,o(t);return}let n=await Q(G.range,G.source);if(e!==q)return;if(G.view===`explore`){let{html:e,bind:r}=ie(n);t.innerHTML=e,r(t);return}let{html:i,bind:a}=w(n);t.innerHTML=i,a(t)}catch(n){if(e!==q)return;t.innerHTML=`<div class="error-panel"><h2>Could not read the ledger.</h2><p>${v(n instanceof Error?n.message:String(n))}</p></div>`}}}async function me(){try{K=await i()}catch(e){Y.innerHTML=`<div class="skeleton" style="padding:40px;text-align:center">Could not load metadata.<br>${v(e instanceof Error?e.message:String(e))}</div>`;return}location.hash||history.replaceState(null,``,`#/overview`),G.view=X(),K.years.length&&(G.year=K.years[0]),K.ranges.some(e=>e.key===`all`)||(G.range=K.ranges[0]?.key??`all`),Y.innerHTML=pe(),Z(),await $(),window.addEventListener(`hashchange`,()=>{let e=X();e!==G.view&&(G.view=e,$())})}me();