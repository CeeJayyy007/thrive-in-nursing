let CURRENT = "s-landing"
const HIST = []

export function go(id, push){
  if(push !== false && CURRENT && CURRENT !== id) HIST.push(CURRENT)
  CURRENT = id
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.remove("active") })
  document.getElementById(id).classList.add("active")
  window.scrollTo(0, 0)
}

export function goBack(){
  const prev = HIST.pop()
  go(prev || "s-landing", false)
}

export function toast(msg){
  const t = document.getElementById("toast")
  t.textContent = msg
  t.classList.add("show")
  clearTimeout(t._h)
  t._h = setTimeout(function(){ t.classList.remove("show") }, 2600)
}

export function setTrack(tr){ document.body.setAttribute("data-track", tr) }
