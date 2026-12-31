// Koma Wa Ooo: Lagos danfo that drives right to left with the real campaign posters on its side
const wheel = (x) => `<g transform="translate(${x} 318)"><circle r="57" fill="#141012"/><circle r="57" fill="none" stroke="#2b2527" stroke-width="5"/><g class="bus-wheel"><circle r="36" fill="#3a3436"/><circle r="36" fill="none" stroke="#8d8588" stroke-width="3"/><circle r="25" fill="#231d1f"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-4" y="-33" width="8" height="8" rx="2.5" fill="#0c0a09" transform="rotate(${i * 45})"/>`).join('')}<circle r="11" fill="#8d8588"/>${Array.from({ length: 5 }, (_, i) => `<circle cy="-17.5" r="2.8" fill="#8d8588" transform="rotate(${i * 72})"/>`).join('')}</g></g>`;
const win = (x, w) => `<rect x="${x}" y="87" width="${w}" height="72" rx="9" fill="#1f191b"/><rect x="${x + 4}" y="91" width="${w - 8}" height="64" rx="6" fill="#41535a" stroke="#e9e4da" stroke-width="2.5"/>`;

export const busSvg = `<svg class="bus-svg" viewBox="52 40 772 345" aria-hidden="true">
<defs><linearGradient id="busY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD93B"/><stop offset=".45" stop-color="#F9C70F"/><stop offset="1" stop-color="#E0A800"/></linearGradient>
<linearGradient id="busG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fb0b8"/><stop offset="1" stop-color="#5c7a83"/></linearGradient>
<clipPath id="busW1"><path d="M190 93H316V155H152Z"/></clipPath><clipPath id="busW2"><rect x="361" y="91" width="211" height="64" rx="6"/></clipPath><clipPath id="busW3"><rect x="612" y="91" width="138" height="64" rx="6"/></clipPath></defs>
<ellipse cx="438" cy="374" rx="350" ry="10" fill="#000" opacity=".55"/>
<g class="bus-body">
<path d="M190 326H760V346H190Z" fill="#141012"/>
<path d="M186 64Q194 52 214 51H762Q788 52 793 78L804 196V306Q804 330 782 330H92Q80 330 80 314L82 232Q84 206 102 188L142 154Z" fill="url(#busY)"/>
<path d="M186 64Q194 52 214 51H762Q782 52 789 68Z" fill="#FFE46B"/>
<path d="M182 71H791" stroke="#8a6400" stroke-width="3" opacity=".6"/>
<path d="M186 86H324V161H146Z" fill="#1f191b"/><path d="M190 93H316V155H152Z" fill="url(#busG)"/>
<g clip-path="url(#busW1)"><path d="M190 90L238 156H226L180 92Z" fill="#1f191b"/><path d="M206 160Q214 134 230 140" fill="none" stroke="#1f191b" stroke-width="5"/>
<g transform="translate(0 9)"><path d="M256 160Q256 128 280 126Q306 128 308 160Z" fill="#C4616A"/><path d="M262 101Q262 128 280 131Q297 126 296 100Z" fill="#4A2A20"/><path d="M262 108L257 116L263 118Z" fill="#4A2A20"/><path d="M247 88Q268 78 294 86L297 104Q276 98 258 104Z" fill="#7E2130"/><path d="M258 150Q240 146 226 144" stroke="#4A2A20" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>
<path d="M192 86V161" stroke="#1f191b" stroke-width="5"/>
${win(357, 219)}<g clip-path="url(#busW2)"><path d="M398 158Q398 134 424 130Q452 134 456 158Z" fill="#6d8791"/><circle cx="424" cy="116" r="15" fill="#3B221B"/><path d="M500 158Q500 136 524 131Q548 136 550 158Z" fill="#DCE3E6"/><circle cx="524" cy="116" r="14" fill="#4A2A20"/><path d="M509 112Q512 97 526 98Q540 99 539 113Q524 106 509 112Z" fill="#F92424"/><path d="M362 155L410 91H436L388 155Z" fill="#fff" opacity=".13"/></g><path d="M466 91V155" stroke="#1f191b" stroke-width="6"/>
${win(608, 146)}<g clip-path="url(#busW3)"><path d="M650 158Q650 136 672 131Q696 136 698 158Z" fill="#8a1f33"/><circle cx="672" cy="116" r="14" fill="#3B221B"/><path d="M700 155L738 91H752L714 155Z" fill="#fff" opacity=".15"/></g>
<path d="M326 84V326M146 162L150 250" stroke="#8a6400" stroke-width="2.5" opacity=".7" fill="none"/>
<path d="M120 209Q150 202 178 208T322 206V212Q220 214 178 214T120 214ZM116 221Q160 216 200 220H322V228H200Q160 226 116 227Z" fill="#141012"/><path d="M596 206H802V212H596ZM596 220H803V228H596Z" fill="#141012"/>
<rect x="284" y="194" width="32" height="7" rx="3.5" fill="#2b2527"/>
<path d="M178 326Q180 246 246 244Q312 246 322 326H312Q302 258 246 256Q192 258 190 326Z" fill="#F4EEE2"/><path d="M190 332Q190 257 246 256Q304 257 304 332Z" fill="#0c0a09"/>
<path d="M636 332Q636 257 692 256Q750 257 750 332Z" fill="#0c0a09"/>
<image href="assets/koma-bus-posters.webp" x="328" y="165" width="266" height="163" preserveAspectRatio="none"/><path d="M461 165V328" stroke="#000" opacity=".25"/>
<path d="M328 212H594M328 262H594" stroke="#fff" opacity=".14" stroke-width="2"/>
<g stroke="#8a6400" stroke-width="3" opacity=".7"><path d="M768 100V146M776 100V146M784 100V146"/></g>
<rect x="794" y="236" width="12" height="42" rx="4" fill="#F92424"/><rect x="82" y="254" width="17" height="25" rx="5" fill="#FF8A2B"/><rect x="82" y="226" width="12" height="22" rx="6" fill="#FFF6D0"/>
<path d="M62 302H104V322H72Q62 320 62 302Z" fill="#2b2527"/><path d="M770 314H814V328H770Z" fill="#2b2527"/>
<path d="M176 92L140 104V150L166 158" fill="none" stroke="#1f191b" stroke-width="4"/><rect x="132" y="112" width="15" height="36" rx="6" fill="#1f191b"/>
</g>
${wheel(246)}${wheel(692)}
</svg>`;
