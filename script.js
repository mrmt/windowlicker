var speed;
var w = document.getElementById('windowlicker');
function sc(){
	w.style.left = parseInt(w.style.left) - speed;
	if(parseInt(w.style.left) < -3600){ speed = 5; }
	if(parseInt(w.style.left) < -3700){ speed = 3; }
	if(parseInt(w.style.left) < -3800){ speed = 1; }
	if(parseInt(w.style.left) < -3900){ speed = 19; w.style.left = 0; }
	setTimeout('sc()', 50);
}
function init(){
	w = document.all ? document.all.windowlicker : document.getElementById("windowlicker");
	speed = 19;
	w.style.left = 0;
	setTimeout('sc()', 50);
}

init();