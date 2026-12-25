function el(tag,text,parent,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e}
const btn=(t,p,f)=>{const b=el("button",t,p,"btn");b.type="button";b.onclick=f;return b};
export function flow(c,concept,store,seed,runner,onDone){
 let queue=Promise.resolve();
 const run=code=>queue=queue.then(async()=>{const r=await runner.run({code,check:null,files:seed});return r.failed?{out:"",error:"Python did not finish. Try again.",files:{}}:{out:r.output,error:r.error||"",files:r.files}});
 concept.hidden=true;
 const root=document.createElement("section");root.className="panel flow";
 el("h2","Predict",root);el("p",c.predict[0],root);const opts=el("div","",root),rest=el("div","",root);
 const reveal=()=>{const g=store.get("guess:"+c.id);[...opts.children].forEach(b=>{b.disabled=true;b.setAttribute("aria-pressed",b.textContent===g)});
  const right=c.predict[1][c.answer];el("p",g===right?"Correct.":"Not quite. The answer is: "+right,rest);concept.hidden=false;rest.append(concept);el("h2","Explore",rest);const done=()=>{store.set("explored:"+c.id,"1");onDone()};explore(c.explore,el("div","",rest),done,run);if(store.get("explored:"+c.id))onDone()};
 c.predict[1].forEach(o=>btn(o,opts,()=>{store.set("guess:"+c.id,o);reveal()}));if(store.get("guess:"+c.id))reveal();
 return root}
function explore(x,box,done,run){
 const msg=()=>el("p","",box);
 if(x.type==="flatten"){el("p","Tap the branches in order to flatten the tree into one line.",box);
  el("pre","ritu\n ├ name: Vasanta\n └ months\n    ├ 3\n    └ 4",box);const line=el("pre","",box);let n=0;const m=msg();
  [3,0,5,2,4,1].forEach(i=>{const b=btn(x.parts[i],box,()=>{if(i!==n){m.textContent="Not that one yet. What has to come next?";return}line.textContent+=x.parts[i];b.disabled=true;m.textContent="";if(++n===x.parts.length){m.textContent='That matches json.dumps: {"name": "Vasanta", "months": [3, 4]}';done()}})})}
 if(x.type==="sort"){el("p","Put each item on a shelf: scroll (JSON) or ledger (CSV).",box);let left=x.items.length;
  x.items.forEach(([t,a])=>{const p=el("p",t+" ",box);["scroll","ledger"].forEach(s=>btn(s,p,()=>{if(s!==a){m.textContent="Think about the shape of: "+t;return}p.textContent=t+" → "+s;m.textContent="";if(!--left){el("pre","months\n\"3,4\"   ← one value, or two?",box);done()}}))});const m=msg()}
 if(x.type==="run"){el("p","Guess each output, then run it.",box);let left=x.cells.length;
  x.cells.forEach(c=>{el("pre",c,box);let seen;const b=btn("Run",box,async()=>{b.disabled=true;out.textContent="Running (the first run loads Python)…";const r=await run(c);out.textContent=r.out+r.error;b.disabled=false;if(!seen&&Object.keys(r.files).length){seen=true;if(!--left)done()}});const out=el("pre","",box)})}
 if(x.type==="spot"){el("p","What breaks each file, and what would you do?",box);let left=x.files.length;
  x.files.forEach(([text,why])=>{el("pre",text,box);const m=el("p","",box);let ok;x.files.map(f=>f[1]).sort().forEach(o=>btn(o,box,()=>{if(o!==why){m.textContent="Look again.";return}if(ok)return;ok=true;m.textContent=why+". Now choose: ";["Stop","Skip","Use a default"].forEach(d=>btn(d,m,()=>{if(m.dataset.d===undefined&&!--left)done();m.dataset.d=d;m.firstChild.textContent=why+". You chose: "+d+". "}))}))})}
 if(x.type==="choose"){const fields=x.cases.map(c=>{el("h3",c,box);const s=el("select","",box);s.setAttribute("aria-label","Format for "+c);["Choose","JSON","CSV"].forEach(o=>el("option",o,s));const t=el("textarea","",box);t.placeholder="Your reason";return[s,t]});const m=msg();
  btn("Compare reasons",box,()=>{if(fields.some(([s,t])=>s.selectedIndex===0||!t.value.trim())){m.textContent="Pick a format and give a reason for each.";return}m.textContent="One view: a flat timetable or a stream of readings suits CSV; settings with groups suit JSON. A nested timetable could justify JSON. Does your reason cover shape and reader?";done()})}
}
