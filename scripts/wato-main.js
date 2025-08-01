$(window).on('load', function() {

// set to true wehn animation is playing
var animationIsPlayting = false;

//used for screen resizing delay
var resizeTimer;

//current position of the browser window
var scrollPosition;

// window object for screen resize function
$win = $(window);

// variables for metre and needle
var policyNavBtn = $('.play-the-odds-policies__navigation-list-item');
var policyNeedle = $('.play-the-odds-policies__img-needle');
var policyClickCount = 0;


var lastWindowWidth = $(window).width();


// animation assets
var $washer = $('.play-the-odds-policies__product-ani-washer');
var $watch = $('.play-the-odds-policies__product-ani-watch');
var $tent = $('.play-the-odds-policies__product-ani-tent');
var $door = $('.boxing-machine__door-ani-sprite-img');
var $box = $('.boxing-machine__box-ani-sprite-img');
var $arrow = $('.intro__sign-img-arrow');


var objectHeight;
var objectWidth;

var funnelHeight;
var doorAniHeight;

var slider1Height;
var slider2Height;
var slider3Height;
var slider1Width;
var slider1Offset;
var slider2Offset;
var slider3Offset;

var funnelOffset;
var doorOffset;

var objectYstep1;
var objectYstep2;
var objectYstep3;
var objectYstep4;
var objectYstep5;
var objectYstep6;
var objectYstep7;

//counter for product image swap
var imageSwap = 0;




//Master timeline which conntains all other timelines
var masterTl;



// click event for scroll down to section
$(".intro__sign-img02").click(function() {
    $('html, body').animate({
        scrollTop: $(".play-the-odds-policies__h2").offset().top
    }, 500);
});



// click event for scroll down to section
$(".play-the-odds-policies__products-ani-items-cta-link").click(function(e) {
    e.preventDefault();
    $('html, body').animate({
        scrollTop: $(".play-the-odds-policies__products-ani").offset().top
    }, 500);
});





// swaps product images when looped
function swapProductImages() {

  switch (imageSwap) {
    case 0:
    $('.image-swap-obj01').attr('src', 'images/wato-reward-roller.png');
      imageSwap++;
      break;
    case 1:
    $('.image-swap-obj02').attr('src', 'images/wato-reward-blender.png');
      imageSwap++;
      break;
    case 2:
    $('.image-swap-obj03').attr('src', 'images/wato-reward-espresso.png');
      imageSwap++;
      break;
    case 3:
    $('.image-swap-obj01').attr('src', 'images/wato-reward-mixer.png');
      imageSwap++;
      break;
    case 4:
    $('.image-swap-obj02').attr('src', 'images/wato-reward-voucher.png');
      imageSwap++;
      break;
    case 5:
    $('.image-swap-obj03').attr('src', 'images/wato-sliding-bbq.png');
      imageSwap++;
      break;
    case 6:
    $('.image-swap-obj01').attr('src', 'images/wato-reward-washing.png');
      imageSwap++;
      break;
    case 7:
    $('.image-swap-obj02').attr('src', 'images/wato-reward-watch.png');
      imageSwap++;
      break;
    case 8:
    $('.image-swap-obj03').attr('src', 'images/wato-reward-tent.png');
      imageSwap = 0;
      break;
  }

}





function createMasterTl(){
  masterTl = new TimelineMax();
  masterTl.add(objectTween('.play-the-odds-policies__product-ani-washer', 0),0);
  masterTl.add(objectTween('.play-the-odds-policies__product-ani-watch', 4.5),0);
  masterTl.add(objectTween('.play-the-odds-policies__product-ani-tent', 9),0);
}




function objectTween(mySelector, myDelay) {
  var anim = new TimelineMax({delay:myDelay, repeat:-1})
      anim
      .set(mySelector, { display:'block', scale:.1, rotation:0, y:0})
      .to(mySelector, .5, { y:objectYstep1, rotation:15, scale:1 })
      .to(mySelector, 2.5, { x:(slider1Width / 2) * 0.9, y:objectYstep2})
      .to(mySelector, 1, { rotation:-15, y:objectYstep3, ease:Bounce.easeOut })
      .to(mySelector, 4, {x:-Math.abs(slider1Width * 0.3),  y:objectYstep4 })
      .to(mySelector, 1, { rotation:15, y:objectYstep5, ease:Bounce.easeOut })
      .to(mySelector, 2.5, {x:slider1Width * 0.01,  y:objectYstep6 })
      .to(mySelector, .5, {x:0, y:objectYstep7, rotation:90, scale:.25 })
      .call(swapProductImages)
      .add(doorTween());

  return anim;
}






function doorTween() {
  var doorTl = new TimelineMax();
  doorTl
  .to($door, .5, {x:0,  y:-144 })
  .set($box, { zIndex: 4 })
  .set($('.boxing-machine__box-ani-sprite'), { zIndex: 4 })
  .to($box, 3, {y:doorAniHeight, scale:4, ease:Linear.easeNone })
  .to($door, .5, {x:0,  y:0 }, "-=2");
  return doorTl
}


var arrowTl = new TimelineMax({repeat:-1});
arrowTl
  .to($arrow, .5, {x:0,  y:15 })
  .to($arrow, .5, {x:0,  y:0 });





// on window resize rebuild the animation timlines and reset all objects
/*
$win.on('resize', function() {

    console.log('resize triggerd');
    alert('resize triggerd');

    //console.log('screensize change')


});
*/

var windowResizeWidth = $(window).width();

$(window).resize(function(){

  if($(this).width() != windowResizeWidth && animationIsPlayting == true ){


              masterTl.pause(0, true); //Go back to the start (true is to suppress events)

               $(".play-the-odds-policies__product-ani-washer").removeAttr("style");
               $(".play-the-odds-policies__product-ani-watch").removeAttr("style");
               $(".play-the-odds-policies__product-ani-tent").removeAttr("style");
               $(".boxing-machine__box-ani-sprite-img").removeAttr("style");
               $(".boxing-machine__door-ani-sprite-img").removeAttr("style");
               $(".boxing-machine__box-ani-sprite").removeAttr("style");

               imageSwap = 0;
               $('.image-swap-obj01').attr('src', 'images/wato-reward-washing.png');
               $('.image-swap-obj02').attr('src', 'images/wato-reward-watch.png');
               $('.image-swap-obj03').attr('src', 'images/wato-reward-tent.png');



               clearTimeout(resizeTimer);

               resizeTimer = setTimeout(function() {
                 calculateAnimationPositions(createMasterTl);
               }, 2000);



               windowResizeWidth = $(window).width();

    }

});






$win.scroll(function() {
  scrollPosition = $win.scrollTop();
  startAnimationPosition = ($('.slide-level1__inner-wrapper')).offset();


  if ( scrollPosition > (startAnimationPosition.top - $win.height()) && animationIsPlayting == false ){
    animationIsPlayting = true;

    calculateAnimationPositions(createMasterTl);
  }

});






// click function for animating the needle on meter
  policyNavBtn.on('click', function(){
    if ( $(this).hasClass('play-the-odds-policies__navigation-list-item--selected') ) {
      $(this).removeClass('play-the-odds-policies__navigation-list-item--selected');
      policyClickCount--;
    } else {
      $(this).addClass('play-the-odds-policies__navigation-list-item--selected');
      policyClickCount++;
    }

    switch (policyClickCount) {
    	case 1:
    		policyNeedle.css('transform', 'rotate(-77deg)');
    		break;
    	case 2:
    		policyNeedle.css('transform', 'rotate(-45deg)');
    		break;
    	case 3:
    		policyNeedle.css('transform', 'rotate(-15deg)');
    		break;
    	case 4:
    		policyNeedle.css('transform', 'rotate(15deg)');
    		break;
      case 5:
      	policyNeedle.css('transform', 'rotate(45deg)');
      	break;
      case 6:
        policyNeedle.css('transform', 'rotate(77deg)');
        break;
    	case 0:
    		policyNeedle.css('transform', 'rotate(-90deg)');
        break;
    }

  });



  function calculateAnimationPositions(callback) {

   objectHeight = $('.play-the-odds-policies__product-ani-washer').height();
   objectWidth = $('.play-the-odds-policies__product-ani-washer').width();

   funnelHeight = $('.play-the-odds-policies__products-ani').height();
   doorAniHeight = $('.boxing-machine__door-ani').height();

   slider1Height = ($('.slide-level1__inner-wrapper').height());
   slider2Height = ($('.slide-level2__inner-wrapper').height());
   slider3Height = ($('.slide-level3__inner-wrapper').height());
   slider1Width = ($('.slide-level1__inner-wrapper').width());
   slider1Offset = ($('.slide-level1__inner-wrapper')).offset();
   slider2Offset = ($('.slide-level2__inner-wrapper')).offset();
   slider3Offset = ($('.slide-level3__inner-wrapper')).offset();

   funnelOffset = ($('.play-the-odds-policies__products-ani')).offset();
   doorOffset = ($('.boxing-machine__door-ani')).offset();


   objectYstep1 = slider1Offset.top - funnelOffset.top + (slider1Height/2.2) - objectHeight;
   objectYstep2 = slider1Offset.top - funnelOffset.top + (slider1Height*.78) - objectHeight;
   objectYstep3 = slider2Offset.top - funnelOffset.top - (objectHeight / 1.3);
   objectYstep4 = slider2Offset.top - funnelOffset.top + (slider2Height*.68) - objectHeight;
   objectYstep5 = slider3Offset.top - funnelOffset.top - (objectHeight / 1.6);
   objectYstep6 = slider3Offset.top - funnelOffset.top + (slider3Height / 1.25) - objectHeight;
   objectYstep7 = doorOffset.top - funnelOffset.top;


   callback();

  }


  // Run code here, resizing has "stopped"
  //console.log("custom resizer end")
  //masterTl = new TimelineMax();
  //masterTl.add(objectTween('.play-the-odds-policies__product-ani-washer', 0),0);
  //masterTl.add(objectTween('.play-the-odds-policies__product-ani-watch', 4.5),0);
  //masterTl.add(objectTween('.play-the-odds-policies__product-ani-tent', 9),0);

  //createMasterTl();

  //masterTl.remove();
  //masterTl.invalidate();
  //masterTl.kill();

});
