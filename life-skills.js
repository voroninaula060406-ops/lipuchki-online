"use strict";
const $=id=>document.getElementById(id);
const key=new URLSearchParams(location.search).get("module");
const lesson=Object.prototype.hasOwnProperty.call(LIFE_SKILLS,key)?LIFE_SKILLS[key]:LIFE_SKILLS.morning;
const sequence=Array.isArray(lesson.steps);const total=sequence?lesson.steps.length:lesson.quiz.length;
let current=0,order=[];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function render(focus=false){$("bar").max=total;$("bar").value=current;$("count").textContent="Выполнено: "+current+" из "+total;$("choices").replaceChildren();$("completed").hidden=current!==total;if(current===total){LipuchkiRewards.award(Object.prototype.hasOwnProperty.call(LIFE_SKILLS,key)?key:"morning");$("question").textContent="Молодец!";if(focus)$("question").focus();return}const q=sequence?null:lesson.quiz[current];$("question").textContent=sequence?"Какое действие следующее?":q[0];const options=sequence?order.filter(i=>i>=current).map(i=>({i,label:lesson.steps[i].join(" — ")})):q[1].map((label,i)=>({i,label}));for(const o of options){const b=document.createElement("button");b.type="button";b.textContent=o.label;b.addEventListener("click",()=>{if(o.i!==(sequence?current:q[2])){$("feedback").textContent="Попробуй ещё раз.";return}$("feedback").textContent=sequence?"Правильно! "+o.label:"Правильно! "+q[3];current++;render(true)});$("choices").append(b)}if(focus)$("question").focus()}
function reset(){current=0;order=shuffle(Array.from({length:total},(_,i)=>i));$("feedback").textContent="Выбери ответ." ;render()}
$("title").textContent=lesson.title;$("intro").textContent=lesson.intro;document.title=lesson.title+" — Мир на липучках";
for(const id of ["contrast","large"]){$(id).addEventListener("click",()=>{$(id).setAttribute("aria-pressed",String(document.body.classList.toggle(id)))})}
$("reset").addEventListener("click",reset);reset();