/* counter start */

$.fn.jQuerySimpleCounter = function( options ) {
    var settings = $.extend({
        start:  0,
        end:    100,
        easing: 'swing',
        duration: 400,
        complete: ''
    }, options );

    var thisElement = $(this);

    $({count: settings.start}).animate({count: settings.end}, {
        duration: settings.duration,
        easing: settings.easing,
        step: function() {
            var mathCount = Math.ceil(this.count);
            thisElement.text(mathCount);
        },
        complete: settings.complete
    });
};


$('#number1').jQuerySimpleCounter({end: 12,duration: 3000});
$('#number2').jQuerySimpleCounter({end: 55,duration: 3000});
$('#number3').jQuerySimpleCounter({end: 359,duration: 2000});
$('#number4').jQuerySimpleCounter({end: 246,duration: 2500});



  /* slider start*/

  flag = 0;

  function imageSlides(x){
      flag = flag + x;
      slidesShow(flag)
  }
  
  slidesShow(flag)
  
  function slidesShow(num){
      var getSlides = document.getElementsByTagName("img");
      for (let i = 0; i < getSlides.length; i++) {
          const element = getSlides[i];
          element.classList.remove("active")
      }
      if(num >= getSlides.length){
          flag = 0;
          num = 0
      }
      else if (num < 0){
          flag = getSlides.length -1;
          num = getSlides.length -1;
      }
      getSlides[num].classList.add("active")
  }

  /* accordian start */
jQuery('.accordion dt').click(function() {
    jQuery(this).find('i').toggleClass('fa-info-circle fa-times').closest('dt').next()
    .slideToggle().siblings('.accordion_content').slideup();
  });
  
  jQuery('.accordion_content').hide();
  
  // Shows first "dt"
  // $("dd").hide().first().show();
  