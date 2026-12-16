/* ARTWORK DATA — from Reference/artwork-filenames.ods
   (6 new works added 3/12/2026; +2 works 16/12/2026 — deswh1, deswh2 — placed first). */
var PATH = { prints: "assets/prints/", gallery: "assets/gallery/" };

/* ORIGINALS */
var galleryWorks = [
  { t:"Desert Wheatear, Mousehole, 30/11/2026", m:"watercolour sketch", dim:"21 x 14.5 cm", price:"£50.00", a4n:"100", a4p:"35", s:PATH.gallery+"deswh1.JPG" },
  { t:"Alpine Accentor, Ayre Point, Cornwall. 2/4/2025", m:"watercolour/gouache", dim:"28 x 32 cm", price:"£180.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A0372.JPG" },
  { t:"“Tancho no mure”. Red-crowned Cranes. Tsurui, Hokkaido, 23/2/2025", m:"acrylic on board", dim:"50.5 x 40.5 cm", price:"£450 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A0917 (2).JPG" },
  { t:"Short-billed Dowitcher Drift Reservoir, 14/9/2026", m:"pencil and watercolour", dim:"21 x 30 cm", price:"£130 SOLD", a4n:"100", a4p:"45", s:PATH.gallery+"059A2190.JPG" },
  { t:"“Snowy” Wandering Albatross, old male. Drake Passage, 15/1/2025", m:"acrylic on board", dim:"59 x 84 cm", price:"£800 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A3856.JPG" },
  { t:"Grey-headed Albatrosses and grounded bergs, 12/1/2025", m:"acrylic on board", dim:"59 x 84 cm", price:"£650.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A3865.JPG" },
  { t:"“Into the Light” Light-mantled Sooty Albatross Drake Passage, 2/2/2026", m:"acrylic on canvas", dim:"81 x 101.5 cm", price:"£1,400.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A3872.JPG" },
  { t:"Blue Petrels, Drake Passage, 11/1/2025", m:"acrylic sketch", dim:"40.5 x 30.5 cm", price:"£150.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A3968.JPG" },
  { t:"Scopoli’s and Cory’s Shearwaters off Land’s End, July 2024", m:"pencil and chalk", dim:"41 x 30 cm", price:"£90.00", p:"Prints only on request", s:PATH.gallery+"059A4043.JPG" },
  { t:"“Tristan”/”Gough” Wandering Albatross, young female, 15/1/2025", m:"mixed media sketch", dim:"41 x 30 cm", price:"£150.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A4046.JPG" },
  { t:"Black-browed Albatross, Valdez, 5/1/2025", m:"mixed media field sketch", dim:"30 x 41 cm", price:"£120.00", p:"Prints only on request", s:PATH.gallery+"059A4051.JPG" },
  { t:"Masked Boobies hunting flying fish North of Rio, 16/2/2026", m:"watercolour sketch", dim:"30 x 41 cm", price:"£120.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A4057.JPG" },
  { t:"Magellanic Penguins Gypsy Cove, Stanley 7/2/2026", m:"watercolour sketch", dim:"30 x 41 cm", price:"£150.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A6220.JPG" },
  { t:"“Gough” Wandering Albatross, imm.female, Drake Passage, 15/1/2025", m:"acrylic on board", dim:"50.5 x 40.5 cm", price:"£350 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A7743.JPG" },
  { t:"Rough-legged Buzzard, Skewjack, Land’s End, 7/11/2024", m:"acrylic on board", dim:"50.5 x 40.5 cm", price:"£270 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"059A7764.JPG" },
  { t:"Lesser Kestrel, male, Croft Pascoe, 1/5/2026", m:"watercolour/gouache", dim:"30 x 36 cm", price:"£225.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"2026-06-12-15-5-35-01.jpg" },
  { t:"Chinstrap Penguins off Elephant Island, 15/1/2025", m:"acrylic on board", dim:"40.5 x 50.5 cm", price:"£400 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"6H2A1169.JPG" },
  { t:"South Polar Skuas off Paradise Bay, 13/1/2025", m:"acrylic on board", dim:"84 x 59 cm", price:"£600 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_0388.JPG" },
  { t:"Trindade Petrel, Gwennap Head, 29/7/2019", m:"oil on board", dim:"40.5 x 50.5 cm", price:"£400 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_1623 .2.JPG" },
  { t:"Pintado Petrels off Deception Island, 14/1/2025", m:"acrylic on board", dim:"40.5 x 50.5 cm", price:"£455.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_5680.JPG" },
  { t:"American Herring Gull 1 w. Newlyn Harbour March 2022. “Smiffy”", m:"watercolour", dim:"41 x 30 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_9473.JPG" },
  { t:"King and Gentoo Penguins Yorke Point, Stanley, 17/1/2025", m:"mixed media", dim:"30 x 41 cm", price:"£175 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"King and Gentoo penguins Yorke Point.JPG" },
  { t:"Long-tailed and Pomarine Skuas, Saltcoats, May 2012", m:"oil on board", dim:"40.5 x 50.5 cm", price:"£300 SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 10 of 19.JPG" },
  { t:"Bonxie (Great Skua), Foula, above the Sneck, June 2012", m:"oil on board", dim:"40.5 x 50.5 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 4 of 19.JPG" },
  { t:"Laughing Gull, Bedminster Bridge, Bristol, 7/7/1999", m:"gouache", dim:"25 x 29 cm", price:"£200.00", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"laugh.JPG" },
];

/* PRINTS */
var printItems = [
  { t:"Killdeer, Chapel Amble, 3/4/2026 “For Royston”", m:"watercolour", dim:"21 x 30 cm", price:"original not for sale", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"2026-05-16-15-11-10-01.jpg" },
  { t:"Magnolia Warbler, Pembrokeshire, September 2023", m:"watercolour detail", dim:"22 x 14 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"6H2A9941.JPG" },
  { t:"Gannets inside the Brissons", m:"oil on board", dim:"40.5 x 50.5 cm", price:"original not for sale", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_5266.JPG" },
  { t:"Bonxie (Great Skua), Foula, June 2012", m:"oil sketch on paper", dim:"41 x 30 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_9578.JPG" },
  { t:"Kingfisher, Newlyn Harbour", m:"watercolour", dim:"30 x 41 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"IMG_9881 - Copy.JPG" },
  { t:"River Warbler, Stoke Ferry , Norfolk, 9/7/1989", m:"pencil", dim:"15 x 21 cm", price:"SOLD", a4n:"150", a4p:"30", s:PATH.gallery+"MartinElliott - 11 of 19.JPG" },
  { t:"Gray Catbird Treve Common, Land’s End, October 2018", m:"watercolour", dim:"30 x 41 cm", price:"SOLD", a3n:"30", a3p:"80", s:PATH.gallery+"MartinElliott - 12 of 19.JPG" },
  { t:"Blue-cheeked Bee-eater, Great Cowden, East Yorks. 9/7/1989", m:"pencil", dim:"15 x 21 cm", price:"SOLD", a4n:"150", a4p:"30", s:PATH.gallery+"MartinElliott - 13 of 19.JPG" },
  { t:"Snowy Owl, Towednack", m:"watercolour", dim:"41 x 30 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 18 of 19.JPG" },
  { t:"Goshawk juvenile female, Nant Carfan, February 2011", m:"oil on board", dim:"59 x 84 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 2 of 19.JPG" },
  { t:"Lapwings and Wheatear Sennen, October 2012", m:"oil on board", dim:"84 x 59 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 3 of 19.JPG" },
  { t:"Olive-backed Pipit, Vidlin, Shetland, 2013", m:"watercolour", dim:"19 x 29 cm", price:"SOLD", a4n:"20", a4p:"45", s:PATH.gallery+"MartinElliott - 5 of 19.JPG" },
  { t:"“Fantasia on the Puffin”", m:"oil on board", dim:"50.5 x 40.5 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"MartinElliott - 6 of 19.JPG" },
  { t:"Blackburnian Warbler, Popplestone, Bryher, October 2022. “montage”", m:"water-colour/gouache", dim:"30 x 41 cm", price:"SOLD", a3n:"36", a3p:"80", s:PATH.gallery+"MartinElliott -022.jpg" },
  { t:"Banded Pitta (Malayan)", m:"oil on board", dim:"30 x 41 cm", price:"SOLD", a4n:"100", a4p:"45", a3n:"20", a3p:"80", s:PATH.gallery+"P8241817 - Copy.JPG" },
  { t:"Great Shearwater and “British” Storm Petrels", m:"oil on board", dim:"30 x 41 cm", price:"SOLD", a4n:"100", a4p:"30", a3n:"20", a3p:"80", s:PATH.gallery+"PA122268 (2).JPG" },
  { t:"Scillonian II pelagic “Dream Team”", m:"pencil and chalk", dim:"30 x 41 cm", price:"SOLD", a3n:"100", a3p:"80", s:PATH.gallery+"modify.JPG" },
  { t:"Ivory Gull, Inverness, June 1995", m:"watercolour/gouache", dim:"17.5 x 23.5 cm", price:"SOLD", a4n:"150", a4p:"45", s:PATH.gallery+"ivory.JPG" },
  { t:"Red-breasted Nuthatch Holkham Pines, October 1989", m:"watercolour", dim:"18.5 x 27 cm", price:"SOLD", a3n:"150", a3p:"80", s:PATH.gallery+"rbnut.JPG" },
  { t:"American “land-birds” montage, Scilly October 1985", m:"pencil", dim:"25.5 x 42.5 cm", price:"SOLD", a3n:"120", a3p:"30", s:PATH.gallery+"yanks85.JPG" },
  { t:"Waxwing Blakeney, March 1986", m:"pencil", dim:"19.5 x 20.5 cm", price:"SOLD", a3n:"100", a3p:"30", s:PATH.gallery+"wax1.JPG" },
];

/* SKETCHBOOK */
var sketchbookWorks = [
  { t:"Desert Wheatear, Mousehole, field-sketch 30/11/2026", m:"watercolour sketch", dim:"21 x 14.5 cm", price:"£45.00", a4n:"100", a4p:"35", s:PATH.gallery+"deswh2.JPG" },
  { t:"Snowy Owl immature female, St Martin’s, Scilly.", m:"pencil field sketch", dim:"21 x 30 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0010.JPG" },
  { t:"Dolphin Gulls, Ushuaia, 10/1/2025", m:"mixed media field sketch", dim:"21 x 30 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0028.JPG" },
  { t:"Paradise Bay, 12/1/2025", m:"pencil/pastel sketch", dim:"30 x 21 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0033.JPG" },
  { t:"Paradise Bay and “7th Dwarf”, 12/1/2025", m:"pencil/pastel sketch", dim:"21 x 30 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0034.JPG" },
  { t:"Paradise Bay, South, 12/1/2025", m:"pencil/pastel sketch", dim:"30 x 21 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0041.JPG" },
  { t:"Paradise Bay East, 12/1/2025", m:"pencil/pastel sketch", dim:"30 x 21 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A0043.JPG" },
  { t:"King and Gentoo Penguins Yorke Point, Stanley, 17/1/2025", m:"pencil field sketch", dim:"21 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A0047.JPG" },
  { t:"“Tancho” Red-crowned Cranes Tsurui, Hokkaido, 23/2/2025", m:"pencil field sketch", dim:"21 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A0054.JPG" },
  { t:"South Polar Skuas off Paradise Bay, 13/1/2025", m:"pencil and chalk rough", dim:"41 x 30 cm", price:"£100.00", a4n:"100", a4p:"30", a3n:"20", a3p:"50", s:PATH.gallery+"059A3985.JPG" },
  { t:"Chinstraps and Gentoo Penguin off Elephant Island, 15/1/2025", m:"mixed media rough", dim:"41 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A3988-001.JPG" },
  { t:"Light-mantled Sooty Albatrosses 2026", m:"pencil rough", dim:"41 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A4055.JPG" },
  { t:"Chinstrap Penguins off Elephant Island, 15/1/2025", m:"pencil rough", dim:"41 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A4060.JPG" },
  { t:"Light-mantled Sooty Albatross 2/2/2026", m:"pencil rough", dim:"41 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A4063.JPG" },
  { t:"Humpback breaching, Gerlache Strait, 3/2/2026", m:"watercolour sketch", dim:"26 x 30 cm", price:"£50.00", a4n:"100", a4p:"45", s:PATH.gallery+"059A6223.JPG" },
  { t:"“Kitakitsune”, Nemuro, Hokkaido, Feb. 2025", m:"watercolour sketch", dim:"15 x 21 cm", price:"original not for sale", a4n:"100", a4p:"45", s:PATH.gallery+"059A9920.JPG" },
  { t:"White Pelicans Cape Kaliakra, May 2013", m:"pencil sketch", dim:"21 x 30 cm", price:"original not for sale", p:"Prints only on request", s:PATH.gallery+"059A9979.JPG" },
  { t:"Great-winged and Atlantic Petrels, 20/1/2025", m:"pencil sketch", dim:"30 x 41 cm", price:"£50.00", p:"Prints only on request", s:PATH.gallery+"Great-winged and Atlantic petrels.JPG" },
  { t:"Ross’s Gull Plymouth, March 2020", m:"watercolour sketch", dim:"14.5 x 21 cm", price:"SOLD", p:"Prints only on request", s:PATH.gallery+"MartinElliott - 9 of 19.JPG" },
  { t:"Desert Wheatear male, Mousehole harbour, 1/12/2026", m:"watercolour sketch", dim:"14.5 x 21 cm", price:"£50.00", p:"Prints only on request", s:PATH.gallery+"desi1.JPG" },
];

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
