let nameBook = prompt("tên sách") ;
let status = prompt("có sẵn hay không") ;
let oldYear = Number(prompt("năm xất bản")) ;
let newYear = 2026 ;
let number = 2026 - oldYear ;
switch (status){
    case "có sẵn" :
        if (number <= 5) {
            document.write(`sach ${nameBook} mới có thể mượn`) ;
        } else document.write(`sach ${nameBook} có săn nhưng cũ, không thể mượn`) ;
        break ;
    case "không" :
        if (number <= 10) {
            document.write(`sach ${nameBook} mới có thể mượn, nhưng đợi trả`) ;
        } else document.write(`sach ${nameBook} cũ, không thể mượn`) ;
        break ;
}