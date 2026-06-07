export interface TrackingState{
 contador:number;
}

const initialState={
 contador:0
};

export const trackingReducer=
createReducer(

 initialState,

 on(
  registrarClick,

  state=>({
   ...state,
   contador:
    state.contador+1
  })
 )

);