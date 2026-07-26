import { setTrack } from '../router.js'

const JOIN = {
  mentee:{title:"Your early years, with someone beside you.",
    text:"Get matched with an experienced nurse who can help you build confidence, navigate the hard days, and remember why you started.",
    btn:"Join as a mentee"},
  mentor:{title:"Be the nurse you needed when you started.",
    text:"Share your experience with a new graduate or early career nurse. A little guidance goes a long way toward keeping good nurses in the profession.",
    btn:"Join as a mentor"}
}

export function setJoinRole(r){
  // The landing CTA is `onclick="startSignup(joinRole)"`, which resolves the
  // identifier off `window` — so this has to stay a global, not a module local.
  window.joinRole = r
  setTrack(r)
  const j = JOIN[r]
  document.getElementById("join-title").textContent = j.title
  document.getElementById("join-text").textContent = j.text
  document.getElementById("join-btn").textContent = j.btn
  const a = document.getElementById("tab-mentee")
  const b = document.getElementById("tab-mentor")
  a.classList.toggle("on", r === "mentee")
  b.classList.toggle("on", r === "mentor")
  a.setAttribute("aria-selected", r === "mentee")
  b.setAttribute("aria-selected", r === "mentor")
}
