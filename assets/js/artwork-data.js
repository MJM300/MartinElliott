/* ============================================================
   ARTWORK DATA — shared by every page.
   galleryWorks holds the 58 web-optimised works supplied in the
   H:\web gallery\ folder. Titles equal the source filenames for
   now; replace with real titles / Medium / Dimensions / Price
   once the spreadsheet is provided. The Gallery page renders
   every item in this list. printItems + sketchbookWorks remain
   placeholders until real files are supplied.
   ============================================================ */
var PATH = {
  prints:  "assets/prints/",
  gallery: "assets/gallery/"
};

var printItems = [
  {t:"Print — Bird Study I",   m:"Giclée, edition of 50", dim:"30 × 24 cm",   price:"£95",
   s:PATH.prints+"print1.jpg"},
  {t:"Print — Bird Study II",  m:"Giclée, edition of 25", dim:"40 × 30 cm",   price:"£150",
   s:PATH.prints+"print2.jpg"},
  {t:"Print — Bird Study III", m:"Giclée, edition of 50", dim:"30 × 30 cm",   price:"£95",
   s:PATH.prints+"print3.jpg"},
  {t:"Print — Bird Study IV",  m:"Giclée, edition of 25", dim:"50 × 40 cm",   price:"£185",
   s:PATH.prints+"print4.jpg"},
  {t:"Print — Bird Study V",   m:"Giclée, edition of 50", dim:"24 × 18 cm",   price:"£85",
   s:PATH.prints+"print5.jpg"},
  {t:"Print — Bird Study VI",  m:"Giclée, edition of 25", dim:"60 × 45 cm",   price:"£220",
   s:PATH.prints+"print6.jpg"}
];

/* Real works supplied in H:\web gallery\ — one entry per image. */
var galleryWorks = [
  {t:"059A0010", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0010.JPG"},
  {t:"059A0028", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0028.JPG"},
  {t:"059A0033", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0033.JPG"},
  {t:"059A0034", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0034.JPG"},
  {t:"059A0041", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0041.JPG"},
  {t:"059A0043", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0043.JPG"},
  {t:"059A0047", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0047.JPG"},
  {t:"059A0054", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0054.JPG"},
  {t:"059A0372", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0372.JPG"},
  {t:"059A0917 (2)", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A0917 (2).JPG"},
  {t:"059A2190", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A2190.JPG"},
  {t:"059A3856", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3856.JPG"},
  {t:"059A3865", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3865.JPG"},
  {t:"059A3872", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3872.JPG"},
  {t:"059A3968", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3968.JPG"},
  {t:"059A3985", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3985.JPG"},
  {t:"059A3988-001", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A3988-001.JPG"},
  {t:"059A4043", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4043.JPG"},
  {t:"059A4046", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4046.JPG"},
  {t:"059A4051", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4051.JPG"},
  {t:"059A4055", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4055.JPG"},
  {t:"059A4057", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4057.JPG"},
  {t:"059A4060", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4060.JPG"},
  {t:"059A4063", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A4063.JPG"},
  {t:"059A6220", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A6220.JPG"},
  {t:"059A6223", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A6223.JPG"},
  {t:"059A7743", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A7743.JPG"},
  {t:"059A7764", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A7764.JPG"},
  {t:"059A9920", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A9920.JPG"},
  {t:"059A9979", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"059A9979.JPG"},
  {t:"2026-05-16-15-11-10-01", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"2026-05-16-15-11-10-01.jpg"},
  {t:"2026-06-12-15-5-35-01", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"2026-06-12-15-5-35-01.jpg"},
  {t:"6H2A1169", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"6H2A1169.JPG"},
  {t:"6H2A9941", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"6H2A9941.JPG"},
  {t:"Great-winged and  Atlantic petrels", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"Great-winged and  Atlantic petrels.JPG"},
  {t:"IMG_0388", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_0388.JPG"},
  {t:"IMG_1623 .2", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_1623 .2.JPG"},
  {t:"IMG_5266", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_5266.JPG"},
  {t:"IMG_5680", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_5680.JPG"},
  {t:"IMG_9473", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_9473.JPG"},
  {t:"IMG_9578", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_9578.JPG"},
  {t:"IMG_9881 - Copy", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"IMG_9881 - Copy.JPG"},
  {t:"King and Gentoo penguins Yorke Point", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"King and Gentoo penguins Yorke Point.JPG"},
  {t:"MartinElliott - 10 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 10 of 19.JPG"},
  {t:"MartinElliott - 11 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 11 of 19.JPG"},
  {t:"MartinElliott - 12 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 12 of 19.JPG"},
  {t:"MartinElliott - 13 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 13 of 19.JPG"},
  {t:"MartinElliott - 18 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 18 of 19.JPG"},
  {t:"MartinElliott - 2 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 2 of 19.JPG"},
  {t:"MartinElliott - 3 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 3 of 19.JPG"},
  {t:"MartinElliott - 4 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 4 of 19.JPG"},
  {t:"MartinElliott - 5 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 5 of 19.JPG"},
  {t:"MartinElliott - 6 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 6 of 19.JPG"},
  {t:"MartinElliott - 9 of 19", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott - 9 of 19.JPG"},
  {t:"MartinElliott -022", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"MartinElliott -022.jpg"},
  {t:"P8241817 - Copy", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"P8241817 - Copy.JPG"},
  {t:"PA122268 (2)", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"PA122268 (2).JPG"},
  {t:"modify", m:"Original work", dim:"", price:"",
     s:PATH.gallery+"modify.JPG"},
];

/* Sketchbook — placeholder gallery. Add `s:assets/gallery/<file>.jpg` to each
   entry when the sketchbook images are provided; entries without `s` render as
   placeholder tiles. Titles below are samples to be replaced. */
var sketchbookWorks = [
  {t:"Sketchbook I",   m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook II",  m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook III", m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook IV",  m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook V",   m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook VI",  m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook VII", m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook VIII",m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook IX",  m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook X",   m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook XI",  m:"Field sketch",      dim:"", price:""},
  {t:"Sketchbook XII", m:"Field sketch",      dim:"", price:""}
];

/* Placeholder "artwork" used only while an item has no real image file.
   Once a real path is set, buildItem shows the <img> instead. */
function artSVG(index){
  var c = ["#A3B18A","#8FA3B8","#C4A08A","#9DB4A6","#B5A38F","#C9B79C","#8C9E8A","#A9A9C3"];
  var col = c[index % c.length];
  var ink = "#ffffff";
  return '<svg viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">'
    + '<rect width="100" height="125" fill="'+col+'"/>'
    + '<circle cx="50" cy="50" r="16" fill="none" stroke="'+ink+'" stroke-opacity="0.5" stroke-width="1.5"/>'
    + '<path d="M30 92 Q42 60 50 50 Q58 60 70 92" stroke="'+ink+'" stroke-opacity="0.4" stroke-width="1.2" fill="none"/>'
    + '<circle cx="55" cy="46" r="2" fill="'+ink+'" fill-opacity="0.6"/>'
    + '</svg>';
}
