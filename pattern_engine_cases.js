function detectTutorialSequence(seq){
 const tail=seq.slice(-5), last4=seq.slice(-4);
 if(last4.length===4 && last4.join("")==="MMMH")
  return {tag:"BREAKOUT",status:"WATCH",note:"Three misses followed by a hit in the selected group/category."};
 if(tail.length===5 && (tail.join("")==="HHHMH"||tail.join("")==="MMMHM"))
  return {tag:"FALSE BREAK / RE-CLOSE",status:"WATCH",note:"A three-outcome run, one interruption, then a return."};
 if(tail.length===5 && (tail.join("")==="HHMHH"||tail.join("")==="MMHMM"))
  return {tag:"ONE-CUT REPEAT",status:"WATCH",note:"A pair is interrupted once, then the pair repeats."};
 if(last4.length===4 && last4[0]!==last4[1]&&last4[1]!==last4[2]&&last4[2]!==last4[3])
  return {tag:"ALTERNATING COMBO",status:"WATCH",note:"Four alternating hit/miss observations."};
 if(seq.length>=3 && seq.slice(-3).every(x=>x===seq[seq.length-1]))
  return {tag:"REPEATING RUN",status:"WATCH",note:"The latest three outcomes match."};
 return {tag:"NO CLEAR PATTERN",status:"WAIT",note:"No defined sequence matched in the available sample."};
}


const tests=[
 ["MMMH","BREAKOUT"],
 ["HHHMH","FALSE BREAK / RE-CLOSE"],
 ["HHMHH","ONE-CUT REPEAT"],
 ["HMHM","ALTERNATING COMBO"],
 ["HHH","REPEATING RUN"],
 ["MHM","NO CLEAR PATTERN"]
];
for(const [s,want] of tests){
 const got=detectTutorialSequence(s.split("")).tag;
 if(got!==want) throw new Error(s+": expected "+want+", got "+got);
}
console.log("passed",tests.length,"sequence tests");
