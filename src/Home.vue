<script setup>
import { ref } from 'vue'
import { release } from './release.js'

const base = import.meta.env.BASE_URL
import Walkthrough from './Walkthrough.vue'
import './demo.css'
const demo = ref(null)
function play() {
  document.getElementById('demo').scrollIntoView()
  demo.value.start()
}
const faq = [
  ['什么手机可以用？','目前支持 Android 10 及以上的 ARM64 手机，暂未提供 iPhone 版。'],
  ['为什么需要悬浮窗和屏幕录制权限？','悬浮窗让你在聊天时直接打开捞图鸭，屏幕录制权限用于获取画面。请避开敏感信息，也可以只用相册提取。'],
  ['动图能和原图完全一样吗？','捞图鸭把屏幕上的动画录制并合成为 GIF。画面清晰度和流畅度会受到播放效果、录制时长和采集帧率的影响。'],
  ['没捞到表情怎么办？','让表情完整显示，避免被菜单或悬浮球遮挡。小图仍未识别时，可以到「我的」里调整提取尺寸，或改用相册截图。']
]
const dialog = ref(null), info = ref(null), status = ref('')
async function download(){
  if (!dialog.value.open) dialog.value.showModal()
  if (status.value === '正在获取版本…') return
  info.value = null
  status.value = '正在获取版本…'
  try {
    info.value = await release()
    status.value = info.value ? '' : '暂时没有可下载的正式版。'
  } catch { status.value = '暂时无法获取下载地址，请稍后重试。' }
}
</script>
<template>
  <div class="sun" id="top">
    <header class="wrap">
      <a class="logo" href="#top"><img :src="base+'duck.png'" alt="">捞图鸭</a>
      <nav><a href="#demo">使用教程</a><a href="#faq">常见问题</a></nav>
      <button class="dark mini" @click="download">下载安卓版</button>
    </header>
    <main class="wrap">
      <div class="copy">
        <h1>斗图遇到宝，<br>随手一捞。</h1>
        <p>聊天里的表情包，点一下悬浮球就能提取。<br>静图动图都能存，老截图也能翻出好表情。</p>
        <div class="actions">
          <button class="dark" @click="download">下载安卓版</button>
          <button class="watch" @click="play">看完整演示</button>
        </div>
      </div>
      <img class="poster" :src="base+'hero.png'" alt="叼着照片的捞图鸭和它捞到的猫咪、仓鼠、熊猫表情">
    </main>
  </div>
  <Walkthrough ref="demo"/>
  <section id="faq" class="wrap"><h2>常见问题</h2><div><details v-for="[q,a] in faq" :key="q"><summary>{{q}}</summary><p>{{a}}</p></details></div></section>
  <footer class="wrap"><a href="#top">捞图鸭 · 回到顶部</a><button @click="download">下载安卓版</button></footer>
  <dialog ref="dialog" aria-labelledby="title" @click.self="dialog.close()"><article>
    <button aria-label="关闭" class="close" @click="dialog.close()">×</button>
    <img :src="base+'duck.png'" alt=""><h3 id="title">捞图鸭安卓版</h3>
    <p>Android 10 及以上 · ARM64</p>
    <p v-if="status" role="status">{{status}}</p>
    <a v-if="info" class="dark" :href="info.href">下载 APK {{info.versionName}} {{info.size}}</a>
    <button v-else-if="status!=='正在获取版本…'" class="dark" @click="download">重新检查</button>
  </article></dialog>
</template>
