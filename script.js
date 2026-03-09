// var arr = ["sar", "d", "ok", "var",]
// var num = [2,31234,4231,1,2,3,9,2,1]
// // num.sort((a,b) => a - b);
// num.sort().reverse();
// console.log(num);


var st  = prompt("Sozlar yozing").trim().toLowerCase();

var nd = prompt("Qanday tartibda joylashsin").trim().toLowerCase();

st = st.split(" ");



if (nd == "a-z") {

    st.sort();

}
 else if (nd == "z-a") {

    st.sort().reverse();

}

console.log(st);