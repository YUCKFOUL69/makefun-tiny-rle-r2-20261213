n=require('fs'),[o]=n.globSync`/input/*`
n.writeFileSync(`/out${o.slice(3,-2)}out`,`${n.readFileSync(o)}`.replace(/^.*\n|(.)\1*/g,(q,c)=>c?q.length+c:''))