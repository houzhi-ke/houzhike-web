$(function(){

// todayDate
let todayDateSpan =$('#todayDate');
let todayDate = new Date();
let dateString = todayDate.toDateString(); 
todayDateSpan.text(dateString); 

// pull html elements 
let expandName = $('#expandName');
let originalText = expandName.text();
let night = $('.night');
let day = $('.day');


let research = $('#research');
let researchElaborate = $('#researchElaborate');
let code = $('#code');
let codeElaborate = $('#codeElaborate');
let art = $('#art');
let artElaborate = $('#artElaborate');


// functions:
// change & reset text 
function textExpand(){
    expandName.text('柯厚植')
};
function resetText(){
    expandName.text(originalText);  
};
function textElaborate(){
    expandName.text('it means [tree]- deeply root into the ground, or, widely speard over the world')
};

// day-night mode switch
function nightModeOn() {
    // body
    $('body').css({
        'background-color': 'black',
        'color': 'white'
    });

    // header
    $('.header').css('background-color', 'black');

    // links
    $('.link').css('color', 'lightgrey');
    $('.link').hover(
        function () { $(this).css('color', 'rgba(255, 100, 100, 0.6)'); },
        function () { $(this).css('color', 'rgb(70, 60, 60)'); }
    );

    // nav links
    $('.navlink a:link').css('color', 'rgb(70, 60, 60)');
    $('.navlink a:visited').css('color', 'lightgrey');
    $('.navlink a:hover').css('color', 'darkgray');
    $('.navlink a:active').css('color', 'lightgrey');

    // active nav link
    $('.navlink a.active').css('color', 'white');

    // navbar
    $('#navbar').css('border-top', '1px solid rgb(244, 244, 244)');

    // flex containers
    $('.flex-container, .flex-item').css('border', '1px solid darkgrey');

    // arrow up
    $('#arrowUp').css('border-top', '1px solid white');
    $('#arrowUp').hover(
        function () { $(this).css('color', 'white'); },
        function () { $(this).css('color', ''); }
    );
    $('#arrowUp').on('active', function () {
        $(this).css('color', 'white');
    });

    // icon color change
    $('.day svg .cls-1, .day svg .cls-2').css({
    fill: 'white',
    stroke: 'rgba(255, 255, 255, 0.7)'
    });
}
function dayModeOn() {
    // body
    $('body').css({
        'background-color': '#fffefa',
        'color': 'black'
    });

    // header
    $('.header').css('background-color', '#fffefa');

    // links
    $('.link').css('color', 'darkgrey');
    $('.link').hover(
        function () { $(this).css('color', 'rgba(255, 100, 100, 0.6)'); },
        function () { $(this).css('color', 'darkgrey'); }
    );

    // nav links
    $('.navlink a:link').css('color', 'rgba(50, 50, 50, 0.3)');
    $('.navlink a:visited').css('color', 'darkgrey');
    $('.navlink a:hover').css('color', 'darkgrey');
    $('.navlink a:active').css('color', 'darkgrey');

    // active nav link
    $('.navlink a.active').css('color', 'black');

    // navbar
    $('#navbar').css('border-top', '1px solid black');

    // flex containers
    $('.flex-container, .flex-item').css('border', '1px solid lightkgrey');

    // arrow up
    $('#arrowUp').css('border-top', '1px solid black');
    $('#arrowUp').hover(
        function () { $(this).css('color', 'black'); },
    );
    $('#arrowUp').on('active', function () {
        $(this).css('color', 'black');
    });

    // icon color change
    $('.day svg .cls-1, .day svg .cls-2').css({
    fill: 'white',
    stroke: 'rgba(50, 50, 50, 0.3)'
    });
}

// event handlers
    expandName.on('mouseover', textExpand);
    expandName.on('mouseout', resetText);
    expandName.on ('click', textElaborate)

    research.on('mouseenter', function () {
    researchElaborate.stop(true, true).show(1500);
    });

    code.on('mouseenter', function () {
    codeElaborate.stop(true, true).slideDown(1500);
    });

    art.on('mouseenter', function () {
    artElaborate.stop(true, true).fadeIn(1500);
    });

// day & night switch 
    night.on('click',nightModeOn);
    day.on('click',dayModeOn);

});