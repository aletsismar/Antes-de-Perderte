gsap.registerPlugin(ScrollTrigger);

//Variable de la sección
let section = document.getElementById("poem-section");

//Variable de la máscara
let masks = document.querySelectorAll(".poem-mask");

//Variable vacía, sin valor
let timeline; 

timeline = gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=2500", //Una vez que termine de sumar hasta 2500 se acaba el trigger
        scrub: 1,
        pin: true,
        markers: true
    }
});

timeline.to(masks, {
    xPercent: 102,
    stagger: 0.7, //Delay para que no se muestren todas las lineas al mismo tiempo
    ease: "none"
})