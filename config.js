window.PD_FIREBASE={apiKey:"AIzaSyD6ubz7bWOLRmtyOn8AzRGyf_HOiye9_9U",authDomain:"nhl-27-connected-franchise.firebaseapp.com",projectId:"nhl-27-connected-franchise",storageBucket:"nhl-27-connected-franchise.firebasestorage.app",messagingSenderId:"404481573856",appId:"1:404481573856:web:51a1ec4ba8205b5da3e185"};
/* Google Analytics: page views and where visitors came from. It starts only after the page has loaded
   (or after 5 seconds on a slow phone), so it never holds up the site. Automated test browsers aren't counted. */
(()=>{
  const ID="G-Y2MEJ27YXW";
  if(!["nhl-27-connected-franchise.web.app","nhl-27-connected-franchise.firebaseapp.com","ccujo.github.io"].includes(location.hostname)||navigator.webdriver)return;
  // Opening the site once with ?dontcount=1 stops counting this browser; ?dontcount=0 counts it again.
  let skip=false;
  try{
    const u=new URL(location.href),v=u.searchParams.get("dontcount");
    if(v==="1"||v==="0"){
      v==="1"?localStorage.setItem("pd_dontcount","1"):localStorage.removeItem("pd_dontcount");
      u.searchParams.delete("dontcount");history.replaceState(null,"",u);
      const m=document.createElement("div");m.setAttribute("role","status");
      m.textContent=v==="1"?"Done. Your visits on this browser won't be counted.":"Your visits on this browser are counted again.";
      m.style.cssText="position:fixed;left:16px;right:16px;bottom:calc(24px + env(safe-area-inset-bottom));z-index:99999;max-width:420px;margin:auto;padding:14px 18px;border-radius:10px;background:#fff;color:#111;font:600 16px/1.35 Inter,system-ui,sans-serif;text-align:center;box-shadow:0 6px 30px rgba(0,0,0,.5)";
      document.body.appendChild(m);setTimeout(()=>m.remove(),8000);
    }
    skip=localStorage.getItem("pd_dontcount")==="1";
  }catch(e){}
  if(skip)return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  let on=false;
  const start=()=>{
    if(on)return;on=true;
    gtag("js",new Date());gtag("config",ID);
    const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
  };
  if(document.readyState==="complete")start();
  else{addEventListener("load",()=>setTimeout(start,0),{once:true});setTimeout(start,5000)}
})();
