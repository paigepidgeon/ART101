
let following = false;


$("#creature").click(function () {
  $(this).toggleClass("transformed");
  $("#status").text("The creature changed shape.");
});

$("#creature").hover(
  function () {
    $("#thought").stop(true, true).slideDown(300);
    $("#status").text("The creature revealed a thought.");
  },
  function () {
    $("#thought").stop(true, true).slideUp(300);
    $("#status").text("The thought disappeared.");
  }
);


$(document).keydown(function (event) {
  if (event.code === "Space") {
    following = !following; 
    if (following) {
      $("#creature").addClass("following");
      $("#status").text("The creature is now following your cursor. Press Space to stop.");
      $(document).mousemove(function (e) {
        if (following) {
          $("#creature").css({
            left: e.pageX - 60,
            top: e.pageY - 60
          });
        }
      });
    } else {
      $("#creature").removeClass("following");
      $("#status").text("The creature stopped following your cursor. Press Space to start.");
    }
  }
});
