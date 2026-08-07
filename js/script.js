// ===============================
// SMOOTH SCROLL
// ===============================


document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});




// ===============================
// HEADER BLUR ON SCROLL
// ===============================


const header = document.querySelector("header");


window.addEventListener("scroll", ()=>{


    if(window.scrollY > 50){

        header.style.background =
        "rgba(8,8,8,0.85)";

        header.style.padding =
        "15px 0";

    }

    else{

        header.style.background =
        "transparent";

        header.style.padding =
        "25px 0";

    }


});




// ===============================
// REVEAL ANIMATION
// ===============================


const observer = new IntersectionObserver(

(entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add(
                "show"
            );


        }


    });


},

{

    threshold:0.15

}

);



const hiddenElements =
document.querySelectorAll(
"section, .card, .project, .skill"
);



hiddenElements.forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});




// ===============================
// COUNTER ANIMATION
// ===============================


const counters =
document.querySelectorAll(
".stats h2"
);



let started = false;



function startCounter(){


    if(started) return;


    const section =
    document.querySelector(".stats");


    const position =
    section.getBoundingClientRect()
    .top;


    if(position < window.innerHeight){


        started=true;


        counters.forEach(counter=>{


            const value =
            counter.innerText;


            counter.innerText="0";


            let number =
            parseInt(
                value
            );


            let count=0;



            let timer =
            setInterval(()=>{


                count += Math.ceil(
                    number / 40
                );


                if(count >= number){


                    counter.innerText =
                    value;


                    clearInterval(timer);


                }


                else{


                    counter.innerText =
                    count + (value.includes("+") ? "+" : value.includes("%") ? "%" : "");


                }


            },40);



        });



    }



}



window.addEventListener(
"scroll",
startCounter
);




// ===============================
// BUTTON RIPPLE EFFECT
// ===============================


const buttons =
document.querySelectorAll(".btn");



buttons.forEach(button=>{


    button.addEventListener(
    "mouseenter",
    ()=>{


        button.style.transform =
        "translateY(-5px) scale(1.03)";


    });



    button.addEventListener(
    "mouseleave",
    ()=>{


        button.style.transform =
        "translateY(0) scale(1)";


    });


});




// ===============================
// MOUSE GLOW EFFECT
// ===============================


const glow =
document.createElement(
"div"
);



glow.classList.add(
"mouse-glow"
);



document.body.appendChild(
glow
);



document.addEventListener(
"mousemove",
(e)=>{


    glow.style.left =
    e.clientX + "px";


    glow.style.top =
    e.clientY + "px";


});




// ===============================
// ACTIVE MENU
// ===============================


const sections =
document.querySelectorAll(
"section"
);


const menuLinks =
document.querySelectorAll(
"nav a"
);



window.addEventListener(
"scroll",
()=>{


    let current="";


    sections.forEach(section=>{


        const sectionTop =
        section.offsetTop - 150;


        if(scrollY >= sectionTop){

            current =
            section.getAttribute("id");

        }


    });



    menuLinks.forEach(link=>{


        link.style.color =
        "#888";


        if(
        link.getAttribute("href")
        === "#" + current
        ){


            link.style.color =
            "#c7ff00";


        }


    });


});




// ===============================
// FORM MESSAGE
// ===============================


const form =
document.querySelector("form");



if(form){


form.addEventListener(
"submit",
(e)=>{


    e.preventDefault();


    alert(
    "Дякую! Ваше повідомлення відправлено."
    );


    form.reset();


});


}




// ===============================
// PAGE LOADER
// ===============================


window.addEventListener(
"load",
()=>{


    document.body.classList.add(
        "loaded"
    );


});
// ===============================
// BURGER MENU
// ===============================


const burger = document.querySelector(".burger");

const menu = document.querySelector(".nav-menu");


if(burger){


burger.addEventListener("click",()=>{


    burger.classList.toggle("active");

    menu.classList.toggle("active");


});

}



// CLOSE MENU AFTER CLICK


document.querySelectorAll(".nav-menu a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        burger.classList.remove("active");

        menu.classList.remove("active");


    });


});
