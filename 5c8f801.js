(function(){
  function overlay(){
    if(document.getElementById("rk")) return;
    var o=document.createElement("div");
    o.id="rk";
    o.style.cssText="display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:999999";
    o.innerHTML='<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#111;color:#fff;padding:18px 16px;border-radius:14px;width:300px;text-align:center"><b>Reading key…</b><div style="margin-top:10px;font-size:13px;opacity:.8">Please wait</div></div>';
    document.body.appendChild(o);
  }

  function show(v){
    var o=document.getElementById("rk");
    if(o) o.style.display=v?"block":"none";
  }

  function openLocker(){
    if(typeof _CP==="function") _CP();
    else if(typeof CP==="function") CP();
    else if(typeof showContentLocker==="function") showContentLocker();
    else if(typeof openContentLocker==="function") openContentLocker();
  }

  document.addEventListener("click",function(e){
    var t=e.target;
    if(!t) return;
    var txt=(t.innerText||"").trim().toLowerCase();
    if(txt==="i am hero !"||txt==="i am hero!"||txt==="i am hero"){
      e.preventDefault();
      overlay();
      show(true);
      setTimeout(function(){
        try{openLocker()}catch(x){}
        setTimeout(function(){show(false)},1500);
      },600);
    }
  });
})();
