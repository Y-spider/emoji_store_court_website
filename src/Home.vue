<script setup>
import { ref } from 'vue'
import { release } from './release.js'

const base = import.meta.env.BASE_URL
import Walkthrough from './Walkthrough.vue'
import './demo.css'
const film = ref(null)
const player = ref(null)
const soundOn = ref(false)
function watchFilm(){
  film.value.showModal()
  soundOn.value = false
  player.value.muted = true
  player.value.play().catch(()=>{})
}
function toggleSound(){
  soundOn.value = !soundOn.value
  player.value.muted = !soundOn.value
}
const feature = ref(0)
const features = [
  ['背部双击快捷操作','背部双击','支持将背部双击设置为「静图提取」或「动图提取」。在悬浮球已开启的情况下，轻敲手机背面两次，即可按预设模式发起提取。',['3617.gif','3791.jpg','3461.jpg']],
  ['同屏表情识别与多选','静图提取','通过悬浮球进入「静图提取」模式，系统自动识别当前屏幕中的表情元素并逐一列出。可勾选需要保留的表情，批量保存至手机相册。',['3493.jpg','3791.jpg','3461.jpg']],
  ['屏幕动画录制与合成','动图提取','进入「动图提取」模式后，系统对屏幕画面进行录制并合成为 GIF 动图。录制结束后支持回放预览并选取起始帧，录制时长可按需调整。',['3617.gif','3644.gif','4199.gif']],
  ['本地相册与截图处理','相册提取','从相册中选择截图或录屏文件，系统自动识别并裁切其中的表情元素，无需手动框选或逐张裁剪。',['3913.jpg','4338.jpg','4348.jpg']],
  ['画质增强与分辨率提升','画质修复','支持对静图与动图进行画质修复与放大处理，保存前可对照原图查看处理效果。',['3472.jpg','3509.jpg','3301.jpg']],
  ['表情相似内容检索','找相似','绑定「表情便利店」账号后，可基于所选表情检索相似内容；动图以首帧画面作为检索依据。',['4216.gif','3870.jpg','2184.jpg']]
]
const demo = ref(null)
function play(i) {
  document.getElementById('demo').scrollIntoView()
  demo.value.start(i)
}
const faq = [
  ['背部双击没有响应怎么办？','请确认悬浮球功能已开启，并前往「我的」→「背部双击」查看触发记录。可将「敲击力度」数值调低，以提高识别灵敏度。'],
  ['积分与会员权益如何同步？','在「我的」中绑定微信小程序「表情便利店」账号，绑定完成后，两端账号的积分与会员权益即可互通。'],
  ['哪些功能需要联网？','屏幕提取、相册提取与画质修复均在手机本地完成。使用「找相似」时会发送所选表情的单张预览图；账号绑定、权益同步、下载及版本检查需要联网。'],
  ['支持哪些设备？','目前支持 Android 10 及以上版本的 ARM64 设备，暂未提供 iOS 版本。'],
  ['为什么需要悬浮窗与屏幕录制权限？','悬浮窗用于在聊天界面中快速唤起提取功能，屏幕录制权限用于采集屏幕画面。使用过程中请注意保护个人隐私，也可改用相册提取功能。'],
  ['动图能否与原图完全一致？','动图由屏幕录制画面合成为 GIF。实际清晰度与流畅度受原图播放效果、录制时长及采集帧率等因素影响。'],
  ['未识别到表情如何处理？','请确保表情完整显示，避免被菜单或悬浮球遮挡。若小尺寸表情仍未识别，可在「我的」中调整提取尺寸，或改用相册截图方式处理。']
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
      <nav><a href="#demo" @click.prevent="play(3)">背部双击</a><a href="#features">功能</a><a href="#platforms">适用场景</a><a href="#demo">使用教程</a><a href="#faq">常见问题</a></nav>
      <button class="dark mini" @click="download">下载安卓版</button>
    </header>
    <main class="wrap">
      <div class="copy">
        <h1>背部双击，<br>高效提取表情。</h1>
        <p>在「我的」中完成背部双击设置并开启悬浮球。<br>此后遇到喜欢的表情，轻敲手机背面两次，即可提取静图或录制动图。</p>
        <div class="actions">
          <button class="dark" @click="download">下载安卓版</button>
          <button class="watch" @click="watchFilm"><span aria-hidden="true">▶</span> 看 90 秒演示</button>
        </div>
      </div>
      <video class="poster" muted autoplay loop playsinline :poster="base+'hero.png'" :src="base+'loop.mp4'" aria-label="操作示意，轻敲手机背面两下提取表情"></video>
    </main>
  </div>
  <section id="features">
    <div class="wrap">
      <h2>核心功能</h2>
      <div class="tools"><button v-for="(item,i) in features" :key="item[1]" :aria-pressed="feature===i" @click="feature=i">{{item[1]}}</button></div>
      <div class="showcase" aria-live="polite">
        <div><h3>{{features[feature][0]}}</h3><p>{{features[feature][2]}}</p>
          <button v-if="feature<4" @click="play(feature===0?3:feature-1)">查看操作演示 →</button>
          <a v-else href="#faq">查看使用说明 →</a>
        </div>
        <div class="prints" :key="feature"><img v-for="id in features[feature][3]" :key="id" :src="base+'cards/card'+id" alt="" loading="lazy"></div>
      </div>
    </div>
  </section>
  <section class="wrap scenes" id="platforms">
    <div><h2>适用场景</h2><p>支持主流社交、图文与短视频平台。请确保目标表情完整显示，避免被界面元素遮挡。</p></div>
    <dl>
      <dt>微信 / QQ</dt><dd>在聊天记录中定位到目标表情，保持画面停留，轻敲手机背面两次即可提取。请将背部双击预设为「静图提取」。</dd>
      <dt>微博</dt><dd>在正文图片或评论区中定位表情图片，暂停加载后发起提取；亦可通过保存的本地图片完成提取。</dd>
      <dt>小红书</dt><dd>打开图文笔记并切换至目标页面，收起评论区后发起提取；也可通过相册中的截图完成提取。</dd>
      <dt>抖音 / 快手</dt><dd>图文作品支持逐页提取；视频画面中的表情可先暂停播放，再使用静图提取功能获取。</dd>
      <dt>B 站 / 视频号</dt><dd>弹幕与视频画面中的表情可先暂停播放，再发起静图提取；动态表情建议使用动图提取功能。</dd>
      <dt>钉钉 / 飞书 / 企微</dt><dd>工作群中的表情消息支持静图提取，可在保持消息完整显示时直接采集。</dd>
      <dt>知乎 / 豆瓣 / 微博超话</dt><dd>长文与话题页中的表情图支持提取，建议先收起侧边栏以避免遮挡。</dd>
      <dt>浏览器 / 任意应用</dt><dd>通过「相册提取」处理已保存的截图或录屏文件，适用于所有支持截图保存的场景。</dd>
    </dl>
    <small>可提取范围取决于设备与页面的屏幕录制权限。使用过程中请尊重他人隐私及作品授权。</small>
  </section>
  <Walkthrough ref="demo"/>
  <dialog class="film" ref="film" aria-label="捞图鸭操作演示" @close="player.pause()" @click.self="film.close()">
    <div><strong>捞图鸭 · 操作示意 · 90 秒</strong><button class="sound" :aria-pressed="soundOn" @click="toggleSound">{{ soundOn ? '关闭声音' : '开启声音' }}</button><button aria-label="关闭视频" @click="film.close()">×</button></div>
    <video ref="player" controls muted playsinline preload="none" :poster="base+'cover.jpg'" :src="base+'promo.mp4'" @volumechange="soundOn = !player.muted"></video>
  </dialog>
  <section id="faq" class="wrap"><h2>常见问题</h2><div><details v-for="[q,a] in faq" :key="q"><summary>{{q}}</summary><p>{{a}}</p></details></div></section>
  <footer class="wrap"><a href="#top">捞图鸭 · 返回顶部</a><button @click="download">下载安卓版</button></footer>
  <dialog ref="dialog" aria-labelledby="title" @click.self="dialog.close()"><article>
    <button aria-label="关闭" class="close" @click="dialog.close()">×</button>
    <img :src="base+'duck.png'" alt=""><h3 id="title">捞图鸭安卓版</h3>
    <p>Android 10 及以上 · ARM64</p>
    <p v-if="status" role="status">{{status}}</p>
    <a v-if="info" class="dark" :href="info.href">下载 APK {{info.versionName}} {{info.size}}</a>
    <button v-else-if="status!=='正在获取版本…'" class="dark" @click="download">重新检查</button>
  </article></dialog>
</template>
