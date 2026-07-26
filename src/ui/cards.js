import { RESOURCES } from '../data/resources.js'

export function connCard(init, name, sub, pills, actions){
  return '<div class="ucard"><div class="av" style="background:var(--navy)">'+init+'</div><div class="meta">'+
    "<h3>"+name+"</h3><div class='sub'>"+sub+"</div><div style='margin-bottom:10px'>"+pills+"</div>"+
    '<div class="card-actions">'+actions+"</div></div></div>"
}

export function miniRes(titles){
  let h = '<div class="rgrid">'
  titles.forEach(function(t){
    const r = RESOURCES.filter(function(x){ return x.title === t })[0]
    h += '<div class="rcard"><div class="rt">'+r.cat+'</div><h3>'+r.title+"</h3><p>"+r.body+"</p>"+
         '<button class="btn ghost sm" onclick="openResources(\'app\')">Read more</button></div>'
  })
  return h + "</div>"
}
