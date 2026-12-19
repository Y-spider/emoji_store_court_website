<script setup>
import { computed, ref, onUnmounted, watch } from 'vue'

const base = import.meta.env.BASE_URL
const duck = base + 'duck.png'
const modes = ['捞静图','捞动图','相册提取']
const mode = ref(0)
const index = ref(0)
const playing = ref(false)
const selected = ref([])
const album = computed(() => mode.value === 2)
const gif = computed(() => mode.value === 1)
const pics = computed(() => (gif.value ? ['3617.gif','3644.gif'] : ['3493.jpg','3791.jpg','3461.jpg']).map(id => base+'cards/card'+id))
const frames = computed(() => [
  ...(album.value ? [
    ['home','打开相册提取','在捞图鸭首页选择「相册提取」。这条路径不需要开启悬浮球。'],
    ['album','选一张聊天截图','找到存过表情的截图，点开它。尽量选画面完整、没有遮挡的那张。']
  ] : [
    ['home','先开启悬浮球','打开捞图鸭，点「开启悬浮球」。首次使用时，按手机提示允许悬浮显示和屏幕采集。'],
    ['chat','切到聊天窗口','把喜欢的表情滚动到屏幕中间，点一下屏幕边缘的小鸭子。'],
    ['menu','选择「'+modes[mode.value]+'」',gif.value?'这里示范录制 6 秒。让动图在这段时间里完整播放，尽量不要滑动屏幕。':'选「捞静图」，屏幕上的多张表情可以一次提取。']
  ]),
  ['scan',gif.value?'录下完整动作':'识别每一张表情',gif.value?'等待倒计时结束，捞图鸭会从录下的画面中提取动画。':'捞图鸭会在本机识别表情的位置，把它们从聊天背景里单独裁出来。',gif.value?6000:3000],
  ['pick',gif.value?'回看动图，挑一张':'挑出想留下的表情','点选缩略图可以更改选择。'+(gif.value?'看看动作是否完整，再决定要保存哪一张。':'不用保存整张截图，也不用自己逐张裁剪。')],
  ['save','保存到手机相册','核对选中的表情，点「保存到相册」。以后聊天时，就能从相册里找到它们。'],
  ['done','捞到啦！','这是刚才选中的表情。网页只展示操作过程，不会读取屏幕或写入你的相册。']
])
const current = computed(()=>frames.value[index.value])
const scene = computed(()=>current.value[0])
const done = computed(()=>scene.value==='done')
let timer
function go(i, play=false) {
  clearTimeout(timer)
  if(i===0) selected.value=[]
  if(i>=frames.value.length-3 && !selected.value.length) selected.value=pics.value.slice(0,gif.value?1:2)
  index.value=i
  playing.value=play && !done.value
  if(playing.value) timer=setTimeout(()=>go(i+1,true),current.value[3] || 3200)
}
function start(i=0,auto=true){
  mode.value=i
  go(0,auto)
}
function toggle(pic){
  go(index.value)
  selected.value=selected.value.includes(pic)?selected.value.filter(x=>x!==pic):[...selected.value,pic]
}
function next(){go(done.value?0:index.value+1,done.value || playing.value)}
function pause(){go(done.value?0:index.value,!playing.value)}
watch(scene,()=>{if(done.value)playing.value=false})
onUnmounted(()=>clearTimeout(timer))
defineExpose({start})
</script>
<template>
<section id="demo" class="wrap tutorial">
  <div class="script">
    <h2>跟着捞一遍</h2>
    <div class="tabs"><button v-for="(name,i) in modes" :key="name" :aria-pressed="mode===i" @click="start(i)">{{name}}</button></div>
    <div class="caption" aria-live="polite">
      <small>第 {{index+1}} 步 / 共 {{frames.length}} 步</small>
      <h3>{{current[1]}}</h3><p>{{current[2]}}</p>
    </div>
    <div class="track"><button v-for="(f,i) in frames" :key="f[0]" :class="{hit:i<=index}" :aria-label="f[1]" @click="go(i)"></button></div>
    <div class="controls">
      <button class="dark" @click="pause">{{done?'重新播放':playing?'暂停演示':index?'继续播放':'播放演示'}}</button>
      <button :disabled="index===0" @click="go(index-1)">上一步</button>
      <button v-if="!done" @click="next">下一步</button>
    </div>
  </div>
  <div class="set">
    <div class="phone">
      <div class="status">10:24 <span>5G　▰</span></div>
      <div :key="scene" class="screen">
        <template v-if="scene==='home'">
          <strong>捞图鸭</strong><img class="mascot" :src="duck" alt="">
          <button class="primary" :class="{cue:!album}" @click="album?start(0):next()">开启悬浮球</button>
          <button class="primary alt" :class="{cue:album}" @click="album?next():start(2)">相册提取</button>
          <b>最近提取</b><div class="thumbs"><img v-for="pic in pics" :key="pic" :src="pic" alt=""></div>
        </template>
        <template v-else-if="scene==='album'">
          <b>最近项目</b><button class="shot cue" @click="next()">聊天截图<img v-for="pic in pics" :key="pic" :src="pic" alt=""></button>
        </template>
        <template v-else-if="['chat','menu','scan'].includes(scene)">
          <div class="conversation">
            <b>摸鱼搭子群（4）</b><span>这几张你肯定用得上</span>
            <div v-for="(pic,i) in pics" :key="pic" :class="{outline:scene==='scan'}"><img :src="pic" alt="聊天表情"><em v-if="scene==='scan'">0{{i+1}}</em></div>
          </div>
          <button v-if="scene!=='scan'" class="float" aria-label="打开悬浮球" @click="go(scene==='chat'?2:1)"><img :src="duck" alt=""></button>
          <div v-if="scene==='menu'" class="menu"><button v-for="i in [0,1]" :key="i" :class="{cue:i===mode}" @click="mode=i;next()">{{modes[i]}}{{i?' · 6 秒':''}}</button></div>
          <template v-if="scene==='scan'">
            <div class="sweep" :class="{still:!playing}"></div>
            <button class="meter" :class="{still:!playing}" :style="{'--time':current[3]+'ms'}" @click="next()">{{gif?'录制动图 · 6 秒':'正在提取'}}　›</button>
          </template>
        </template>
        <template v-else>
          <b>{{done?'已保存到相册':'提取结果'}}</b>
          <div class="choices"><button v-for="pic in (done?selected:pics)" :key="pic" :disabled="done" :aria-pressed="selected.includes(pic)" aria-label="选择表情" @click="toggle(pic)">
            <img :src="pic" alt="提取的表情"><em v-if="gif">GIF</em><span v-if="!done&&selected.includes(pic)">✓</span>
          </button></div>
          <button v-if="!done" class="primary bottom" :class="{cue:scene==='save'}" :disabled="!selected.length" @click="go(frames.length-1)">保存到相册（{{selected.length}}）</button>
          <button v-else class="primary bottom" @click="start(mode)">再捞一次</button>
        </template>
      </div>
    </div>
  </div>
</section>
</template>
