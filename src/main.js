/* Thrive In Nursing — entry point.
   Order matters: tokens define the custom properties every other sheet reads,
   and responsive.css must load last so its media queries win the cascade. */
import './styles/tokens.css'
import './styles/base.css'
import './styles/landing.css'
import './styles/auth.css'
import './styles/app.css'
import './styles/resources.css'
import './styles/responsive.css'

import { go, goBack, toast, setTrack } from './router.js'
import { startSignup, pickRole, fillDemo, submitSignup, loginAs, signOut, resetDemo } from './screens/auth.js'
import { single, multi, obStep, finishOnboarding } from './screens/onboarding.js'
import { showDash, switchPersona, renderPersonaBtns, requestMentor, acceptMentee, deferMentee, logCheckin } from './screens/dashboard.js'
import { viewMentor, viewMentee } from './screens/profiles.js'
import { openThread, sendReply } from './screens/thread.js'
import { openCheckin, pickRating, submitCheckin } from './screens/checkin.js'
import { openResources, renderResources, setResFilter } from './screens/resources.js'
import { setJoinRole } from './screens/join.js'

/* ---------------- GLOBAL BRIDGE ----------------
   The markup and the generated HTML strings both use inline `onclick`
   attributes, which resolve identifiers against `window`. ES modules are
   scoped, so every handler named in an attribute has to be republished here
   or the button silently does nothing. Add to this list whenever you add a
   new `onclick=` handler. */
Object.assign(window, {
  go, goBack, toast, setTrack,
  startSignup, pickRole, fillDemo, submitSignup, loginAs, signOut, resetDemo,
  single, multi, obStep, finishOnboarding,
  showDash, switchPersona, renderPersonaBtns,
  requestMentor, acceptMentee, deferMentee, logCheckin,
  viewMentor, viewMentee,
  openThread, sendReply,
  openCheckin, pickRating, submitCheckin,
  openResources, renderResources, setResFilter,
  setJoinRole,
})

/* `onclick="startSignup(joinRole)"` on the landing CTA reads this off window. */
window.joinRole = "mentee"

/* ---------------- REVEAL ON SCROLL ---------------- */
const io = new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target) }
  })
}, {threshold:.15})
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el) })
