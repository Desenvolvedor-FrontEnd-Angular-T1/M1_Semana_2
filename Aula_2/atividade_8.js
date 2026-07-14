let letra = 'g';

switch (letra.toUpperCase()) {
  case 'A':
  case 'E':
  case 'I':
  case 'O':
  case 'U':
    console.log('A letra ' + letra + ' é uma vogal');
    break;
  default:
    console.log(`A letra ${letra} é uma consoante`);
}