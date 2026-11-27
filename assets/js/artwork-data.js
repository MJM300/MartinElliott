/* ============================================================
   ARTWORK DATA — shared by every page.
   galleryWorks holds the 58 web-optimised works supplied in the
   H:\web gallery\ folder. Titles equal the source filenames for
   now; replace with real titles / Medium / Dimensions / Price
   once the spreadsheet is provided. The Gallery page renders
   every item in this list. originals + printItems are placeholders.
   ============================================================ */
var PATH = {
  artwork: "assets/artwork/",
  prints:  "assets/prints/",
  gallery: "assets/gallery/"
};

var originals = [
  {t:"Untitled Bird Study I",      m:"Oil on canvas",   dim:"60 × 50 cm",    price:"£1,800",
   s:PATH.artwork+"orig1.jpg", tag:"Landscape & Birds"},
  {t:"Untitled Bird Study II",     m:"Oil on panel",    dim:"40 × 30 cm",    price:"£1,200",
   s:PATH.artwork+"orig2.jpg", tag:"Birds"},
  {t:"Untitled Bird Study III",    m:"Acrylic on canvas", dim:"90 × 70 cm",  price:"£2,400",
   s:PATH.artwork+"orig3.jpg", tag:"Coastal"},
  {t:"Untitled Bird Study IV",     m:"Oil on canvas",   dim:"50 × 50 cm",    price:"£1,500",
   s:PATH.artwork+"orig4.jpg", tag:"Birds"},
  {t:"Untitled Bird Study V",      m:"Mixed media",     dim:"60 × 60 cm",    price:"£1,600",
   s:PATH.artwork+"orig5.jpg", tag:"Wetland"},
  {t:"Untitled Bird Study VI",     m:"Oil on canvas",   dim:"80 × 100 cm",   price:"£3,200",
   s:PATH.artwork+"orig6.jpg", tag:"Landscape & Birds"},
  {t:"Untitled Bird Study VII",    m:"Acrylic on panel",dim:"30 × 40 cm",    price:"£900",
   s:PATH.artwork+"orig7.jpg", tag:"Garden"},
  {t:"Untitled Bird Study VIII",   m:"Oil on canvas",   dim:"100 × 80 cm",   price:"£3,800",
   s:PATH.artwork+"orig8.jpg", tag:"Flight"}
];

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
