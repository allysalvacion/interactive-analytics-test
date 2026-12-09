window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
  window.Script1 = function()
  {
    console.log("escape_room_started");

    gtag('event', 'interactive_started', {
      interactive_name: 'TEST'
    });
  }

  window.Script2 = function()
  {
    console.log("escape_room_completed");

    gtag('event', 'interactive_completed', {
      interactive_name: 'TEST'
    });
  }

};
