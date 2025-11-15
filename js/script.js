// Envelope open/close
$(function(){
  var isOpen = false;
  $('.envelope').click(function(event){
    if (isOpen) {
      $(this).removeClass('open').addClass('closing');
      setTimeout(function(){
        $('.envelope').removeClass('closing');
      }, 3000);
      isOpen = false;
    } else {
      $(this).addClass('open');
      isOpen = true;
    }
  });
});

// ----- PRIZES (text + image) - In clockwise angular order starting from 0° -----
var prizes = [
  {text: "winter!", img: "img/winter.jpg"},     // 0: center 0° (range 330°–29°)
  {text: "asuka!", img: "img/aska.png"},        // 1: center 60° (range 30°–89°)
  {text: "giselle!", img: "img/giselle.jpg"},   // 2: center 120° (range 90°–149°)
  {text: "karina!", img: "img/karina.jpg"},     // 3: center 180° (range 150°–209°)
  {text: "jikjik!", img: "img/jikjik.jpg"},     // 4: center 240° (range 210°–269°)
  {text: "ningning!", img: "img/ning.jpg"}      // 5: center 300° (range 270°–329°)
];

// ----- SPIN LOGIC -----
var degree = 1800, clicks = 0;
let totalDeg = 0; // Declare outside to share scope

$('#spin').on('click', function (e) {
  e.stopPropagation();               // prevent envelope close
  clicks++;

  var newDeg = degree * clicks;

  // Fixed: Preselect random prize and force stop at its center position (no mismatch possible)
  var randomIndex = Math.floor(Math.random() * 6); // 0-5
  var segmentAngle = 360 / prizes.length;           // 60
  var halfSegment = segmentAngle / 2;               // 30
  var targetDeg = (360  - (randomIndex * segmentAngle)) % 360;

  totalDeg = newDeg + targetDeg; // Update the shared variable

  // spin animation
  $('#inner-wheel').css('transform', 'rotate(' + totalDeg + 'deg)');

  // Store the preselected index for later use (attached to the element)
  $('#inner-wheel').data('winningIndex', randomIndex);

  // tick sound effect (optional – you can add a <audio> tag)
  $('#wheel .sec').each(function () {
    var t = $(this);
    var c = 0, n = 700, interval = setInterval(function () {
      c++; if (c === n) clearInterval(interval);
      if (t.offset().top < 23.89) {
        $('#spin').addClass('spin');
        setTimeout(() => $('#spin').removeClass('spin'), 100);
      }
    }, 10);
  });
});

// ----- SHOW RESULT AFTER SPIN -----
$('#inner-wheel').on('transitionend', function () {
  // Use the preselected index (no angle calculation needed)
  var index = $(this).data('winningIndex');

  var prize = prizes[index];
  $('#prize-text').text(prize.text);
  $('#prize-img').attr('src', prize.img);
  $('#prize-modal').css('display', 'flex');   // show modal
});

// ----- CLOSE MODAL -----
$('.close, .modal').on('click', function (e) {
  if (e.target === this || $(e.target).hasClass('close')) {
    $('#prize-modal').css('display', 'none');
  }
});