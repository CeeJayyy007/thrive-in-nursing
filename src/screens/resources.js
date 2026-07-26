import { go } from '../router.js'
import { RESOURCES, RESOURCE_CATEGORIES } from '../data/resources.js'

let resFilter = "All"
let RES_FROM = "landing"

export function openResources(from){
  RES_FROM = from || "landing"
  const back = document.getElementById("res-back")
  back.textContent = RES_FROM === "app" ? "Back to dashboard" : "Back to home"
  back.setAttribute("onclick", "goBack()")
  renderResources()
  go("s-resources")
}

export function renderResources(){
  document.getElementById("res-filters").innerHTML = RESOURCE_CATEGORIES.map(function(c){
    return '<button class="chip'+(resFilter === c ? " on" : "")+'" onclick="setResFilter(\''+c+'\')">'+c+"</button>"
  }).join("")
  const list = resFilter === "All" ? RESOURCES : RESOURCES.filter(function(r){ return r.cat === resFilter })
  document.getElementById("res-grid").innerHTML = list.map(function(r){
    return '<div class="rcard"><div class="rt">'+r.cat+'</div><h3>'+r.title+"</h3><p>"+r.body+"</p><cite>"+r.cite+"</cite></div>"
  }).join("")
}

export function setResFilter(c){ resFilter = c; renderResources() }
