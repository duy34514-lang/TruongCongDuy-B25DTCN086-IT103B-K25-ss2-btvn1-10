let nameBook = prompt("tên sách là") ;
let nameBorrowBook = prompt(("tên người mượn là")) ;
let level = Number(prompt("mức độ yêu thích (thừ thảng điểm 1-5)")) ;
document.write(`tên sách là : ${nameBook}<br>`) ;
document.write(`thằng ${nameBorrowBook} mượn<br>`) ;
switch (level) {
    case 5 :
    case 4 :
        document.write(`${nameBook} là sách mình thích, không cho mượn<br>`) ;
        break ;
    case 3 :
        document.write(`${nameBook} là sách không thích lắm, cho mượn<br>`) ;
        break ;
    case 2 :
    case 1 :
        document.write(`${nameBook} là sách không thích, cho ${nameBorrowBook} luôn <br>`) ;
        break ;
}