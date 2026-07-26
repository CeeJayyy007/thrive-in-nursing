import { THREADS } from './data/threads.js'

export function freshState(){
  return {
    persona:null,
    requested:[],        // mentee: mentor ids requested
    priyaPending:["maya","leah"],
    priyaMentees:[],
    davidMentees:["sam","tomas"],
    checkinDone:{},
    threads:JSON.parse(JSON.stringify(THREADS)),
    activeThread:null,
    lastRating:null
  }
}

/* Single mutable store. Reset in place rather than reassigned so every
   module keeps pointing at the same object. */
export const S = freshState()

export function resetState(){
  const fresh = freshState()
  for(const k of Object.keys(S)) delete S[k]
  Object.assign(S, fresh)
}

export function byId(arr, id){
  for(let i = 0; i < arr.length; i++){ if(arr[i].id === id) return arr[i] }
  return null
}
