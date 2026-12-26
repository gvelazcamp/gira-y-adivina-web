/* Fútbol de Tapitas (25/12/2026): el juego vive en futbol-tapitas.html, acá se abre en un iframe a pantalla completa como el Pool.
   Prueba: solo lo ve Gonzalo (soloGonzalo en extensiones.js). Ganados en gya_futbol_tapitas. */
const FutbolTapitas=(()=>{
  let marco=null;
  function abrir(contenedor){
    salir();
    marco=document.createElement("iframe");marco.src="futbol-tapitas.html?v=1651";marco.title="Fútbol de Tapitas";
    marco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#0f2a1a";
    contenedor.appendChild(marco);
  }
  function salir(){if(marco){marco.remove();marco=null;}}
  function ganados(){try{return(JSON.parse(localStorage.getItem("gya_futbol_tapitas")||"{}").ganadas)||0;}catch(e){return 0;}}
  return{abrir,salir,ganados};
})();
window.FutbolTapitas=FutbolTapitas;
