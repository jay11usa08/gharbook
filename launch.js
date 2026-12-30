window.addEventListener('beforeinstallprompt',function(event){
  event.preventDefault()
  window.gharInstall=event
})
window.addEventListener('appinstalled',function(){
  window.gharInstalled=true
  window.gharInstall=null
})
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./ghar-worker.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})
}

// Some Android launches use a wide desktop viewport on a narrow phone.
function fitGharBook(){
  const width = window.innerWidth
  const tall = innerHeight >= width * 1.48
  const phone = navigator.maxTouchPoints > 0 || matchMedia('(display-mode: standalone)').matches || width === 980
  const root = document.documentElement
  if(width >= 560 && width <= 1200 && phone && (tall || (root.hasAttribute('data-phone') && width === Number(root.dataset.phone) && innerHeight > width * .68))){
    root.dataset.phone = width
    root.style.setProperty('--phone-scale',width / 400)
  } else {
    root.removeAttribute('data-phone')
    root.style.removeProperty('--phone-scale')
  }
}
fitGharBook()
window.addEventListener('resize',fitGharBook)
