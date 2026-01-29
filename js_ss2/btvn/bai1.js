let nameBook = prompt("hãy nhập tên sách") ;
let authorBook = prompt("tên tác giả") ;
let numberBook = Number( prompt("sô lượng sách")) ;
document.write(`${nameBook} <br>`) ;
if (newYear - numberBook == 0) {
    document.write(`${nameBook} là sách mới`) ;
} else if (newYear - numberBook <= 5) {
    document.write(`${nameBook} là sách khá mới`) ;
} else {
    document.write(`${nameBook} là sách cũ`) ;
}