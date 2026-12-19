const api = import.meta.env.VITE_DUCK_API || '/emoji/duck/version'
function cohort() {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('')
  try {
    const saved = localStorage.getItem('duck-release')
    if (/^[a-f0-9]{32}$/.test(saved)) return saved
    localStorage.setItem('duck-release', id)
  } catch { /* 隐私模式下使用本次随机值 */ }
  return id
}

export async function release() {
  const res = await fetch(api + '/check?channel=release&version=1&cohort=' + cohort(), {
    cache: 'no-store', signal: AbortSignal.timeout(10000)
  })
  if (!res.ok) throw Error('check failed')
  const {code, data} = await res.json()
  if (code !== 200 || typeof data?.available !== 'boolean') throw Error('invalid response')
  if (!data.available) return null
  const ticket = data.downloadTicket
  let href
  if (/^[0-9]{1,18}-[0-9]{10}-[a-f0-9]{32}-[A-Za-z0-9_-]{43}$/.test(ticket)) {
    href = api + '/download/' + ticket
  } else {
    const url = new URL(data.url)
    if (url.protocol !== 'https:') throw Error('invalid url')
    href = url.href
  }
  return {href, versionName: data.versionName, size: data.bytes > 0 ? (data.bytes / 1048576).toFixed(1) + ' MB' : ''}
}
