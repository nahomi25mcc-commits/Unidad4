describe('Tracking',()=>{

 it(
  'registra click',
 ()=>{

  cy.visit('/');

  cy.contains(
   'Guardar'
  ).click();

 });

});