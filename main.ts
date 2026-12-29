require('fs').writeFileSync(('/input/'+require('fs').readdirSync('/input')).replace(/in/g,'out'),
require('fs').readFileSync('/input/'+require('fs').readdirSync('/input'),
'utf8').replace(/([^\n])([^\n])/gu,'$2$1'));