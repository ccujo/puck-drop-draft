window.PD_FIREBASE={apiKey:"AIzaSyD6ubz7bWOLRmtyOn8AzRGyf_HOiye9_9U",authDomain:"nhl-27-connected-franchise.firebaseapp.com",projectId:"nhl-27-connected-franchise",storageBucket:"nhl-27-connected-franchise.firebasestorage.app",messagingSenderId:"404481573856",appId:"1:404481573856:web:51a1ec4ba8205b5da3e185"};
/* Google Analytics: page views and where visitors came from. It starts only after the page has loaded
   (or after 5 seconds on a slow phone), so it never holds up the site. Automated test browsers aren't counted. */
(()=>{
  const ID="G-Y2MEJ27YXW";
  if(!["nhl-27-connected-franchise.web.app","nhl-27-connected-franchise.firebaseapp.com","ccujo.github.io"].includes(location.hostname)||navigator.webdriver)return;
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
