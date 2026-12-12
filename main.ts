g=require('fs'),[i]=g.globSync`/input/*`
g.writeFileSync(`/out${i.slice(3,-2)}out`,`${g.readFileSync(i)}`.replace(/^.*\n|(.)\1*/g,(q,c)=>c?q.length+c:''))