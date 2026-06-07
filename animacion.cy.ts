describe('Animacion',()=>{

 it(
  'cambia estado',
 ()=>{

  cy.visit('/');

  cy.contains(
   'Cambiar'
  ).click();

 });

});