// Variable to track if the creature is following the cursor
let following = false;

// Click event: Toggle the creature's shape and update status
$("#creature").click(function () {
  $(this).toggleClass("transformed");
  $("#status").text("The creature changed shape.");
});

// Hover event: Show/hide the thought bubble and update status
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

// Keyboard event: Press Space to toggle cursor-following mode
$(document).keydown(function (event) {
  if (event.code === "Space") {
    following = !following; // Toggle the following state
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
