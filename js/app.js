var KEY="pavithra-tasks-v1",tasks=[],uid=1,sortP=false,last=null,tt;
var seed=[["Tax api date restriction","done","API"],["tax insight time lang","today","API"],["salesdaybook qty report","today","Report"],["discount api","pending","API"],["Occupancy","pending","Report"],["Night audit report","pending","Report"],["settings","pending","Settings"],["propertycode required requst -guest report","pending","Report"],["setttings request propery","pending","Settings"],["Reservation No show 0","pending","Report"],["some some error show 200 and error","pending","Bug"]];
var ORD={high:0,med:1,low:2},$=function(i){return document.getElementById(i)};
function save(){try{localStorage.setItem(KEY,JSON.stringify(tasks))}catch(e){}}
function load(){try{var r=localStorage.getItem(KEY);if(r)tasks=JSON.parse(r)}catch(e){}
  if(!tasks.length)tasks=seed.map(function(s){return{id:uid++,text:s[0],list:s[1],pri:"med",cat:s[2]}});
  tasks.forEach(function(t){t.pri=t.pri||"med";t.cat=t.cat||""});
  uid=tasks.reduce(function(m,t){return Math.max(m,t.id)},0)+1}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function btn(label,title,fn){var b=el("button","",label);b.type="button";b.title=title;b.setAttribute("aria-label",title);b.onclick=fn;return b}
function mv(t,l){t.list=l;t.at=l==="done"?Date.now():null;save();render()}
function toast(m,fn){$("tmsg").textContent=m;$("undo").style.display=fn?"":"none";$("undo").onclick=function(){fn();$("toast").style.display="none"};$("toast").style.display="flex";clearTimeout(tt);tt=setTimeout(function(){$("toast").style.display="none"},5000)}
function edit(sp,t){sp.contentEditable="true";sp.focus();var done=false;
  function fin(){if(done)return;done=true;sp.contentEditable="false";var v=sp.textContent.trim();if(v)t.text=v;save();render()}
  sp.onblur=fin;sp.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();fin()}if(e.key==="Escape"){sp.textContent=t.text;fin()}}}
function render(){
  var q=$("q").value.trim().toLowerCase(),fc=$("fc").value,cats=[];
  tasks.forEach(function(t){if(t.cat&&cats.indexOf(t.cat)<0)cats.push(t.cat)});
  var cur=$("fc").value;$("fc").innerHTML='<option value="">All categories</option>'+cats.map(function(c){return'<option>'+c.replace(/</g,"&lt;")+'</option>'}).join("");$("fc").value=cats.indexOf(cur)<0?"":cur;fc=$("fc").value;
  $("cats").innerHTML=cats.map(function(c){return'<option value="'+c.replace(/"/g,"&quot;")+'">'}).join("");
  ["today","pending","done"].forEach(function(l){
    var sec=$(l),ul=sec.querySelector("ul"),items=tasks.filter(function(t){return t.list===l&&(!q||t.text.toLowerCase().indexOf(q)>-1)&&(!fc||t.cat===fc)});
    if(sortP)items=items.slice().sort(function(a,b){return ORD[a.pri]-ORD[b.pri]});
    ul.innerHTML="";sec.querySelector(".n").textContent=items.length;
    if(!items.length)ul.appendChild(el("li","empty",l==="done"?"Nothing finished yet.":"No tasks here. Add one above or drag one in."));
    items.forEach(function(t){
      var li=el("li","p-"+t.pri+(l==="done"?" d":""));li.draggable=true;
      li.ondragstart=function(e){e.dataTransfer.setData("text/plain",t.id);li.classList.add("dragging")};li.ondragend=function(){li.classList.remove("dragging")};
      var cb=el("input");cb.type="checkbox";cb.checked=l==="done";cb.setAttribute("aria-label","Mark done: "+t.text);cb.onchange=function(){mv(t,cb.checked?"done":"today")};
      var b=el("div","body"),sp=el("span","txt",t.text);sp.ondblclick=function(){edit(sp,t)};b.appendChild(sp);
      var m=el("div","meta");m.appendChild(el("span","",{high:"High",med:"Medium",low:"Low"}[t.pri]));
      if(t.cat){var g=el("span","tag",t.cat);g.onclick=function(){$("fc").value=t.cat;render()};m.appendChild(g)}
      if(t.at)m.appendChild(el("span","","Done at "+new Date(t.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})));
      b.appendChild(m);
      var a=el("div","acts");
      if(l==="pending")a.appendChild(btn("To today","Move to Today",function(){mv(t,"today")}));
      if(l==="today")a.appendChild(btn("To pending","Move to Pending",function(){mv(t,"pending")}));
      a.appendChild(btn("Edit","Edit task",function(){edit(sp,t)}));
      a.appendChild(btn("Delete","Delete task",function(){var i=tasks.indexOf(t);tasks.splice(i,1);save();render();toast("Task deleted.",function(){tasks.splice(i,0,t);save();render()})}));
      li.appendChild(cb);li.appendChild(b);li.appendChild(a);ul.appendChild(li)})});
  var done=tasks.filter(function(t){return t.list==="done"}).length,today=tasks.filter(function(t){return t.list==="today"}).length,tot=done+today,pct=tot?Math.round(done/tot*100):0;
  $("fill").style.width=pct+"%";
  $("ptxt").textContent=tot&&!today?"All "+tot+" of today’s tasks are finished.":done+" of "+tot+" tasks finished today ("+pct+"%)"}
["today","pending","done"].forEach(function(l){var s=$(l);
  s.ondragover=function(e){e.preventDefault();s.classList.add("over")};s.ondragleave=function(){s.classList.remove("over")};
  s.ondrop=function(e){e.preventDefault();s.classList.remove("over");var id=+e.dataTransfer.getData("text/plain"),t=tasks.filter(function(x){return x.id===id})[0];if(t&&t.list!==l)mv(t,l)}});
$("f").onsubmit=function(e){e.preventDefault();var i=$("t"),v=i.value.trim();if(!v)return;
  tasks.push({id:uid++,text:v,list:$("w").value,pri:$("p").value,cat:$("c").value.trim()});i.value="";save();render();i.focus()};
$("q").oninput=render;$("fc").onchange=render;
$("srt").onclick=function(){sortP=!sortP;this.classList.toggle("on",sortP);this.setAttribute("aria-pressed",sortP);render()};
$("thm").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
$("clr").onclick=function(){var old=tasks.slice();tasks=tasks.filter(function(t){return t.list!=="done"});save();render();toast("Done tasks cleared.",function(){tasks=old;save();render()})};
$("rst").onclick=function(){var old=JSON.stringify(tasks);tasks=tasks.filter(function(t){return t.list!=="done"});tasks.forEach(function(t){if(t.list==="today")t.list="pending"});save();render();toast("New day started.",function(){tasks=JSON.parse(old);save();render()})};
$("bak").onclick=function(){var b=$("box");b.style.display=b.style.display==="block"?"none":"block";$("ta").value=JSON.stringify(tasks)};
$("imp").onclick=function(){try{var d=JSON.parse($("ta").value);if(!Array.isArray(d))throw 0;tasks=d;load();save();render();toast("Tasks restored.")}catch(e){toast("That text isn’t a valid backup.")}};
$("date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
load();render();
