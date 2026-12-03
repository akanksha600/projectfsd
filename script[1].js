// Shared navbar + footer, dark mode, mobile menu, table search, show/hide query output
const pages=[["index.html","Home"],["database.html","Database"],["analysis.html","Analysis"],["about.html","Team"]];
const here=location.pathname.split("/").pop()||"index.html";
const links=pages.map(([h,t])=>`<a href="${h}" class="px-3 py-2 rounded-md ${h===here?"bg-teal-600 text-white":"hover:bg-teal-100 dark:hover:bg-stone-700"}">${t}</a>`).join("");
document.getElementById("site-header").innerHTML=`
<nav class="bg-white dark:bg-stone-800 shadow sticky top-0 z-10" aria-label="Main navigation">
 <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
  <a href="index.html" class="font-bold text-teal-600 text-lg">🍽️ FoodDelivery DB</a>
  <div class="hidden md:flex gap-1 items-center" id="menu">${links}
   <button id="theme" class="ml-2 px-3 py-2 rounded-md border border-stone-300 dark:border-stone-600" aria-label="Toggle dark mode">🌓</button></div>
  <button id="burger" class="md:hidden px-3 py-2 border rounded-md" aria-label="Open menu">☰</button>
 </div>
 <div id="mobile" class="hidden md:hidden px-4 pb-3 flex flex-col">${links}
  <button id="theme2" class="mt-2 px-3 py-2 border rounded-md text-left">🌓 Toggle dark mode</button></div>
</nav>`;
document.getElementById("site-footer").innerHTML=`<p class="text-center text-sm py-6 text-stone-500">SC2110 DBMS · SC2036 FSD I · EDADV Integrated Project · MIT Vishwaprayag University</p>`;
const root=document.documentElement;
try{if(localStorage.getItem("theme")==="dark")root.classList.add("dark");}catch(e){}
function toggleTheme(){root.classList.toggle("dark");try{localStorage.setItem("theme",root.classList.contains("dark")?"dark":"light");}catch(e){}
 if(window.refreshCharts)window.refreshCharts();}
document.getElementById("theme").onclick=toggleTheme;
document.getElementById("theme2").onclick=toggleTheme;
document.getElementById("burger").onclick=()=>document.getElementById("mobile").classList.toggle("hidden");
// Live search on any table: <input data-table="tableId">
document.querySelectorAll("input[data-table]").forEach(inp=>{
 inp.addEventListener("input",()=>{const q=inp.value.toLowerCase();
  document.querySelectorAll(`#${inp.dataset.table} tbody tr`).forEach(r=>r.style.display=r.textContent.toLowerCase().includes(q)?"":"none");});
});
// Show/hide query output: <button data-toggle="id">
document.querySelectorAll("button[data-toggle]").forEach(b=>{
 b.addEventListener("click",()=>{const el=document.getElementById(b.dataset.toggle);el.classList.toggle("hidden");
  b.textContent=el.classList.contains("hidden")?"Show output":"Hide output";});
});
