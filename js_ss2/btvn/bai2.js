let nameBook = prompt("hãy nhập tên sách") ;
let authorBook = prompt("teen tác giả") ;
let numberBook = Number( prompt("số lượng")) ;
document.write(`${nameBook} duy đẹp trai <br>`) ;
if (numberBook <= 10) {
    document.write(`ít sách`) ;
} else if (numberBook > 10 && numberBook <= 20) {
    document.write(`vừa sách`) ;
} else if (numberBook > 20) {
    document.write(`nhiều sách`) ;
}