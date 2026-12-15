<template>
<svg viewBox="0 0 520 440" aria-label="紫猫法官敲槌" role="img">
 <defs>
  <linearGradient id="fur" x2="0" y2="1"><stop stop-color="#d6b0ff"/><stop offset="1" stop-color="#9760e9"/></linearGradient>
  <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#ad5677"/><stop offset=".18" stop-color="#70385e"/><stop offset="1" stop-color="#32193f"/></linearGradient>
  <path id="star" d="M0 -17 Q2 -2 12 0 Q2 2 0 17 Q-2 2 -12 0 Q-2 -2 0 -17" fill="#ffe590"/>
 </defs>
 <circle cx="260" cy="218" r="189" fill="#713caa" stroke="#cc8edf" stroke-width="3"/>
 <circle cx="260" cy="218" r="180" fill="#8849bc" stroke="#ffcb74" stroke-width="4" stroke-dasharray="2 12"/>
 <path v-for="i in 18" :key="i" :transform="'rotate('+i*20+' 260 218)'" d="M260 218 L247 48 H273Z" fill="#f8baff" opacity=".15"/>
 <g stroke="#271638" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
  <path fill="#332443" d="M138 358 Q143 241 260 244 Q373 241 388 358"/>
  <path fill="#fff6de" d="M181 266 L260 350 339 266 260 301Z"/>
  <g class="head">
   <path fill="url(#fur)" d="M136 154 Q129 50 154 57 L212 100 Q259 88 308 100 L366 57 Q391 50 384 154 C449 249 373 288 260 288 S71 249 136 154Z"/>
   <path fill="#ff9eb4" stroke-width="4" d="M154 139 L155 82 195 110Z M366 139 L365 82 325 110Z"/>
   <path stroke="#7642b9" stroke-width="12" d="M236 108 l5 16 M260 106 v22 M284 108 l-5 16"/>
   <ellipse cx="260" cy="241" rx="64" ry="39" fill="#f5dfff" stroke="none"/>
   <path fill="#271638" d="M253 221 h14 l-7 6Z"/>
   <path fill="none" stroke-width="5" d="M260 227 q-6 21 -22 9 M260 227 q6 21 22 9 M129 222 l-31 -5 M130 237 l-29 7 M391 222 l31 -5 M390 237 l29 7"/>
   <g v-for="x in [198,322]" :key="x" :transform="'translate('+x+' 190)'">
    <ellipse cy="41" rx="22" ry="9" fill="#ff92b4" stroke="none"/>
    <circle r="40" stroke="#502953" fill="#fff" fill-opacity=".18" stroke-width="6"/>
    <circle r="36" fill="none" stroke="#ffda77" stroke-width="4"/>
    <ellipse class="eye" rx="9" ry="16" fill="#271638"/>
    <path d="M-23 -15 l9 -9" stroke="#fff4eb" stroke-width="5"/>
   </g>
   <path d="M239 191 Q260 179 281 191 M175 147 l38 12 M345 147 l-38 12" fill="none"/>
  </g>
  <circle cx="260" cy="306" r="17" fill="#ffbd40"/>
  <path d="M260 312 v8" stroke-width="5"/>
  <rect x="33" y="343" width="454" height="84" rx="16" fill="url(#wood)"/>
  <rect x="20" y="338" width="480" height="25" rx="11" fill="#b35a70"/>
  <path d="M34 346 H485" stroke="#ffb66e" stroke-width="5"/>
  <rect x="171" y="370" width="178" height="49" rx="8" fill="#ffcb67" stroke-width="5"/>
  <text x="260" y="404" text-anchor="middle" font-size="26" font-weight="900" fill="#442039" stroke="none">紫猫大法官</text>
  <path d="M300 335 C296 289 386 289 379 335 Q343 353 300 335" fill="url(#fur)"/>
  <path d="M324 337 v-10 M347 337 v-10" stroke-width="4"/>
  <rect x="54" y="317" width="105" height="19" rx="9" fill="#ffb052"/>
  <g class="hammer">
   <path d="M97 239 L207 320" stroke-width="24"/><path d="M97 239 L207 320" stroke="#c37341" stroke-width="12"/>
   <g transform="translate(89 231) rotate(34)">
    <rect x="-36" y="-51" width="72" height="102" rx="8" fill="#c26441"/>
    <path stroke="#ffce60" stroke-width="14" d="M-34 -30 H34 M-34 30 H34"/>
    <rect v-for="y in [-61,42]" :key="y" x="-45" :y="y" width="90" height="20" rx="7" fill="#ffb947"/>
   </g>
   <circle cx="177" cy="301" r="31" fill="url(#fur)"/>
  </g>
 </g>
 <g class="stars"><use href="#star" x="99" y="108"/><use href="#star" x="440" y="157"/><use href="#star" x="413" y="299"/><use href="#star" x="48" y="148"/></g>
</svg>
</template>
