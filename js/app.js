/*==================================================
FRENCHIE FINDER
APPLICATION SHELL v1.0
Builds the Homepage UI
==================================================*/

(function(){

const FRENCHIE_CONFIG={

siteName:"French Bulldog Names",

siteUrl:"/",

categories:[

{
title:"Male",
icon:"🐶",
slug:"male-french-bulldog-names",
description:"Strong and masculine Frenchie names."
},

{
title:"Female",
icon:"🌸",
slug:"female-french-bulldog-names",
description:"Beautiful names for girl French Bulldogs."
},

{
title:"Cute",
icon:"❤️",
slug:"cute-french-bulldog-names",
description:"Cute and adorable French Bulldog names."
},

{
title:"Funny",
icon:"😂",
slug:"funny-french-bulldog-names",
description:"Funny names that make everyone smile."
},

{
title:"Unique",
icon:"⭐",
slug:"unique-french-bulldog-names",
description:"Rare and uncommon Frenchie names."
},

{
title:"French",
icon:"🇫🇷",
slug:"french-french-bulldog-names",
description:"Authentic French inspired names."
},

{
title:"Royal",
icon:"👑",
slug:"royal-french-bulldog-names",
description:"Elegant royal-inspired names."
},

{
title:"Food",
icon:"🍔",
slug:"food-inspired-french-bulldog-names",
description:"Food inspired French Bulldog names."
},

{
title:"Celebrity",
icon:"🎬",
slug:"celebrity-french-bulldog-names",
description:"Names inspired by famous people."
}

],

colors:[

"Blue",
"Fawn",
"Cream",
"Black",
"White",
"Brindle",
"Pied",
"Lilac"

],

letters:[

"A","B","C","D","E","F","G",
"H","I","J","K","L","M",
"N","O","P","Q","R","S",
"T","U","V","W","X","Y","Z"

]

};

document.addEventListener("DOMContentLoaded", init);

function init(){

const app=document.getElementById("frenchie-app");

if(!app) return;

app.innerHTML=getHomePage();

buildCategories();

buildColors();

buildLetters();

}

function getHomePage(){

return `

<div class="ff-app">

<header class="ff-hero">

<div class="ff-container">

<span class="ff-badge">
🇫🇷 French Bulldog Name Finder
</span>

<h1>

French Bulldog Names

</h1>

<p>

Discover thousands of cute, unique, funny and French-inspired names for your French Bulldog.

</p>

<div class="ff-search">

<input
id="ffSearch"
type="text"
placeholder="Search a French Bulldog name..."
>

<button id="ffSearchButton">

Search

</button>

</div>

<div class="ff-popular-searches">

<span>Popular:</span>

<a href="/male-french-bulldog-names/">Male</a>

<a href="/female-french-bulldog-names/">Female</a>

<a href="/cute-french-bulldog-names/">Cute</a>

<a href="/funny-french-bulldog-names/">Funny</a>

<a href="/unique-french-bulldog-names/">Unique</a>

</div>

</div>

</header>

<section class="ff-section">

<div class="ff-container">

<h2>

Browse by Category

</h2>

<div id="ffCategories"

class="ff-grid">

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Browse by Coat Color

</h2>

<div id="ffColors"

class="ff-grid">

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Browse A-Z

</h2>

<div id="ffLetters"

class="ff-grid letters">

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Featured French Bulldog Name

</h2>

<div id="ffFeatured">

Coming Soon

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Quick Name Finder

</h2>

<div id="ffQuickFinder">

Coming Soon

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Trending French Bulldog Names

</h2>

<div id="ffTrending">

Coming Soon

</div>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

How to Choose a French Bulldog Name

</h2>

<p>

Choosing the perfect French Bulldog name is easier when you consider your puppy's personality, coat color, size, and unique characteristics. Explore thousands of carefully selected Frenchie names using our interactive finder.

</p>

</div>

</section>

<section class="ff-section">

<div class="ff-container">

<h2>

Frequently Asked Questions

</h2>

<div id="ffFaq">

Coming Soon

</div>

</div>

</section>

</div>

`;

}

	function buildCategories(){

const container=document.getElementById("ffCategories");

if(!container) return;

container.innerHTML="";

FRENCHIE_CONFIG.categories.forEach(cat=>{

container.innerHTML+=`

<a class="ff-card"

href="/${cat.slug}/">

<div class="ff-icon">

${cat.icon}

</div>

<h3>

${cat.title}

</h3>

<p>

${cat.description}

</p>

</a>

`;

});

}



function buildColors(){

const container=document.getElementById("ffColors");

if(!container) return;

container.innerHTML="";

FRENCHIE_CONFIG.colors.forEach(color=>{

container.innerHTML+=`

<a class="ff-card"

href="/${color.toLowerCase()}-french-bulldog-names/">

<h3>

${color}

</h3>

</a>

`;

});

}



function buildLetters(){

const container=document.getElementById("ffLetters");

if(!container) return;

container.innerHTML="";

FRENCHIE_CONFIG.letters.forEach(letter=>{

container.innerHTML+=`

<a class="ff-letter"

href="/french-bulldog-names-starting-with-${letter.toLowerCase()}/">

${letter}

</a>

`;

});

}
	
})();