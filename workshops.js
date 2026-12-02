var TINTS=['#BC5F38','#566A47','#D9941F','#9B2F4E','#40699B'];
var WORKSHOPS=[
{t:'Flower Pounding',s:['spring','summer']},
{t:'Botanical Paint Prints',s:['spring','summer']},
{t:'Botanical Line Drawings',s:['year-round']},
{t:'Japanese Rock Wrapping',s:['year-round']},
{t:'Creating Ikebana',s:['year-round']},
{t:'Earth Altars',s:['spring','summer','autumn']},
{t:'Air Plant Hangers',s:['year-round']},
{t:'Dried Herb Bundles',s:['year-round']},
{t:'Twig Stars',s:['winter']},
{t:'Wish Sticks',s:['winter','year-round']},
{t:'Forcing Amaryllis Bulbs',s:['winter']},
{t:'Mulling Spices',s:['autumn','winter']},
{t:'Elderberry Syrup',s:['autumn','winter']},
{t:'Lemon Verbena Tea &amp; Sachets',s:['summer','autumn']},
{t:'Rose Sugar Scrub',s:['year-round']},
{t:'Plant-Based Face Serum',s:['year-round']},
{t:'The Five Tastes',s:['year-round']},
{t:'Dandelions',s:['spring']},
{t:'Brain Foods',s:['year-round']},
{t:'Hummingbird Feeders',s:['spring','summer']}
];
function tileHTML(w,i){
  var tint=TINTS[i%TINTS.length];
  return '<a class="tile" href="/book.html">'+
    '<div class="art" style="background:'+tint+'"><span>Photo to come</span></div>'+
    '<div class="cap"><h3>'+w.t+'</h3><p>'+w.s.join(' &middot; ')+'</p></div></a>';
}
