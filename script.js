// var poluzunligi = +prompt("Xona uzunligini yozing").trim();
// var balandlik = +prompt("Xona balandligini yozing").trim();
// var eni = +prompt("Xona enini yozing").trim();

// var ayiriladiganYuz = 0;

// var oyna = prompt("Xonada oyna bormi? (bor/yoq)").trim();
// if (oyna == "bor") {
//     var oynauz = +prompt("Oynaning yuzini yozing")
//     ayiriladiganYuz = ayiriladiganYuz + oynauz;
// }

// var eshik = prompt("Xonada eshik bormi?").trim();
// if (eshik == "bor") {
//     var eshikuz = +prompt("Eshik yuzini yozing")
//     ayiriladiganYuz = ayiriladiganYuz + eshikuz;
// }

// var result = poluzunligi * eni;

// var total = result - ayiriladiganYuz;

// alert("Xona " + total + "m kv")









var poluzunligi = +prompt("Xona uzunligini yozing");
var eni = +prompt("Xona enini yozing");

if (poluzunligi != poluzunligi || eni != eni) {
    alert("Notogri kiritildi");
} else {

    var result = poluzunligi * eni;
    
    var ayiriladiganYuz = 0;

    var oyna = prompt("Xonada oyna bormi? (bor/yoq)");

    if (oyna == "bor") {
        var oynauz = +prompt("Oynaning yuzini yozing");

        if (oynauz != oynauz) {
            alert("Notogri kiritildi");
        } else {
            ayiriladiganYuz = ayiriladiganYuz + oynauz;
        }
        
    }

    var eshik = prompt("Xonada eshik bormi?");

    if (eshik == "bor") {
        var eshikuz = +prompt("Eshik yuzini yozing");

        if (eshikuz != eshikuz) {
            alert("Notogri kiritildi");
        } else {
            ayiriladiganYuz = ayiriladiganYuz + eshikuz;
        }
    }

    var total = result - ayiriladiganYuz;

    alert("Xona " + total + " m kv");
}