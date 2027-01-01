(function(){
"use strict";
var key="lipuchki.analytics.consent", active=false;
function read(){try{return localStorage.getItem(key)}catch(e){return null}}
function save(v){try{localStorage.setItem(key,v)}catch(e){}}
function start(){if(active||location.protocol==="file:")return;active=true;window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};window.ym.l=Date.now();var s=document.createElement("script");s.async=true;s.src="https://mc.yandex.ru/metrika/tag.js?id=116728139";document.head.appendChild(s);window.ym(116728139,"init",{clickmap:false,webvisor:false,trackLinks:false,accurateTrackBounce:false,childIframe:false});}
function init(){
var style=document.createElement("style");style.textContent="#analytics-panel{position:fixed;bottom:12px;left:12px;right:12px;max-width:580px;margin:auto;z-index:9999;background:#fff;color:#302545;border:2px solid #57358c;border-radius:14px;padding:16px;box-shadow:0 4px 18px #0003;font:16px/1.5 system-ui}#analytics-panel button,#analytics-settings{font:inherit;padding:8px 14px;margin:5px;border:1px solid #57358c;border-radius:8px;background:#fff;color:#302545;cursor:pointer}#analytics-panel button:first-of-type{background:#57358c;color:white}#analytics-settings{display:block;margin:20px auto}";document.head.appendChild(style);
var settings=document.createElement("button");settings.id="analytics-settings";settings.textContent="Настройки аналитики";document.body.appendChild(settings);
function show(){if(document.getElementById("analytics-panel"))return;var p=document.createElement("section");p.id="analytics-panel";p.setAttribute("aria-label","Настройки аналитики");p.innerHTML='<strong>Статистика посещений (необязательно)</strong><p>С разрешения взрослого Яндекс Метрика собирает технические сведения о посещениях. Игры доступны и без аналитики. <a href="privacy.html">Подробнее</a>.</p><button type="button">Разрешить</button><button type="button">Отказаться</button>';document.body.appendChild(p);var b=p.querySelectorAll("button");b[0].onclick=function(){save("yes");p.remove();start()};b[1].onclick=function(){save("no");p.remove();if(active)location.reload()};}
settings.onclick=show;if(read()==="yes")start();else if(read()!=="no")show();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();