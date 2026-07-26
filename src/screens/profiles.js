import { S, byId } from '../state.js'
import { MENTORS } from '../data/mentors.js'
import { MENTEES } from '../data/mentees.js'

export function viewMentor(id){
  const m = byId(MENTORS, id)
  const already = S.requested.indexOf(id) > -1
  const c = document.getElementById("app-content")
  c.innerHTML = '<button class="linky" onclick="showDash()">&larr; Back to dashboard</button>'+
    '<div class="ucard" style="margin-top:18px;align-items:flex-start"><div class="av" style="background:var(--navy);width:64px;height:64px;font-size:1.1rem">'+m.init+'</div>'+
    '<div class="meta"><h3 style="font-size:1.5rem">'+m.name+"</h3>"+
    "<div class='sub'>"+m.years+" years · "+m.spec+" · available "+m.freq.toLowerCase()+"</div>"+
    '<div class="why">'+m.why+"</div>"+
    "<p style='font-size:.96rem;color:var(--pine-soft);margin:6px 0 16px'>"+m.blurb+"</p>"+
    '<div class="card-actions">'+
    (already ? '<span class="pill pending">Request already sent</span>' : '<button class="btn track" onclick="requestMentor(\''+m.id+'\')">Request mentorship</button>')+
    '</div></div></div>'
  window.scrollTo(0, 0)
}

export function viewMentee(id){
  const m = byId(MENTEES, id)
  const pending = S.priyaPending.indexOf(id) > -1
  const c = document.getElementById("app-content")
  c.innerHTML = '<button class="linky" onclick="showDash()">&larr; Back to dashboard</button>'+
    '<div class="ucard" style="margin-top:18px;align-items:flex-start"><div class="av" style="background:var(--rose-deep);width:64px;height:64px;font-size:1.1rem">'+m.init+'</div>'+
    '<div class="meta"><h3 style="font-size:1.5rem">'+m.name+"</h3>"+
    "<div class='sub'><span class='stage "+m.stage+"'>"+m.stageLabel+"</span> · "+m.spec+"</div>"+
    '<div class="goals" style="margin-top:10px">'+m.goals.map(function(g){ return '<span class="tag">'+g+"</span>" }).join("")+"</div>"+
    "<p style='font-size:.96rem;color:var(--pine-soft);margin:6px 0 16px'>"+m.note+"</p>"+
    '<div class="card-actions">'+(pending ? '<button class="btn olive" onclick="acceptMentee(\''+m.id+'\')">Accept request</button>' : '<span class="pill active">Connected</span>')+
    '</div></div></div>'
  window.scrollTo(0, 0)
}
