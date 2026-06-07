describe(
 'trackingReducer',
 ()=>{

 it(
  'debe incrementar contador',
 ()=>{

  const estado={
   contador:0
  };

  const nuevoEstado=
   trackingReducer(
    estado,
    registrarClick({
     tag:'guardar'
    })
   );

  expect(
   nuevoEstado.contador
  ).toBe(1);

 });

});