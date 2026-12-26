window.__results=[];
const origLog=console.log;
console.log=function(...a){origLog.apply(console,a);};
window.AndroidJS={getData:function(s){window.__results.push(s);console.log('CAPTCHA_RESULT:'+s);}};
