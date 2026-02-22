var h1 = document.querySelector('.text');
var h1Text = h1.textContent;
var splitText = h1Text.split("");

var clutter = ""

var halfIndex = Math.floor(splitText.length / 2)

splitText.forEach((elem, idx) => {
    if (idx < halfIndex) {
        clutter += `<span class = "a">${elem}</span>`
    } else {
        clutter += `<span class = "b">${elem}</span>`
    }
})
h1.innerHTML = clutter;

var tl = gsap.timeline({
    repeat: -1,    
    yoyo: true,         
    repeatDelay: 0.5   
});

tl.from(".a", {
    y: -100,
    opacity: 0,
    duration: 0.7,
    stagger: 0.4,
    ease: "back.out(1.7)"


})
    .from(".b", {
        y: 100,
        opacity: 0,
        duration: 0.7,
        stagger: -0.4,
        ease: "back.out(1.7)"
    },"-=0.5");