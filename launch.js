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
