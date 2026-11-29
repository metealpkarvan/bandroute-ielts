const paths = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/>',
  bookmark:'<path d="M6 4h12v17l-6-3.6L6 21z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20v-1.5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5V20"/>',
  home:'<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  book:'<path d="M12 6a7 7 0 0 0-9-2v15a7 7 0 0 1 9 2 7 7 0 0 1 9-2V4a7 7 0 0 0-9 2v15"/>',
  audio:'<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
  pen:'<path d="m14 5 5 5M4 20l4-.8L20 7a2 2 0 0 0-3-3L5 16z"/>',
  mic:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-3 0h6"/>',
  bolt:'<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  clipboard:'<path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2m-8 8 2 2 5-5"/><rect x="8" y="2" width="8" height="5" rx="1"/>',
  chart:'<path d="M3 3v17h18M8 15v-3m5 3V8m5 7V5"/>',
  folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="7"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  sparkle:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  play:'<path d="m8 5 12 7-12 7z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  download:'<path d="M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  text:'<path d="M4 6h16M4 10h16M4 14h12M4 18h13"/>',
  flag:'<path d="M5 22V3m0 2c4-4 9 2 14-1v11c-5 3-10-3-14 1"/>',
  history:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h6m3-5v5l3 2"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  external:'<path d="M13 4h7v7m0-7-9 9m7 0v6H5V6h6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  hanger:'<path d="M9.5 7.5a2.5 2.5 0 1 1 4.1 1.9L12 11 3.4 16a1.5 1.5 0 0 0 .7 2.8h15.8a1.5 1.5 0 0 0 .7-2.8L12 11"/>',
  briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12a21 21 0 0 0 18 0m-11 1h4"/>',
  wallet:'<path d="M20 8V5H6a3 3 0 0 0 0 6h13a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V8"/><path d="M21 14h-5v3h5"/>',
  code:'<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16"/>',
  hotel:'<path d="M4 21V8l8-5 8 5v13M2 21h20M9 21v-5h6v5M8 10h1m6 0h1m-5 2h2"/>',
  truck:'<path d="M3 5h12v12H3zM15 9h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2"/>',
  award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
  gamepad:'<path d="M7 7h10c2 0 3.5 1.6 4 3.6l1 4.1a3 3 0 0 1-5.2 2.6L15 15H9l-1.8 2.3A3 3 0 0 1 2 14.7l1-4.1C3.5 8.6 5 7 7 7Z"/><path d="M8 9.5v5m-2.5-2.5h5m5-1h.01m2.5 2h.01"/>'
};

export const esc = (value = "") => String(value).replace(/[&<>"']/g,char => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[char]));

export const icon = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.book}</svg>`;
export const box = (name,tone="purple") => `<span class="icon-box" data-tone="${tone}">${icon(name)}</span>`;
export const badge = (text,tone="",name="") => `<span class="badge"${tone ? ` data-tone="${tone}"` : ""}>${name ? icon(name) : ""}${esc(text)}</span>`;
export const link = (text,url,style="secondary",name="") =>
  `<a class="btn ${style}" href="${esc(url)}">${name ? icon(name) : ""}${esc(text)}</a>`;
export const external = (text,url) => `<a class="btn secondary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon("external")}${esc(text)}</a>`;
export const button = (text,action,style="secondary",name="",attributes="") =>
  `<button class="btn ${style}" type="button" data-action="${esc(action)}" ${attributes}>${name ? icon(name) : ""}${esc(text)}</button>`;
export const meter = (n,label,tone="purple") =>
  `<div class="meter" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100" data-tone="${tone}"><span style="width:${n}%"></span></div>`;
export const heading = (title,sub,actions="",tag="") => `<div class="page-head"><div>${tag}<h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${actions ? `<div class="actions">${actions}</div>` : ""}</div>`;
export const section = (title,sub="",action="") => `<div class="section-heading"><div><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>${action}</div>`;
export const empty = (name,title,text,actions="") => `<div class="card empty">${box(name)}<h3>${esc(title)}</h3><p>${esc(text)}</p>${actions ? `<div class="actions">${actions}</div>` : ""}</div>`;
export const lines = values => values.map(value => `<p>${esc(value).replaceAll("\n","<br>")}</p>`).join("");
export const ordered = values => `<ol>${values.map(value => `<li>${esc(value)}</li>`).join("")}</ol>`;
export const formatDate = time => new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"short",year:"numeric"}).format(time);
export const skillLink = (skill,path="dersler",level="all") => `#/${path}/${skill}/${level}`;
