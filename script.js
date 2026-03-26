var a=5;
document.write(typeof(a)+ "<br>")
var b='5';
document.write(typeof(b)+ "<br>")
var c=false;
document.write(typeof(c)+ "<br>")
var d = {"name":"Anan"}
document.write(typeof(d)+ "<br>")
var e;
document.write(typeof(e)+ "<hr>")
function wish()
{
    var greeting;
    var time = new Date().getHours();
    if (time < 10)
       {
        greeting = "Good Morning"
        }
        else if (time < 20 )
        {
            greeting = "Good Day"
        }
        else
        {
            greeting = "Good Evening"
        }
 document.getElementById("hour").innerHTML = "Current hour is :" + time;
 document.getElementById("greet").innerHTML = greeting;
}
var i=0;
while (i<5)
    {
        var n=Math.round(Math.random()*100);
        document.write(n+"<br>");
        i=i+1;
    }
