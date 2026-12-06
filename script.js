$(document).ready(function () {

    // Display current year in footer
    $("#year").text(new Date().getFullYear());

    // Smooth scrolling
    $("a").on("click", function () {
        $(this).css("transition", "0.3s");
    });

    // Animation when page loads
    $(".interest-card, .resume-block, .bio-section").each(function (index) {
        $(this).css({
            opacity: 0,
            position: "relative",
            top: "15px"
        });

        $(this).delay(index * 100).animate({
            opacity: 1,
            top: 0
        }, 500);
    });

    // Print functionality
    $(".print").click(function () {
        window.print();
    });

});
