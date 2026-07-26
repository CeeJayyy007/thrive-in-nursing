import { go, toast, setTrack } from '../router.js'
import { S, resetState } from '../state.js'
import { PERSONAS } from '../data/personas.js'
import { showDash, renderPersonaBtns } from './dashboard.js'

let signupRole = "mentee"

export function startSignup(role){ go("s-signup"); pickRole(role) }

export function pickRole(role){
  signupRole = role
  setTrack(role)
  const a = document.getElementById("role-mentee")
  const b = document.getElementById("role-mentor")
  a.className = "role" + (role === "mentee" ? " sel-mentee" : "")
  b.className = "role" + (role === "mentor" ? " sel-mentor" : "")
}

export function fillDemo(){
  document.getElementById("su-name").value = signupRole === "mentee" ? "Maya Chen" : "Priya Raman"
  document.getElementById("su-email").value = signupRole === "mentee" ? "maya.chen@example.com" : "priya.raman@example.com"
  document.getElementById("su-pass").value = "demo1234"
  toast("Demo details filled in")
}

export function submitSignup(){
  if(signupRole === "mentee"){ go("s-onb-mentee") } else { go("s-onb-mentor") }
}

export function loginAs(key){
  S.persona = key
  setTrack(PERSONAS[key].track)
  go("s-app")
  renderPersonaBtns()
  showDash()
}

export function signOut(){ go("s-landing") }

export function resetDemo(){
  const p = S.persona
  resetState()
  S.persona = p
  toast("Demo reset")
  showDash()
}
