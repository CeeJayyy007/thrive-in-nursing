import { toast } from '../router.js'
import { loginAs } from './auth.js'

export function single(btn, groupId){
  document.getElementById(groupId).querySelectorAll(".chip").forEach(function(c){ c.classList.remove("on") })
  btn.classList.add("on")
}

export function multi(btn){ btn.classList.toggle("on") }

export function obStep(prefix, n){
  for(let i = 1; i <= 3; i++){
    document.getElementById(prefix+"-"+i).classList.toggle("active", i === n)
    document.getElementById(prefix+"-d"+i).classList.toggle("on", i <= n)
  }
}

export function finishOnboarding(track){
  if(track === "mentee"){
    toast("Finding mentors who fit your goals…")
    setTimeout(function(){ loginAs("maya") }, 900)
  } else {
    toast("Setting up your mentor profile…")
    setTimeout(function(){ loginAs("priya") }, 900)
  }
}
