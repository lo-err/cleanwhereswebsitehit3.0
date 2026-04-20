document.addEventListener('DOMContentLoaded', function () {
    new Splide('#mainCarousel', {
        type: 'loop',
        perPage: 1,
        perMove: 1,
        arrows: true,
        pagination: false,
        gap: 0,
        autoplay: false,
        speed: 400,
    }).mount();
});