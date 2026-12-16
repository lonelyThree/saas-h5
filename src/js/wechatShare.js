// 获取微信配置签名
const getWxConfig = async (vm, url) => {
  try {
    const { data } = await vm.$axios.get(vm.$config.domain + 'User/GetTicketSign?url=' + encodeURIComponent(url))
    return data.data
  } catch (error) {
    console.error('获取微信签名失败', error)
    throw error
  }
}

const readyMap = new Map()
let latestReadyPromise = null

function applyShareConfig(options) {
  wx.hideMenuItems({
    menuList: ['menuItem:copyUrl', 'menuItem:originPage', 'menuItem:openWithQQBrowser',
      'menuItem:openWithSafari', 'menuItem:share:email', 'menuItem:share:brand'
    ]
  })
  wx.updateAppMessageShareData({
    title: options.title,
    desc: options.desc,
    link: options.link,
    imgUrl: options.imgUrl,
    success: options.success || (() => {}),
    fail: options.fail || (() => {})
  })
  wx.updateTimelineShareData({
    title: options.title,
    link: options.link,
    imgUrl: options.imgUrl,
    success: options.success || (() => {}),
    fail: options.fail || (() => {})
  })
}

// 初始化微信配置，返回 wx.ready 后的 Promise；同一 URL 复用同一个 Promise
export const initWechatShare = (vm, currentUrl) => {
  if (readyMap.has(currentUrl)) {
    latestReadyPromise = readyMap.get(currentUrl)
    return latestReadyPromise
  }

  const promise = new Promise((resolve, reject) => {
    getWxConfig(vm, currentUrl).then(config => {
      wx.config({
        debug: false,
        appId: config.appId,
        timestamp: config.timestamp,
        nonceStr: config.nonceStr,
        signature: config.signature,
        jsApiList: [
          'updateAppMessageShareData',
          'updateTimelineShareData',
          'hideMenuItems'
        ]
      })

      let done = false
      wx.ready(() => {
        if (done) {
          return
        }
        done = true
        resolve()
      })
      wx.error(error => {
        if (done) {
          return
        }
        done = true
        readyMap.delete(currentUrl)
        reject(error)
      })
      setTimeout(() => {
        if (done) {
          return
        }
        done = true
        readyMap.delete(currentUrl)
        reject(new Error('微信 SDK 初始化超时'))
      }, 8000)
    }).catch(error => {
      readyMap.delete(currentUrl)
      reject(error)
    })
  })

  readyMap.set(currentUrl, promise)
  latestReadyPromise = promise
  return promise
}

// 设置分享内容；SDK 未 ready 时先缓存，ready 后自动应用
export const setShareConfig = (options) => {
  if (latestReadyPromise) {
    latestReadyPromise.then(() => applyShareConfig(options)).catch(() => {})
  } else {
    wx.ready(() => applyShareConfig(options))
  }
}
