import{readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';let f=d('/input')[0];w('/output/'+f.slice(0,-2)+'out',r('/input/'+f).map(b=>b^32*((b|32)>96&(b|32)<123)))
