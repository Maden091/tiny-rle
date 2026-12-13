import{globSync as g,readFileSync as r,writeFileSync as w}from'fs';g('/input/*').map(f=>w(f.replace(/in/g,'out'),(''+r(f)).replace(/\d+\s|(\w)\1*/g,(m,c)=>c?m.length+c:'')))
