import { go, toast, setTrack } from '../router.js'
import { S, byId } from '../state.js'
import { MENTORS } from '../data/mentors.js'
import { MENTEES } from '../data/mentees.js'
import { PERSONAS, PERSONA_KEYS } from '../data/personas.js'
import { connCard, miniRes } from '../ui/cards.js'

export function renderPersonaBtns(){
  let h = ""
  PERSONA_KEYS.forEach(function(k){
    h += '<button class="pbtn'+(S.persona === k ? " on" : "")+'" onclick="switchPersona(\''+k+'\')">'+PERSONAS[k].name.split(" ")[0]+"</button>"
  })
  document.getElementById("persona-btns").innerHTML = h
}

export function switchPersona(k){
  S.persona = k
  setTrack(PERSONAS[k].track)
  renderPersonaBtns()
  showDash()
}

export function showDash(){
  go("s-app")
  const p = PERSONAS[S.persona]
  document.getElementById("app-avatar").textContent = p.init
  renderPersonaBtns()
  const c = document.getElementById("app-content")
  c.innerHTML = p.track === "mentee" ? menteeDash(p) : mentorDash(p)
}

/* ----- mentee dashboard ----- */
function menteeDash(p){
  let h = '<div class="page-head"><h1>Hi '+p.name.split(" ")[0]+'</h1><p>'+p.stageLabel+" · "+p.spec+'</p></div>'

  if(S.persona === "jordan"){
    const m = byId(MENTORS, "nadia")
    h += '<div class="sec-title">Your mentor</div><div class="list">'
    h += connCard(m.init, m.name, m.years+" years · "+m.spec,
      '<span class="pill active">Active connection</span> <span class="pill pending">Next check-in: 2 Aug</span>',
      '<button class="btn track sm" onclick="openThread(\'jordan\')">Open messages</button><button class="btn ghost sm" onclick="openCheckin()">Wellness check-in</button>')
    h += '</div>'
    h += '<div class="sec-title">Suggested reading</div>'+miniRes(["Stress or burnout? Telling them apart","How leadership shapes whether nurses stay"])
    return h
  }

  // Maya, new member
  const pend = S.requested.length
  if(pend){
    h += '<div class="sec-title">Pending requests</div><div class="list">'
    S.requested.forEach(function(id){
      const m = byId(MENTORS, id)
      h += connCard(m.init, m.name, m.years+" years · "+m.spec, '<span class="pill pending">Request sent</span>',
        '<span style="font-size:.86rem;color:var(--pine-soft)">'+m.name.split(" ")[0]+" usually replies within a day.</span>")
    })
    h += '</div>'
  }
  h += '<div class="sec-title">Suggested mentors for you</div><div class="list">'
  ;["priya","amara","nadia"].forEach(function(id){
    if(S.requested.indexOf(id) > -1) return
    const m = byId(MENTORS, id)
    h += '<div class="ucard"><div class="av" style="background:var(--navy)">'+m.init+'</div><div class="meta">'+
       "<h3>"+m.name+"</h3><div class='sub'>"+m.years+" years · "+m.spec+" · "+m.freq+"</div>"+
       '<div class="why">'+m.why+"</div>"+
       '<div class="card-actions"><button class="btn track sm" onclick="viewMentor(\''+m.id+'\')">View profile</button>'+
       '<button class="btn ghost sm" onclick="requestMentor(\''+m.id+'\')">Request mentorship</button></div></div></div>'
  })
  h += '</div>'
  if(S.requested.length && S.requested.length >= 3) h += '<div class="empty">You have requested all your suggested mentors. New matches appear weekly.</div>'
  return h
}

/* ----- mentor dashboard ----- */
function mentorDash(p){
  let h = '<div class="page-head"><h1>Hi '+p.name.split(" ")[0]+'</h1><p>'+p.years+" years · "+p.spec+' · mentor</p></div>'

  if(S.persona === "david"){
    h += '<div class="sec-title">Your mentees</div><div class="list">'
    S.davidMentees.forEach(function(id){
      const m = byId(MENTEES, id)
      const due = id === "sam" && !S.checkinDone["sam"]
      h += '<div class="ucard"><div class="av" style="background:var(--rose-deep)">'+m.init+'</div><div class="meta">'+
        "<h3>"+m.name+"</h3><div class='sub'><span class='stage "+m.stage+"'>"+m.stageLabel+"</span> · "+m.spec+"</div>"+
        '<div style="margin-bottom:10px">'+(due ? '<span class="pill due">Check-in due</span>' : '<span class="pill active">Up to date</span>')+
        ' <span class="trend" style="display:inline-flex;margin-left:8px" title="Recent wellness ratings"><span class="tdot lo"></span><span class="tdot mid"></span><span class="tdot mid"></span></span></div>'+
        '<div class="card-actions">'+
        (id === "sam" ? '<button class="btn track sm" onclick="openThread(\'david_sam\')">Open messages</button>' : '')+
        '<button class="btn ghost sm" onclick="viewMentee(\''+m.id+'\')">View profile</button>'+
        (due ? '<button class="btn olive sm" onclick="logCheckin(\'sam\')">Log check-in</button>' : '')+
        "</div></div></div>"
    })
    h += '</div>'
    return h
  }

  // Priya, new mentor
  h += '<div class="sec-title">Incoming requests</div>'
  if(S.priyaPending.length){
    h += '<div class="list">'
    S.priyaPending.forEach(function(id){
      const m = byId(MENTEES, id)
      h += '<div class="ucard"><div class="av" style="background:var(--rose-deep)">'+m.init+'</div><div class="meta">'+
        "<h3>"+m.name+"</h3><div class='sub'><span class='stage "+m.stage+"'>"+m.stageLabel+"</span> · "+m.spec+"</div>"+
        '<div class="goals">'+m.goals.map(function(g){ return '<span class="tag">'+g+"</span>" }).join("")+"</div>"+
        "<p style='font-size:.9rem;color:var(--pine-soft);margin-bottom:12px'>"+m.note+"</p>"+
        '<div class="card-actions"><button class="btn olive sm" onclick="acceptMentee(\''+m.id+'\')">Accept</button>'+
        '<button class="btn ghost sm" onclick="viewMentee(\''+m.id+'\')">View profile</button>'+
        '<button class="linky" onclick="deferMentee(\''+m.id+'\')">Not right now</button></div></div></div>'
    })
    h += '</div>'
  } else {
    h += '<div class="empty">No pending requests. We will let you know when a mentee is looking for someone like you.</div>'
  }
  h += '<div class="sec-title">Your mentees</div>'
  if(S.priyaMentees.length){
    h += '<div class="list">'
    S.priyaMentees.forEach(function(id){
      const m = byId(MENTEES, id)
      h += connCard(m.init, m.name, m.stageLabel+" · "+m.spec, '<span class="pill active">New connection</span>',
        '<span style="font-size:.86rem;color:var(--pine-soft)">Say hello to get started. First messages matter.</span>')
    })
    h += '</div>'
  } else {
    h += '<div class="empty">Accept a request and your mentees will appear here.</div>'
  }
  return h
}

/* ----- actions ----- */
export function requestMentor(id){
  if(S.requested.indexOf(id) === -1) S.requested.push(id)
  toast("Request sent, you will hear back soon")
  showDash()
}

export function acceptMentee(id){
  S.priyaPending = S.priyaPending.filter(function(x){ return x !== id })
  if(S.priyaMentees.indexOf(id) === -1) S.priyaMentees.push(id)
  toast("Connection accepted")
  showDash()
}

export function deferMentee(id){
  S.priyaPending = S.priyaPending.filter(function(x){ return x !== id })
  toast("Request declined for now")
  showDash()
}

export function logCheckin(id){
  S.checkinDone[id] = true
  toast("Check-in logged")
  showDash()
}
