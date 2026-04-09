$('#btn-search-1').click(function(){
    $('.form-search-hidden').toggle('blink');
})
$('#btn-search-2').click(function(){
    $('.form-search-hidden').toggle('blink');
})
$('#search-close').click(function(){
    $('.form-search-hidden').toggle('blink');
})
$('#btn-nav').click(function(){
    $('#menu').toggle('slide')
    // $('.bar-icon').toggle('slide');
})
$('#menu-close').click(function(){
    $('#menu').toggle('slide')
    // $('.bar-icon').toggle('slide');
})
$('#btn-sidebar').click(function(){
    $('#sidebar').toggle('slide');
})
$('#sidebar-close').click(function(){
    $('#sidebar').toggle('slide');
})
$('.form-search-hidden').css('display','none');
var vw=$('.video').width();
vw=parseInt(vw,10);
var vh=vw*9/16;
$('.video').height(vh);
$(window).resize(function(){
    var vw=$('.video').width();
    vw=parseInt(vw,10);
    var vh=vw*9/16;
    $('.video').height(vh);
    if ($(window).width()>=992)
    {
        $('#menu').css('display','block');
        $('#menu-close').css('display','none');
        $('#sidebar').css('display','block');
        
    }
    else
    {
        $('#menu').css('display','none');
        $('#menu-close').css('display','block');
        $('#sidebar').css('display','none');
        
    } 
})
$(document).ready(function()
{
      $('#bestseller1').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 3
          },
          1199:
          {
            items: 3
          }
        }
      })
})
$(document).ready(function()
{
      $('#bestseller2').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 3
          },
          1199:
          {
            items: 3
          }
        }
      })
})
$(document).ready(function()
{
      $('#bestseller3').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 2
          },
          1199:
          {
            items: 3
          }
        }
      })
})
$(document).ready(function()
{
      $('#bestseller4').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 2
          },
          1199:
          {
            items: 3
          }
        }
      })
})
$(document).ready(function()
{
      $('#course-review').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 1
          },
          1199:
          {
            items: 1
          }
        }
      })
})
$("#timer-1").countdown("2027/01/03 23:59:59", function (t) {
    $("#timer-1").html(        
        '<div class="box">'+'<div class="date">' + t.days + '</div>'+'<div class="date-title">'+'<h4> ngày</h4></div></div>'
        + '<div class="box">'+'<div class="date">' + t.hours + '</div>'+'<div class="date-title">'+'<h4> giờ</h4></div></div>'
        + '<div class="box">'+'<div class="date">' + t.minutes + '</div>'+'<div class="date-title">'+'<h4> phút</h4></div></div>'
        + '<div class="box">'+'<div class="date">' + t.seconds + '</div>'+'<div class="date-title">'+'<h4> giây</h4></div></div>'
    );
});
$(document).ready(function()
{
      $('#user-review').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 1
          },
          991: {
            items: 2
          },
          1199:
          {
            items: 2
          }
        }
      })
})
$(document).ready(function()
{
      $('#news').owlCarousel({
        margin: 10,
        loop: true,
        responsive: {
          0: {
            items: 1
          },
          767: {
            items: 2
          },
          991: {
            items: 3
          },
          1199:
          {
            items: 3
          }
        }
      })
})
$(window).scroll(function(){
  if($(window).width()>992)
  {
    if($(window).scrollTop()>160)
    {
      $('#menu').css({'position':'fixed','top':'0','width':'100%','z-index':'10000'});
    }
    else
    {
      $('#menu').css({'position':'static'});
    }
  }
  else
  {
      $('#menu').css({'position':'static'});
  }
})
document.addEventListener("click", function (e) {

  // NÚT +
  if (e.target.closest(".btn-plus")) {
    const box = e.target.closest(".count-box");
    const qtyInput = box.querySelector(".qty");
    qtyInput.value = Number(qtyInput.value) + 1;
  }

  // NÚT -
  if (e.target.closest(".btn-minus")) {
    const box = e.target.closest(".count-box");
    const qtyInput = box.querySelector(".qty");
    if (qtyInput.value > 0) {
      qtyInput.value = Number(qtyInput.value) - 1;
    }
  }

});


