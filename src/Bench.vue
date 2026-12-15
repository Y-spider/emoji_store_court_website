<script setup>
defineProps({who:Number, mood:String})
const names=['暴躁橘','冷脸鸭','瞌睡熊']
</script>
<template>
<svg viewBox="0 0 400 270" role="img" :aria-label="names[who]+'法官'" :class="[['cat','duck','bear'][who],mood]">
 <rect width="400" height="270" fill="var(--wall)"/>
 <g stroke="#211423" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <g v-for="x in [0,1]" :key="x" :transform="x?'translate(400) scale(-1 1)':''">
  <path d="M0 0H128Q114 93 25 136L61 246H0" fill="var(--drape)"/>
  <path d="M90 0Q81 66 14 126M48 0Q45 64 4 105" fill="none" opacity=".5"/>
  <path d="M0 124L33 135 30 146 0 136" fill="#ffc468"/>
 </g>
 <path d="M90 218V93C90 8 310 8 310 93V218Z" fill="#693340" stroke="#eeb357" stroke-width="8"/>
 <path d="M105 223Q111 139 200 141Q289 139 295 223" fill="#35283e"/>
 <path d="M150 169L200 215 250 169" fill="#fff1cc"/>
 <g class="face">
  <template v-if="who===0">
   <path fill="#ff953c" d="M111 104L115 30Q122 22 163 60Q200 50 237 60Q278 22 285 30L289 104 311 132 295 134 307 148Q199 221 93 148L105 134 89 132Z"/>
   <path fill="#fdba91" d="M125 81L128 48 149 66M275 81L272 48 251 66"/>
   <path stroke="#ae461c" stroke-width="9" d="M179 64l4 13M200 62v19M221 64l-4 13"/>
   <path fill="#fff2d1" stroke="none" d="M121 157Q200 100 279 157Q200 205 121 157"/>
   <path fill="#a43443" class="mouth" d="M180 144Q200 133 220 144Q201 206 180 144"/>
   <path d="M195 128h10l-5 5Z"/>
   <path d="M100 140l-23 -4M100 150l-21 4M300 140l23 -4M300 150l21 4"/>
  </template>
  <template v-else-if="who===1">
   <ellipse cx="200" cy="117" rx="80" ry="68" fill="#fff8da"/>
   <g fill="#e5d5c5" class="wig">
    <circle v-for="i in 11" :key="i" :cx="200+88*Math.sin((i-6)*.39)" :cy="110-64*Math.cos((i-6)*.39)" r="24"/>
    <path fill="none" d="M180 37q-6 20 17 16M218 38q6 20 -12 16"/>
   </g>
   <path class="mouth" d="M173 131Q195 110 224 132L276 140Q255 166 191 161Q150 155 173 131Z" fill="#ffb133"/>
   <path d="M174 147q48 10 94 -6" fill="none"/>
  </template>
  <template v-else>
   <circle v-for="x in [130,270]" :key="x" :cx="x" cy="61" r="32" fill="#302536"/>
   <ellipse cx="200" cy="116" rx="99" ry="74" fill="#fff4d9"/>
   <ellipse v-for="x in [158,242]" :key="x" :cx="x" cy="115" rx="32" ry="29" fill="#413248"/>
   <ellipse cx="200" cy="137" rx="10" ry="6"/>
   <ellipse cx="200" cy="159" rx="8" ry="10" fill="#e48473"/>
   <circle v-if="mood==='idle'" class="bubble" cx="224" cy="150" r="17" fill="#a7ebffee" stroke="#fff"/>
  </template>
  <g v-for="(x,i) in [158,242]" :key="x" :transform="'translate('+x+' 111)'">
   <g class="lids">
    <ellipse rx="21" :ry="who===1?12:17" fill="#fff"/>
    <circle class="pupil" :cx="i?-5:5" cy="1" r="6"/>
   </g>
   <path v-if="who===0" :d="i?'M-26 -4L24 -23':'M26 -4L-24 -23'" stroke-width="8"/>
   <path v-if="who===1" d="M-21 -6L21 -6" stroke-width="9"/>
  </g>
  <g v-if="who!==1" fill="none" stroke-width="3"><circle cx="173" cy="124" r="16"/><circle cx="227" cy="124" r="16"/><path d="M189 124h22"/></g>
 </g>
 <path d="M0 218H400V270H0" fill="#733544"/>
 <path d="M0 218H400V229H0" fill="#e7995d"/>
 <g v-if="who===0">
  <rect x="28" y="206" width="87" height="12" rx="5" fill="#a54a25"/>
  <g class="swing">
   <path d="M72 178L145 201" stroke-width="17"/><path d="M72 178L145 201" stroke="#ce7844" stroke-width="9"/>
   <rect x="49" y="147" width="46" height="56" rx="4" fill="#9d4929"/>
   <path stroke="#ffc346" stroke-width="7" d="M51 158h42M51 192h42"/>
   <circle cx="144" cy="200" r="19" fill="#ffa243"/>
  </g>
  <path class="impact" d="M32 198l-19 -18M35 179l-8 -20M109 195l15 -19" stroke="#ffdf78" stroke-width="6"/>
 </g>
 <g v-if="who===1" class="sheet">
  <path d="M265 138L352 118 369 202 282 219Z" fill="#ffefbf"/>
  <path stroke="#956e56" d="M284 151l51 -12M290 164l51 -12M293 177l29 -7"/>
  <circle cx="336" cy="183" r="12" fill="#b73428"/>
  <ellipse cx="281" cy="199" rx="24" ry="17" fill="#fff8da"/>
 </g>
 <g v-if="who===2" class="cup">
  <circle cx="316" cy="192" r="15" fill="none" stroke="#ffc976" stroke-width="9"/>
  <path d="M254 167H312L306 215H262Z" fill="#ffc976"/>
  <ellipse cx="283" cy="167" rx="29" ry="6" fill="#573035"/>
  <circle cx="262" cy="199" r="19" fill="#302536"/>
 </g>
 <rect x="135" y="230" width="130" height="35" rx="5" fill="#ffcf74"/>
 </g>
 <text x="200" y="255" text-anchor="middle" font-size="20" fill="#3d1d29" font-weight="900">{{names[who]}}法官</text>
 <text v-if="mood==='rush'" x="324" y="92" fill="#ffe78f" font-size="62" font-weight="900">!</text>
</svg>
</template>
<style scoped>
svg{display:block;width:100%;border-radius:18px;--wall:#4a1925;--drape:#bc3830}
.duck{--wall:#133233;--drape:#26716a}
.bear{--wall:#261c44;--drape:#664784}
.face{transform-origin:200px 180px;animation:breathe 3s ease-in-out infinite}
.lids,.bubble,.mouth{transform-box:fill-box;transform-origin:center}
.lids{animation:wink 3.3s infinite}
.mouth{animation:talk 1s infinite}
.swing{transform-origin:144px 200px;transform:rotate(33deg)}
.impact{opacity:0}
.cat:not(.idle) .swing{animation:hit .54s ease-in 3}
.cat:not(.idle) .impact{animation:flash .54s 3}
.cat:not(.idle) .face{animation:nod .54s 3}
.duck .pupil{animation:roll 3s infinite}
.sheet{transform-origin:281px 199px;animation:leaf 3s ease-in-out infinite}
.duck:not(.idle) .sheet{animation:toss 1.4s}
.duck:not(.idle) .face{animation:tilt 1.4s}
.bear.idle .face{animation:sleep 3s ease-in-out infinite}
.bear.idle .lids{animation:none;transform:scaleY(.1)}
.bubble{transform-origin:left center;animation:puff 3s infinite}
.bear:not(.idle) .face{animation:wake 1s}
.bear.result .cup{animation:sip 2s forwards}
@keyframes sip{30%,70%{transform:translate(-82px,-10px)}}
@keyframes breathe{50%{transform:translateY(4px) rotate(2deg)}}
@keyframes wink{45%,53%{transform:scaleY(1)}49%{transform:scaleY(.06)}}
@keyframes talk{50%{transform:scaleY(.4)}}
@keyframes hit{0%,100%{transform:rotate(33deg)}36%{transform:rotate(58deg)}70%,80%{transform:rotate(-2deg)}}
@keyframes flash{0%,66%,99%{opacity:0}70%,82%{opacity:1}}
@keyframes nod{70%{transform:translateY(8px) rotate(-6deg)}}
@keyframes roll{20%,50%{transform:translate(-8px,-5px)}70%{transform:translate(10px,-5px)}}
@keyframes leaf{50%{transform:rotate(12deg)}}
@keyframes toss{20%{transform:rotate(28deg)}50%{transform:translate(-90px,-84px) rotate(-50deg)}80%{transform:rotate(-12deg)}}
@keyframes tilt{40%,70%{transform:rotate(-13deg)}}
@keyframes sleep{50%{transform:translateY(12px) rotate(-14deg)}}
@keyframes puff{0%,100%{transform:scale(.35)}50%{transform:scale(1.55)}}
@keyframes wake{0%{transform:rotate(-14deg)}24%{transform:translateY(-21px) rotate(8deg)}52%{transform:translateY(6px)}}
</style>
