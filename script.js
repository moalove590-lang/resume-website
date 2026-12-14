
$(document).ready(function () {

    // Animate homepage content
    $(".hero-content").hide().fadeIn(900);
    $(".hero-card").hide().fadeIn(1200);

    // Highlight the active navigation link
    let currentPage = window.location.pathname.split("/").pop();

    $(".navbar nav a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }
    });

    // Hover effect on homepage cards
    $(".info-card").hover(
        function () {
            $(this).css({
                "transform": "translateY(-5px)",
                "transition": "0.3s",
                "border-color": "#829b7d"
            });
        },
        function () {
            $(this).css({
                "transform": "translateY(0)",
                "border-color": "#e1e6df"
            });
        }
    );

});
