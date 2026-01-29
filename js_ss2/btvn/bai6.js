let nameBook = prompt("tên sách") ;
let nameBorowBook = prompt("người mượn") ;
let status = prompt("có sẵn hay đã mượn") ;
let oldYear = Number(prompt("ngày quá hạn")) ;
switch (status){
    case "có sẵn" :
        document.write("có thể mượn") ;
        break ;
    case "đã mượn" :
        if (number <= 30) {
            document.write(`sach ${nameBook} đang được mượn vui lòng đợi`) ;
        } else document.write(`sach ${nameBook} không thể mượn nếu khong có thẻ`) ;
        break ;
    default :
        document.write(`vui lòng load lại thông tin`) ;
}