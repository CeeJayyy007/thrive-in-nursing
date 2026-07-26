import { S } from '../state.js'
import { AUTO_REPLIES, SUGGESTED_REPLIES } from '../data/threads.js'

export function openThread(key){
  S.activeThread = key
  const other = key === "jordan" ? "Nadia Hassan" : "Sam Rivera"
  const sub   = key === "jordan" ? "15 years · Mental health" : "New grad · 7 months · Paediatrics"
  const msgs = S.threads[key]
  let h = '<button class="linky" onclick="showDash()">&larr; Back to dashboard</button>'
  if(key === "jordan" && !S.checkinDone["jordan"]){
    h += '<div class="checkin-banner" style="margin-top:18px"><p><b>Your monthly check-in is ready.</b> It takes about thirty seconds.</p><button class="btn olive sm" onclick="openCheckin()">Start check-in</button></div>'
  }
  h += '<div class="thread" style="margin-top:18px"><div class="thread-head"><div class="av" style="width:40px;height:40px;background:'+(key === "jordan" ? "var(--navy)" : "var(--rose-deep)")+';border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:600;font-size:.85rem">'+
    (key === "jordan" ? "NH" : "SR")+'</div><div><h3 style="font-size:1.05rem">'+other+'</h3><div class="sub" style="font-size:.82rem;color:var(--pine-soft)">'+sub+'</div></div></div>'
  h += '<div class="msgs" id="msgs">'
  msgs.forEach(function(m){ h += '<div class="msg '+(m.me ? "me" : "them")+'"><span class="who">'+m.who+"</span>"+m.text+"</div>" })
  h += '</div><div class="replies"><p>SUGGESTED REPLIES</p><div class="chips">'
  SUGGESTED_REPLIES[key].forEach(function(o){ h += '<button class="chip" onclick="sendReply(this,\''+key+'\')">'+o+"</button>" })
  h += '</div></div></div>'
  document.getElementById("app-content").innerHTML = h
  window.scrollTo(0, 0)
}

export function sendReply(btn, key){
  S.threads[key].push({who:"You", me:true, text:btn.textContent})
  openThread(key)
  const box = document.getElementById("msgs")
  box.scrollTop = box.scrollHeight
  setTimeout(function(){
    if(S.activeThread !== key) return
    S.threads[key].push({who: key === "jordan" ? "Nadia Hassan" : "Sam Rivera", me:false, text:AUTO_REPLIES[key]})
    openThread(key)
    const b = document.getElementById("msgs")
    if(b) b.scrollTop = b.scrollHeight
  }, 1200)
}
