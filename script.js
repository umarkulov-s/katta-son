// var a = Math.trunc(prompt("Date kiriting")).trim();


// var b = prompt("date kiriting masalan: day, month, year hour....").trim();

var over = prompt("Sanani kiriting");

var splites = over.split("-");

var day = Math.trunc(splites[0]);
var month = Math.trunc(splites[1]);
var year = Math.trunc(splites[2]);

var ask = prompt("qaysi sanani bimqochligingizni yozing [day,month yoki year]4").toLowerCase();

switch(ask){

case "day":
alert("Day : " + day);
break;

case "month":
alert("Month : " + month);
break;

case "year":
alert("Year : " + year);
break;

default:
alert("Notogri soz yozildi");

}