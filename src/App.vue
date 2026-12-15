<script setup>
import {ref, computed, onUnmounted} from 'vue'
import Bench from './Bench.vue'
const host=ref(0)
const judge=computed(()=>(host.value+round.value)%3)
const mood=computed(()=>phase.value==='result'?'result':seconds.value<=5?'rush':seconds.value>(phase.value==='vote'?13:23)?'open':'idle')
const image=id=>import.meta.env.BASE_URL+'cards/card'+id+([4199,4216,3617,3644].includes(id)?'.gif':'.jpg')

const cases = [
 ['马上到','群里说马上到，实际还穿着睡衣。',[3509,2184,4199,3870,3472],'人在路上，路不同意','导航说还要五分钟'],
 ['只喝一口','说好只喝一口，奶茶里只剩两颗珍珠。',[3493,3791,4338,3913,3461],'是吸管动的手','这一口有点长'],
 ['最后一把','说打完就睡，天亮了还在线。',[3644,3617,4348,4216,3301],'赢了才能走','我说的是明天睡']
]
const names = ['你','橘子','阿卷']
const phase = ref('home'), round = ref(0), choice = ref(null), plea = ref(''), seconds = ref(0)
const papers = ref([]), history = ref([]), rules = ref(), muted = ref(false)
const file = computed(()=>cases[round.value])
const scores = computed(()=>names.map((_,i)=>history.value.filter(r=>r.some(p=>p.owner===i && p.win)).length))
const leaders = computed(()=>names.filter((_,i)=>scores.value[i]===Math.max(...scores.value)).join('、'))
let timer
function go(next){
 clearInterval(timer)
 phase.value = next
 choice.value = null
 window.scrollTo(0,0)
 if(next!=='play' && next!=='vote') return
 seconds.value = next==='play'?25:15
 const end = Date.now()+seconds.value*1000
 timer=setInterval(()=>{
  seconds.value=Math.max(0,Math.ceil((end-Date.now())/1000))
  if(!seconds.value) advance()
 },200)
}
onUnmounted(()=>clearInterval(timer))
function start(){
 history.value=[]
 round.value=0
 plea.value=''
 go('play')
}
function random(list){ return list[Math.floor(Math.random()*list.length)] }
function advance(){
 if(phase.value==='play'){
  const deck=file.value[2].filter(x=>x!==choice.value)
  const entries=[1,2].map((owner,i)=>({owner,icon:deck[i],text:file.value[3+i],votes:0}))
  if(choice.value) entries.push({owner:0,icon:choice.value,text:plea.value.trim(),votes:0})
  papers.value=[]
  while(entries.length) papers.value.push(entries.splice(Math.floor(Math.random()*entries.length),1)[0])
  go('vote')
 }else if(phase.value==='vote'){
  for(const voter of [1,2]) random(papers.value.filter(p=>p.owner!==voter)).votes++
  if(choice.value) choice.value.votes++
  const best=Math.max(...papers.value.map(p=>p.votes))
  papers.value.forEach(p=>p.win=p.votes===best)
  history.value.push(papers.value)
  go('result')
 }else if(round.value===2) go('end')
 else {round.value++;plea.value='';go('play')}
}
</script>

<template>
<div class="stage" :class="{still:muted}">
 <header>
  <button class="brand" @click="phase==='home'?rules.showModal():go('home')"><span>⚖</span> 表情便利店</button>
  <nav>
   <button @click="muted=!muted" :aria-pressed="muted">动效 {{ muted?'关':'开' }}</button>
   <button @click="rules.showModal()">？ 玩法</button>
  </nav>
 </header>
 <main :key="phase">
  <section v-if="phase==='home'" class="hero">
   <div class="title">
    <small>✦　群 聊 奇 案 录　✦</small>
    <h1>表情<em>法庭</em></h1>
    <p>群友嘴硬，表情包来辩护！</p>
   </div>
   <div class="judge">
    <Bench :key="host" :who="host" mood="idle"/>
    <button class="swap" @click="host=(host+1)%3">换位法官 ↻</button>
   </div>
   <div class="actions">
    <button class="primary" @click="start">立即开庭　→</button>
    <div>单人试玩　·　3 案　·　约 3 分钟</div>
   </div>
  </section>
  <section v-else class="game">
   <button class="exit" @click="go('home')">← 返回大厅</button>
   <template v-if="phase!=='end'">
    <small>第 {{ round+1 }} 案 / 3　·　{{ {play:'出示证据',vote:'匿名投票',result:'当庭宣判'}[phase] }}</small>
    <Bench class="bench" :key="judge+'-'+mood" :who="judge" :mood="mood"/>
    <div class="file">
     <b v-if="phase!=='result'" :class="{urgent:seconds<=5}">{{ seconds }}s</b>
     <h2>「{{file[0]}}」案</h2>{{file[1]}}
    </div>
    <template v-if="phase==='play'">
     <h3>选一张表情，为自己辩护</h3>
     <div class="cards">
      <button v-for="(icon,i) in file[2]" :key="icon" :style="{'--i':i}" :aria-pressed="choice===icon" @click="choice=icon"><img :src="image(icon)" :alt="'证据 ' + (i+1)"></button>
     </div>
     <input v-model="plea" placeholder="补一句辩词（选填，最多 12 字）" maxlength="12" @keyup.enter="choice && advance()">
    </template>
    <template v-else>
     <h3>{{phase==='vote'?'你最想把哪张发回群里？':'得票最高的辩护，成立！'}}</h3>
     <div class="cards evidence">
      <button v-for="p in papers" :key="p.icon" :disabled="!p.owner||phase==='result'" :aria-pressed="choice===p" @click="choice=p">
       <img :src="image(p.icon)" alt="表情证据">{{p.text}}
       <span v-if="phase==='result'">{{names[p.owner]}} · {{p.votes}} 票</span>
       <span v-else-if="!p.owner">你的证据</span>
       <i v-if="phase==='result' && p.win">胜诉</i>
      </button>
     </div>
    </template>
    <button class="primary" :disabled="phase!=='result'&&!choice" @click="advance">{{phase==='play'?'提交证据':phase==='vote'?'确认投票':round===2?'查看结案册':'下一案 →'}}</button>
   </template>
   <template v-else>
    <small>✦　本 局 结 案 册　✦</small>
    <h2>{{leaders}} 获得最佳辩护</h2>
    <p>{{names.map((n,i)=>n+' '+scores[i]+' 分').join('　')}}</p>
    <details v-for="(list,i) in history" :key="i">
     <summary>「{{cases[i][0]}}」案　{{list.filter(p=>p.win).map(p=>names[p.owner]).join('、')}} 胜诉</summary>
     <p v-for="p in list" :key="p.owner"><img width="60" :src="image(p.icon)" alt="证据"> {{names[p.owner]}} · {{p.votes}} 票　{{p.text}}</p>
    </details>
    <button class="primary" @click="start">再开一庭</button>
   </template>
  </section>
 </main>
 <dialog ref="rules">
  <h2>开庭须知</h2>
  <p>单人试玩，由两位模拟玩家陪你审理三桩群聊奇案。模拟玩家随机投票。</p>
  <p>每案有 25 秒选表情、15 秒匿名投票。不能投自己。倒计时结束自动提交，未选则跳过。</p>
  <p>每案最高票得 1 分，并列都得分。打开说明时计时继续，返回大厅会结束本局。</p>
  <button class="primary" @click="rules.close()">知道了</button>
 </dialog>
</div>
</template>
