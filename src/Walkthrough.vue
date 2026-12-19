<script setup>
import { computed, ref, onUnmounted } from 'vue'

const base = import.meta.env.BASE_URL
const duck = base + 'duck.png'
const modes = ['静图提取','动图提取','相册提取','背部双击']
const mode = ref(3)
const index = ref(0)
const playing = ref(false)
const selected = ref([])
const tap = computed(()=>mode.value===3)
const album = computed(() => mode.value === 2)
const gif = computed(() => mode.value === 1)
const pics = computed(() => (gif.value ? ['3617.gif','3644.gif'] : ['3493.jpg','3791.jpg','3461.jpg']).map(id => base+'cards/card'+id))
const frames = computed(() => [
  ...(tap.value ? [
    ['setup','设置背部双击功能','在「我的」中开启「背部双击」。可选择「静图提取」，如需录制动图则选择「动图提取」。'],
    ['home','返回首页并开启悬浮球','首次使用时，请按系统提示授予悬浮显示与屏幕采集权限。若已开启，可直接返回聊天界面。'],
    ['chat','轻敲手机背面两次','确保表情完整显示，用手指在机背上连续轻敲两次。悬浮球保持开启即可，无需点击。',4000]
  ] : album.value ? [
    ['home','进入相册提取','在捞图鸭首页选择「相册提取」，该路径无需开启悬浮球。'],
    ['album','选择一张聊天截图','选择包含目标表情的截图。表情显示越完整，识别准确度越高。']
  ] : [
    ['home','开启悬浮球','打开捞图鸭，点击「开启悬浮球」。首次使用时，请按系统提示授予悬浮显示与屏幕采集权限。'],
    ['permission','授予屏幕采集权限','首次使用时，请按系统提示允许采集屏幕。操作前建议先收起私人消息。'],
    ['chat','切换至聊天界面','将目标表情滚动至屏幕中央，点击屏幕边缘的悬浮球。'],
    ['menu','选择「'+modes[mode.value]+'」',gif.value?'此处以 6 秒录制为例。请让动图在此期间完整播放，并尽量避免滑动屏幕。':'选择「静图提取」，可一次识别并提取当前屏幕中的多张表情。']
  ]),
  ['scan',gif.value?'录制完整动画':'识别屏幕中的表情',gif.value?'录制倒计时结束后，系统将从录制画面中提取动画内容。':'系统正在识别并裁切画面中的表情，请稍候。',gif.value?6000:3000],
  ['pick',gif.value?'回看动图并选择':'选择需要保留的表情','点击即可选中，再次点击可取消。'+(gif.value?'请确认动作完整后再选择需要保存的内容。':'无需保存整张截图，也无需手动逐张裁剪。')],
  ['save','保存至手机相册','确认后点击「保存到相册」，即可在聊天时从相册中直接发送。'],
  ['done','提取完成','以上为已选中的表情。本网页仅用于展示操作流程，不会读取屏幕内容或写入您的相册。']
])
const current = computed(()=>frames.value[index.value])
const scene = computed(()=>current.value[0])
const done = computed(()=>scene.value==='done')
const elapsed = ref(0)
const duration = computed(() => current.value[3] || 3200)
const progress = computed(() => Math.min(1, elapsed.value / duration.value))
const empty = computed(() => ['pick','save'].includes(scene.value) && !selected.value.length)
let timer
function stop() {
  clearInterval(timer)
  playing.value = false
}
function resume() {
  if (playing.value || empty.value || done.value) return
  playing.value = true
  let last = performance.now()
  timer = setInterval(() => {
    const now = performance.now()
    if (!document.hidden) elapsed.value += Math.min(now - last, 200)
    last = now
    if (elapsed.value >= duration.value) go(index.value + 1, true)
  }, 50)
}
function go(i, play = false) {
  if (empty.value && i > index.value) return
  stop()
  elapsed.value = 0
  index.value = i
  if (i < frames.value.length - 3) selected.value = []
  else if (!selected.value.length) selected.value = pics.value.slice(0, gif.value ? 1 : 2)
  if (play) resume()
}
function start(i = 0, auto = true) {
  mode.value = i
  go(0, auto)
}
function toggle(pic) {
  stop()
  selected.value = selected.value.includes(pic) ? selected.value.filter(x => x !== pic) : [...selected.value, pic]
}
function next() { go(index.value + 1, playing.value) }
function pause() {
  if (done.value) start(mode.value)
  else if (playing.value) stop()
  else resume()
}
onUnmounted(stop)
defineExpose({start})
</script>
<template>
<section id="demo" class="wrap tutorial">
  <div class="script">
    <h2>使用教程</h2>
    <div class="tabs"><button v-for="(name,i) in modes" :key="name" :aria-pressed="mode===i" @click="start(i)">{{name}}</button></div>
    <div class="caption" aria-live="polite">
      <small>第 {{index+1}} 步 / 共 {{frames.length}} 步</small>
      <h3>{{current[1]}}</h3><p>{{current[2]}}</p>
    </div>
    <div class="track"><button v-for="(f,i) in frames" :key="f[0]" :disabled="empty && i>index" :class="{hit:i<index || done}" :style="{'--played': i===index ? progress*100+'%' : '0%'}" :aria-label="f[1]" @click="go(i)"></button></div>
    <div class="controls">
      <button class="dark" :disabled="empty" @click="pause">{{done?'重新播放':playing?'暂停演示':index?'继续播放':'播放演示'}}</button>
      <button :disabled="index===0" @click="go(index-1)">上一步</button>
      <button v-if="!done" :disabled="empty" @click="next">下一步</button>
    </div>
  </div>
  <div class="set">
    <div class="phone">
      <div class="status">10:24 <span>5G　▰</span></div>
      <div :key="scene" class="screen" :class="{running:playing}">
        <div v-if="scene==='setup'" class="tap-setup">
          <b>我的　›　背部双击</b><strong>双击背部时</strong>
          <button class="primary cue" @click="next()">静图提取　✓</button>
          <button class="primary alt" @click="start(1)">动图提取</button>
        </div>
        <template v-else-if="scene==='home'">
          <strong>捞图鸭</strong><img class="mascot" :src="duck" alt="">
          <button class="primary" :class="{cue:!album}" @click="tap?next():album?start(0):next()">开启悬浮球</button>
          <button class="primary alt" :class="{cue:album}" @click="album?next():start(2)">相册提取</button>
          <b>最近提取</b><div class="thumbs"><img v-for="pic in pics" :key="pic" :src="pic" alt=""></div>
        </template>
        <div v-else-if="scene==='permission'" class="permission">
          <div><b>允许捞图鸭采集屏幕？</b><p>屏幕上显示的内容将被录制，请注意保护个人隐私。</p>
          <button @click="go(0)">取消</button><button class="cue" @click="next">开始</button></div>
          <small>系统提示示意 · 本网页不会进行录屏</small>
        </div>
        <template v-else-if="scene==='album'">
          <b>最近项目</b><button class="shot cue" @click="next()">聊天截图<img v-for="pic in pics" :key="pic" :src="pic" alt=""></button>
        </template>
        <template v-else-if="['chat','menu','scan'].includes(scene)">
          <div class="conversation">
            <b>摸鱼搭子群（4）</b><span>这几张你肯定用得上</span>
            <div v-for="(pic,i) in pics" :key="pic" :class="{outline:scene==='scan'}"><img :src="pic" alt="聊天表情"><em v-if="scene==='scan'">0{{i+1}}</em></div>
          </div>
          <button v-if="tap && scene==='chat'" class="tap-cue" @click="next()">轻敲机背　× 2</button>
          <button v-if="scene!=='scan' && !tap" class="float" :class="{cue:scene==='chat'}" aria-label="打开悬浮球" @click="go(scene==='chat'?3:2)"><img :src="duck" alt=""></button>
          <div v-if="scene==='menu'" class="menu"><button v-for="i in [0,1]" :key="i" :class="{cue:i===mode}" @click="mode=i;next()">{{modes[i]}}{{i?' · 6 秒':''}}</button></div>
          <template v-if="scene==='scan'">
            <div class="sweep" :class="{still:!playing}"></div>
            <button class="meter" :class="{still:!playing}" :style="{'--filled':progress*100+'%'}"  @click="next()">{{gif?'正在录制动图 · 剩余 '+Math.ceil((duration-elapsed)/1000)+' 秒':'正在提取 '+Math.floor(progress*100)+'%'}}　›</button>
          </template>
        </template>
        <template v-else>
          <b>{{done?'已保存到相册':'提取结果'}}</b>
          <div class="choices" :class="scene"><button v-for="pic in (done?selected:pics)" :key="pic" :disabled="done" :aria-pressed="selected.includes(pic)" :aria-label="'选择第 '+(pics.indexOf(pic)+1)+' 张表情'" @click="toggle(pic)">
            <img :src="pic" alt="提取的表情"><em v-if="gif">GIF</em><span v-if="!done&&selected.includes(pic)">✓</span>
          </button></div>
          <p class="hint">{{done?'已选择 '+selected.length+' 张 · 演示完成':empty?'请至少选择一张表情':scene==='pick'?'点击图片可调整选择':'已选择 '+selected.length+' 张，确认后保存'}}</p>
          <button v-if="!done" class="primary bottom" :class="{cue:scene==='save'}" :disabled="!selected.length" @click="go(frames.length-1)">保存到相册（{{selected.length}}）</button>
          <button v-else class="primary bottom" @click="start(mode)">重新演示</button>
        </template>
      </div>
    </div>
  </div>
</section>
</template>
