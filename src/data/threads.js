export const THREADS = {
  jordan: [
    {who:"Nadia Hassan", me:false, text:"Hi Jordan, how did the run of nights go last week?"},
    {who:"You", me:true, text:"Rough, honestly. Four in a row and I was short with a patient's family on the last one. Still thinking about it."},
    {who:"Nadia Hassan", me:false, text:"That you're still thinking about it tells me a lot about the nurse you are. Can I ask, were you getting proper breaks on those shifts?"}
  ],
  david_sam: [
    {who:"Sam Rivera", me:false, text:"Hi David, quick one. I froze a bit during a family conversation yesterday and I keep replaying it."},
    {who:"You", me:true, text:"That happens to all of us, and it usually means you cared about getting it right. What part is sticking with you?"},
    {who:"Sam Rivera", me:false, text:"That I didn't have an answer ready. I felt like I should have known what to say."}
  ]
}

/* Canned mentor/mentee response after a suggested reply is sent. */
export const AUTO_REPLIES = {
  jordan:"That sounds exhausting, and it is not just you. Short staffing is the most common thing mentees raise with me. Shall we set one small boundary to try this week?",
  david_sam:"Thank you. That helps more than you know. Can we talk it through on Thursday?"
}

/* Suggested reply chips offered at the bottom of each thread. */
export const SUGGESTED_REPLIES = {
  jordan:["Not really, we were short staffed all week.","I think I need to talk about boundaries.","Thanks for checking in. It helped."],
  david_sam:["Nobody has the perfect answer ready.","Want to talk through what you could say next time?","You handled it better than you think."]
}
