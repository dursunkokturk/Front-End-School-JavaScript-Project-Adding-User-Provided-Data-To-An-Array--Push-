/*

Asagida baslangicta bazi sehirlerin bulunduğu bir dizi vardir.

let cities = ["İstanbul", "Ankara", "İzmir"];

    Kullanicidan prompt ile bir sehir adi aliniz
    Alinan bu sehir adini dizinin sonuna ekleyiniz

Guncel diziyi console'a yazdiriniz.

*/

let city = prompt("Lütfen Bir Şehir Adı Giriniz")
let cities = ["İstanbul", "Ankara", "İzmir"];

cities.push(city);
console.log(cities)