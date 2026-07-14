let email = 'silva.eduardo@gmail.com';

let usuarioSplit = email.split('@')[0];
let usuarioSubstring = email.substring(0, email.indexOf("@"));
let usuarioSplice = email.slice(0, email.indexOf("@"));

console.log('Usuário split:', usuarioSplit);
console.log('Usuário substring:', usuarioSubstring);
console.log('Usuário slice:', usuarioSplice);

