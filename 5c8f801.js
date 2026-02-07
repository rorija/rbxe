(function(){
  var overlay=document.createElement("div");
  overlay.id="readingOverlay";
  overlay.style.cssText="display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:999999";
  overlay.innerHTML='<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#111;color:#fff;padding:18px 16px;border-radius:14px;width:min(320px,90vw);text-align:center;font-family:system-ui"><div style="font-size:16px;font-weight:700;margin-bottom:10px">Reading key…</div><div style="opacity:.85;font-size:13px;margin-bottom:14px">Please wait</div><div style="height:10px;width:100%;background:#222;border-radius:999px;overflow:hidden"><i style="display:block;height:100%;width:40%;background:#22c55e;border-radius:999px;animation:mv 1s infinite"></i></div></div>';
  document.body.appendChild(overlay);

  var style=document.createElement("style");
  style.innerHTML="@keyframes mv{0%{transform:translateX(-10%)}100%{transform:translateX(180%)}}";
  document.head.appendChild(style);

  function show(on){overlay.style.display=on?"block":"none"}

  function findBtn(){
    var e=document.querySelectorAll("button,a,div");
    for(var i=0;i<e.length;i++){
      var t=(e[i].innerText||"").trim().toLowerCase();
      if(t==="i am hero !"||t==="i am hero!"||t==="i am hero") return e[i];
    }
  }

  function openLocker(){
    if(window._CP)_CP();
    else if(window.CP)CP();
    else if(window.showContentLocker)showContentLocker();
    else if(window.openContentLocker)openContentLocker();
  }

  function bind(){
    var b=findBtn();
    if(!b)return;
    b.addEventListener("click",function(e){
      e.preventDefault();
      show(true);
      setTimeout(function(){
        try{openLocker()}catch(x){}
        setTimeout(function(){show(false)},1200);
      },600);
    });
  }

  if(document.readyState==="loading")
    document.addEventListener("DOMContentLoaded",bind);
  else bind();
})();
