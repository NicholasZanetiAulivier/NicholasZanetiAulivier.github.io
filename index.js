
var carousel = new bootstrap.Carousel(document.getElementById("#mycarousel"));

setInterval(
    () => carousel.next(), 1000
);