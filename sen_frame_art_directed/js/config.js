
/* ========= EDIT YOUR CONTENT HERE ========= */
const SITE={
 whatsapp:"0764412287",   // digits only, with country code: 947XXXXXXXX
 email:"senhee08@gmail.com",
 heroVideo:"",  // e.g. "media/hero.mp4" (short, muted, under 5 MB)
 social:{Instagram:"https://instagram.com/sen_frame",Facebook:"",TikTok:""}
};
/* title, short description, deliverables, image path */
const SERVICES=[
["Mobile Videography","Polished, stabilised smartphone films made for social media.","Reels, TikTok, Shorts, walkthroughs, food videos, adverts, event highlights",""],
["Drone Photography & Videography","Aerial views that show a place and its surroundings.","4K video, photos, property and destination showcases, establishing shots",""],
["Business & Tourism Promotional Content","Give potential guests a reason to imagine themselves staying at your property.","Property and brand films, room and pool tours, booking and website video",""],
["Creative Editing & Post-Production","Footage shaped into a finished story.","Colour grading, sound design, music sync, platform formats",""]];
const INDUSTRIES=[
["Hotels & Resorts","Showcase the experience before guests even arrive.","Property films, aerials, rooms, pools, gardens, dining and lifestyle reels."],
["Villas & Holiday Stays","Let guests picture their stay.","Walkthroughs, beachfront and surroundings, vertical reels for villas, cabanas and Airbnbs."],
["Tourism & Travel","Show the destination from a perspective worth discovering.","Landscape and experience films for destinations, retreats and tour operators."],
["Restaurants & Cafés","Make your atmosphere and food impossible to scroll past.","Food and menu clips, interiors, ambience and promotional reels."],
["Events & Functions","Turn meaningful moments into lasting visual stories.","Weddings, ceremonies, festivals and launches: highlights, aerials, reels, behind the scenes."],
["Corporate & Business","Show customers why to choose you.","Brand, product and location videos, grand openings, social adverts."],
["Real Estate & Property","Help buyers understand the property and its setting.","Aerial stills, land and location views, architecture and walkthroughs."]];
/* title, categories (| separated), location, description, thumbnail, video (mp4 path or YouTube embed URL) */
const C=["Drone Cinematography","Tourism & Hospitality","Mobile Videography","Events","Business & Commercial"];
const PROJECTS=[
["Lake Life Villa",C[0]+"|"+C[1]+"|"+C[2],"Balangoda","Interiors, property and surrounding landscape.","",""],
["Glowmark / CR & FC Walk",C[3]+"|"+C[4],"Sri Lanka","Commercial event coverage.","",""],
["Weragoda Perahera",C[3],"Weragoda","Cultural and religious event footage.","",""],
["Flower-dropping coverage",C[0]+"|"+C[3],"Balapitiya and Ahungalla","Aerial ceremony coverage.","",""],
["St Clair and Bomburu Ella",C[0],"Hill country","Scenic destination footage.","",""],
["Madu River",C[0]+"|"+C[1],"Balapitiya","Tourism and nature footage.","",""],
["Mount Lavinia coast",C[0],"Mount Lavinia","Cinematic coastal footage.","",""],
["Hill country villa",C[0]+"|"+C[1],"Nuwara Eliya","Villa footage.","",""]];
const TESTIMONIALS=[ /* ["Quote","Name, business"] */ ];


/* ===== PROMOTION ===== Set active:true and a discount to show it. It hides itself after "until". Preview: index.html?preview */
const PROMO={active:false,
 image:"assets/images/promotion-poster.jpg",
 label:"LIMITED-TIME OFFER",
 heading:"Give Your Business a Fresh Perspective.",
 description:"Discover special introductory offers on selected mobile videography, drone photography and cinematic content packages.",
 discount:"",        // number only, e.g. "15"
 validity:"",        // text shown, e.g. "Valid until 31 January 2027"
 until:"",           // last day, YYYY-MM-DD
 cta:"CLAIM YOUR OFFER",
 whatsappLink:""     // e.g. "https://wa.me/947XXXXXXXX?text=Offer"; empty uses SITE.whatsapp
};
