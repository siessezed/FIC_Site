$(document).ready(function(){

    $('#carrossel').slick({
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false
    });

    $('.btn-carrinho').hover(
        function () {
        $(this).css({
            'background-color': '#3d281fff',
            'cursor': 'pointer'
        });
        },
        function () {
        $(this).css('background-color', '#795C50');
        }
    );

});