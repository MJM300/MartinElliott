/* ============================================================
   SITE-WIDE BEHAVIOUR — nav, footer, grid rendering, pagination,
   full-screen lightbox, and the colour-palette switcher.
   ============================================================ */

/* --- Shared navigation & footer --------------------------------- */
var NAV = [
  {label:"Home",        href:"index.html",             page:"home"},
  {label:"Originals",     href:"gallery.html",           page:"gallery"},
  {label:"Prints",      href:"prints.html",            page:"prints"},
  {label:"Sketchbook",  href:"sketchbook.html",        page:"sketchbook"},
  {label:"About",       href:"about.html",             page:"about"},
  {label:"Contact",     href:"contact.html",           page:"contact"}
];

function currentPage(){ return document.body.getAttribute("data-page") || ""; }

function buildNav(){
  var links = NAV.map(function(n){
    var cur = (n.page === currentPage()) ? ' aria-current="page"' : "";
    return '<li><a href="'+n.href+'"'+cur+'>'+n.label+'</a></li>';
  }).join("");
  document.getElementById("site-nav").innerHTML =
    '<div class="nav-inner">'
    + '<a class="brand" href="index.html">Martin Elliott<small>Bird &amp; Wildlife Artist</small></a>'
    + '<nav><ul>'+links+'</ul></nav>'
    + '</div>';
}

/* --- Set which list the lightbox navigates within --------------- */
function setGalleryData(list){ lbList = list.slice(); }

/* --- Artwork grid rendering ------------------------------------- */
function thumbContent(o, i){
  if(o.s){
    return '<img src="'+o.s+'" alt="'+o.t+'" loading="lazy" '
      + 'onerror="this.outerHTML=artSVG('+i+')">';
  }
  return artSVG(i);
}
function buildItem(o, i, tight){
  var el = document.createElement("button");
  el.className = "item" + (tight ? " tight" : "");
  el.setAttribute("aria-label","View "+o.t);
  // Thumbnail captions show ONLY title, medium, size (no price / print info).
  el.innerHTML = '<div class="thumb">'+thumbContent(o,i)+'</div>'
    + '<div class="cap"><div class="t">'+o.t+'</div>'
    + '<div class="m">'+o.m+(o.dim ? ' &middot; '+o.dim : '')+'</div></div>';
  el.addEventListener("click", function(){ openWork(o); });
  return el;
}
function fillGrid(containerId, data, tight){
  var wrap = document.getElementById(containerId);
  if(!wrap) return;
  setGalleryData(data);
  data.forEach(function(o,i){ wrap.appendChild(buildItem(o,i,tight)); });
}

/* --- Pagination for lists larger than one viewport -------------- */
function initPager(gridId, data){
  var grid = document.getElementById(gridId);
  if(!grid) return;
  var page = 0;
  var per = 1;
  var loaded = 0;   // phone mode: how many items are currently in the grid
  // Row cap: 3 rows per page on any desktop/monitor (4 across x 3 = 12/page);
  // portrait phones 4 rows (2 across x 4 = 8/page), landscape phones 2 rows
  // (4 across x 2 = 8/page) — matching the mobile "Load more" pager.
  function capRows(){
    if(window.innerWidth <= 640) return 4;
    if(window.innerWidth <= 900 && window.innerHeight <= 500) return 2;
    return 3;
  }
  function isPhone(){
    return window.innerWidth <= 640 || (window.innerWidth <= 900 && window.innerHeight <= 500);
  }

  // Measure the real CSS row gap so paging maths match the actual rendered grid.
  function rowGap(){
    var v = getComputedStyle(grid).rowGap;
    var n = parseFloat(v);
    return (isNaN(n) ? 10 : n);
  }

  // Pure geometry: how many tiles fit in the available grid area.
  function estimatePer(){
    var availW = grid.clientWidth;
    var availH = grid.clientHeight;
    if(availW <= 0 || availH <= 0) return 1;
    var cols = getCols();
    var GAP = rowGap();
    var colW = availW / cols;
    var tileH = colW * (2/3) + 40;
    var rows = fitRows(tileH, availH, GAP);
    rows = Math.min(rows, capRows());
    return cols * Math.max(1, rows);
  }
  // After first render, correct against real measured row height (still row-capped).
  function correctPer(cols){
    var item = grid.querySelector(".item");
    if(!item || item.offsetHeight <= 0) return false;
    var GAP = rowGap();
    var rows = fitRows(item.offsetHeight, grid.clientHeight, GAP);
    rows = Math.min(rows, capRows());
    var p = cols * Math.max(1, rows);
    if(p !== per && p > 0){ per = p; return true; }
    return false;
  }
  // rows of `h` with `gap` spacing inside `availH`: the last row has no trailing gap,
  // so use (h*rows + gap*(rows-1)) <= availH.
  function fitRows(h, availH, gap){
    return Math.max(1, Math.floor((availH + gap) / (h + gap)));
  }
  function totalPages(){ return Math.max(1, Math.ceil(data.length / per)); }

  function render(){
    var p = document.getElementById("pager");
    if(isPhone()){
      // Mobile: "Load more" APPENDS the next batch to the grid.
      var slice = data.slice(loaded, loaded + per);
      slice.forEach(function(o,i){ grid.appendChild(buildItem(o, loaded+i)); });
      loaded += slice.length;
      if(!p) return;
      var remaining = data.length - loaded;
      if(remaining > 0){
        p.innerHTML = '<button class="arrow loadmore" id="pgMore">Load more<span class="cnt"> &middot; '+remaining+' more</span></button>';
        var more = document.getElementById("pgMore");
        if(more) more.addEventListener("click", function(){ render(); });
      } else {
        p.innerHTML = '<span class="all-shown">All '+data.length+' works shown</span>';
      }
      return;
    }
    // Desktop: page-based paging with arrows.
    var start = page * per;
    var slice = data.slice(start, start + per);
    grid.innerHTML = "";
    slice.forEach(function(o,i){ grid.appendChild(buildItem(o, start+i)); });
    if(!p) return;
    var tp = totalPages();
    p.innerHTML =
      '<button class="arrow" id="pgPrev"'+(page<=0?' disabled':'')+' aria-label="Previous page">&lsaquo;</button>'
      + '<span class="count">Page <b>'+(page+1)+'</b> of '+tp+' &middot; '+data.length+' works</span>'
      + '<button class="arrow" id="pgNext"'+(page>=tp-1?' disabled':'')+' aria-label="Next page">&rsaquo;</button>';
    var prev = document.getElementById("pgPrev");
    var next = document.getElementById("pgNext");
    if(prev) prev.addEventListener("click", function(){ if(page>0){page--;render();} });
    if(next) next.addEventListener("click", function(){ if(page<tp-1){page++;render();} });
  }
  function getCols(){
    var g = getComputedStyle(grid).gridTemplateColumns;
    return g.split(" ").filter(function(s){return s.trim();}).length;
  }

  per = estimatePer();
  render();
  if(!isPhone() && correctPer(getCols())){
    page = Math.min(page, totalPages()-1);
    render();
  }

  var lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener("resize", function(){
    if(Math.abs(window.innerWidth-lastW)>30 || Math.abs(window.innerHeight-lastH)>30){
      lastW = window.innerWidth; lastH = window.innerHeight;
      per = estimatePer();
      if(isPhone()){
        grid.innerHTML = "";
        loaded = 0;
        render();
      } else {
        page = Math.min(page, totalPages()-1);
        render();
        if(correctPer(getCols())){ page = Math.min(page, totalPages()-1); render(); }
      }
    }
  });
}

/* --- Full-screen lightbox with prev/next ------------------------- */
var lbList = [], lbIndex = 0;

function openWork(o){
  var idx = lbList.indexOf(o);
  lbIndex = idx >= 0 ? idx : 0;
  // Fit the lightbox between the top nav and the bottom footer so both stay visible.
  var hdr = document.querySelector("header.site-nav");
  var ft  = document.querySelector("footer");
  var lb  = document.getElementById("lightbox");
  var top = hdr ? hdr.offsetHeight : 0;
  var bot = ft  ? ft.offsetHeight : 0;
  lb.style.top    = top + "px";
  lb.style.bottom = bot + "px";
  renderLightbox();
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox").classList.add("open");
}
function galleryNav(d){
  var n = lbList.length;
  if(n <= 0) return;
  lbIndex = (lbIndex + d + n) % n;
  renderLightbox();
}
function renderLightbox(){
  var o = lbList[lbIndex];
  var art = document.getElementById("lb-art");
  art.innerHTML = (o.s)
    ? '<img src="'+o.s+'" alt="'+o.t+'">'
    : artSVG(lbIndex);
  document.getElementById("lb-title").textContent = o.t;
  // Main caption: medium · dimensions · price (of the original).
  var sub = [];
  if(o.m) sub.push(o.m);
  if(o.dim) sub.push(o.dim);
  if(o.price) sub.push(o.price);
  document.getElementById("lb-sub").textContent = sub.join(" · ") || "";
  // Print availability line: e.g. "A4 prints £45 (limited edition of 100) · A3 prints £80 (limited edition of 20)".
      function fmtPrice(v){ return v.indexOf("£") === 0 ? v : "£"+v; }
      var p = [];
      if(o.p){
        p.push(o.p);
      }
      if(o.a4n && o.a4p){
        p.push("A4 prints " + fmtPrice(o.a4p) + " (limited edition of " + o.a4n + ")");
      }
      if(o.a3n && o.a3p){
            p.push("A3 prints " + fmtPrice(o.a3p) + " (limited edition of " + o.a3n + ")");
          }
          document.getElementById("lb-p").textContent = p.join(" · ") || "";
  var total = lbList.length;
  document.getElementById("lb-counter").textContent =
    (total > 1) ? ((lbIndex+1) + " of " + total) : "";
  var prev = document.getElementById("lb-prev");
  var next = document.getElementById("lb-next");
  if(prev) prev.style.display = (total > 1) ? "" : "none";
  if(next) next.style.display = (total > 1) ? "" : "none";
}
function closeLightbox(){
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

/* --- Footer / DOM boot ------------------------------------------ */
document.addEventListener("DOMContentLoaded", function(){
  buildNav();
  var lb = document.getElementById("lightbox");
  if(lb){
    lb.addEventListener("click", function(e){ if(e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function(e){
      if(!lb.classList.contains("open")) return;
      if(e.key === "Escape") closeLightbox();
      if(e.key === "ArrowLeft") galleryNav(-1);
      if(e.key === "ArrowRight") galleryNav(1);
    });
  }
});
