const chips=document.getElementById("chips"),list=document.getElementById("list"),q=document.getElementById("q");
let cur="All";
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function mk(n,on){const b=document.createElement("button");b.className="chip"+(on?" on":"");b.textContent=n;b.onclick=()=>{cur=n;q.value="";render();document.getElementById("menu").scrollIntoView()};return b}
function render(){
chips.innerHTML="";["All",...M.map(c=>c.id)].forEach(n=>chips.appendChild(mk(n,n===cur)));
const term=q.value.trim().toLowerCase();let h="";
M.forEach(c=>{if(cur!=="All"&&c.id!==cur)return;
const its=c.i.filter(x=>!term||(x[0]+" "+x[1]+" "+c.t).toLowerCase().includes(term));
if(!its.length)return;
h+=`<div class="cat"><h3>${esc(c.t)}</h3>${c.n?`<p class="note">${esc(c.n)}</p>`:""}`+its.map(x=>`<div class="item"><div><b>${esc(x[0])}${x[3]?`<span class="tag">${x[3]}</span>`:""}</b>${x[1]?`<span class="d">${esc(x[1])}</span>`:""}</div><div class="price">${x[2]?"R"+x[2].replace(/ \/ /g," / "):""}</div></div>`).join("")+"</div>"});
list.innerHTML=h||'<p class="lead" style="margin-top:24px">No matches. Try another word.</p>'}
q.addEventListener("input",()=>{cur="All";render()});
render();
