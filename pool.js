/* Pool uruguayo: el juego vive entero en pool.html (canvas a pantalla completa),
   acá solo se abre en un iframe que tapa toda la pantalla, como Puzzle.
   Solo lo ve el perfil «gonzalooo» (soloUsuarios en extensiones.js). Récord en gya_pool. */
const Pool=(()=>{
  let marco=null;
  function abrir(contenedor){
    salir();
    marco=document.createElement("iframe");marco.src="pool.html?v=1";marco.title="Pool uruguayo";
    marco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#1d1430";
    contenedor.appendChild(marco);
  }
  function salir(){if(marco){marco.remove();marco=null;}}
  function ganadas(){try{return(JSON.parse(localStorage.getItem("gya_pool")||"{}").ganadas)||0;}catch(e){return 0;}}
  return{abrir,salir,ganadas};
})();
window.Pool=Pool;
