$(function(){
    //slide
    let num = 0;
    setInterval(function(){
        num++;
        if(num>2) {num=0};
        $('.slide_wrapper').css('transform',`translateY(${-33.333*num}%)`)
    },3000)
    
    //popup
    $('#open').click(function(){
        $('.popup').addClass('active')
    })
    $('#close').click(function(){
        $('.popup').removeClass('active')
    })
})