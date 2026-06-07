describe('Mapa',()=>{

 it(
  'muestra marcador',
 ()=>{

  cy.visit('/');

  cy.contains('📍');

 });

});