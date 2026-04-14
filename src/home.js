// 1. Import the image at the top
import homeImage from "../img/pexels-cesar-o-neill-26650613-34711204.jpg";


/*below is innerHTML method. while learning I realised that it is prone to xss attacks. its just for demonstration. i am going to use different method as createElement*/
/* export function loadHome() {
     const homeContainer = document.getElementById("content");
     homeContainer.innerHTML = `
     <div class="mainHomeContent">
       <div class="imgCont">
         <img class="anchorImg"
           src="${homeImage}" 
           alt="Nothing But Shakes Hero"
         />
       </div>
       <div class="mainText">
         Premium ingredients. Hand-spun. Every single time. Welcome to Nothing But Shakes.
       </div>
     </div>
     `;
 }
*/
/*Using Manual Dom Creation*/
export function loadHome() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const mainHome = document.createElement("div");
    mainHome.classList.add("mainHomeContent");

    const imgCont = document.createElement("div");
    imgCont.classList.add("imgCont");

    const anchorImg = document.createElement("img");
    anchorImg.classList.add("anchorImg");
    anchorImg.src = homeImage;
    anchorImg.alt = "Nothing But Shakes Hero Image";
    imgCont.appendChild(anchorImg);

    const mainText = document.createElement("div");
    mainText.classList.add("mainText");
    mainText.textContent = "Premium ingredients. Hand spun every single time. Welcome to Nothing But Shakes where every sip tastes like fantasy!";

    mainHome.appendChild(imgCont);
    mainHome.appendChild(mainText);
    content.appendChild(mainHome);
}