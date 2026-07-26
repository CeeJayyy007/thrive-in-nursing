import { toast } from '../router.js'
import { S } from '../state.js'

export function openCheckin(){
  let h = '<button class="linky" onclick="showDash()">&larr; Back to dashboard</button>'+
    '<div class="card" style="max-width:560px;margin:22px auto 0;text-align:center">'+
    '<h2>Your monthly check-in</h2><p class="sub">How manageable has your workload felt this week?</p>'+
    '<div class="scale-labels"><span>Overwhelming</span><span>Very manageable</span></div>'+
    '<div class="scale" id="scale">'
  for(let i = 1; i <= 5; i++) h += '<button class="sbtn" onclick="pickRating(this,'+i+')">'+i+"</button>"
  h += '</div><div class="field" style="text-align:left"><label for="ci-note">Anything you want to add? (optional)</label>'+
    '<textarea id="ci-note" rows="3" placeholder="Only your mentor sees this."></textarea></div>'+
    '<div class="row-btn" style="justify-content:center"><button class="btn olive" id="ci-submit" onclick="submitCheckin()" disabled>Submit check-in</button></div></div>'
  document.getElementById("app-content").innerHTML = h
  window.scrollTo(0, 0)
}

export function pickRating(btn, v){
  document.getElementById("scale").querySelectorAll(".sbtn").forEach(function(b){ b.classList.remove("on") })
  btn.classList.add("on")
  S.lastRating = v
  document.getElementById("ci-submit").disabled = false
}

export function submitCheckin(){
  S.checkinDone["jordan"] = true
  const low = S.lastRating <= 2
  const msg = low
    ? "Thank you for being honest. A heavy stretch is not a personal failure, and your mentor will see this before your next conversation."
    : "Thanks for checking in. Tracking this month to month helps you and your mentor spot patterns early."
  const rec = low ? "Stress or burnout? Telling them apart" : "How leadership shapes whether nurses stay"
  document.getElementById("app-content").innerHTML =
    '<div class="card" style="max-width:560px;margin:22px auto 0;text-align:center">'+
    '<div style="width:56px;height:56px;border-radius:50%;background:var(--olive-tint);display:grid;place-items:center;margin:0 auto 16px">'+
    '<svg viewBox="0 0 24 24" width="26" height="26" fill="none"><path d="M5 13l4 4L19 7" stroke="#6E7F52" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
    '<h2>Check-in complete</h2><p class="sub" style="margin-bottom:20px">'+msg+"</p>"+
    '<div class="rcard" style="text-align:left"><div class="rt">Suggested reading</div><h3>'+rec+"</h3>"+
    '<p>Picked based on how this month has felt.</p>'+
    '<button class="btn ghost sm" onclick="openResources(\'app\')">Open resources</button></div>'+
    '<div class="row-btn" style="justify-content:center"><button class="btn primary" onclick="showDash()">Back to dashboard</button></div></div>'
  toast("Check-in submitted")
  window.scrollTo(0, 0)
}
