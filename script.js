window.onresize = screen;
window.onload = screen;
function screen() {
w = window.innerWidth;
h = window.innerHeight;
document.getElementById("size").innerHTML= "width: "+ w + " px \n" +"\nHeight:" + h +" px \n"
}