// =============================
// Portfolio Website Script
// =============================

// Navbar Background on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.style.background = "rgba(10,10,20,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";
    } else {
        header.style.background = "rgba(15,15,20,.75)";
        header.style.boxShadow = "none";
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Scroll Reveal Animation
const reveals = document.querySelectorAll("section");

function revealSection(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < trigger){
            section.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealSection);
revealSection();

// Back To Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 400){
        topBtn.classList.add("active");
    }else{
        topBtn.classList.remove("active");
    }

});

topBtn.onclick = ()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// Project Card Hover
const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;

        card.style.background=
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(139,109,255,.25),
        #171727)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="#171727";

    });

});

// Typing Effect
const title=document.querySelector(".hero h2");

const text="UX/UI Designer ";

let index=0;

function typing(){

    if(index<text.length){

        title.textContent+=text.charAt(index);

        index++;

        setTimeout(typing,70);

    }

}

title.textContent="";

typing();