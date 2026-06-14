
const sr = ScrollReveal({

    reset: true,

    distance: '60px',

    duration: 2500,

    delay: 400

});
sr.reveal('.header',{delay:1000, origin:'top'})
sr.reveal('.basic', {delay:2000,origin:'left'})
sr.reveal('.professional', {delay:2500,origin:'bottom'})
sr.reveal('.master', {delay:3000,origin:'right'})