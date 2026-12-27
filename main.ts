import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', readFileSync('/input/' + readdirSync('/input')[0]).map((b) => b^32*((b&223)>64&(b&223)<91)));
