let name = prompt("tên mày là") ;
let checkName = Boolean(name) ;
if (!checkName) {    
    alert("nhập lại, không được để rỗng") ;
    name = prompt("tên mày là") ;
}
let role = prompt('vai trò mày là("admin", "student", "guest")') ;
let accBalance = Number(prompt("số dư của bạn là")) ;
let statusCard = Boolean(prompt("nhập 0 hoắc để trống nếu bị khóa")) ;
let deadlineBook = Number(prompt("số ngày quá hạn sách")) ;
document.write(`-----Hệ Thống Phân Biệt Giàu Nghèo-----<br>`)
switch (role) {
    case "admin" :
        document.write(` chào Admin, bạn là thượng đế <br>`) ;
        if (accBalance > 0)  {
            document.write(` bạn có thê mượn sách <br>`) ;
        } else {
            document.write(` nghèo nên không được mượn sách<br>`)
        }
        if (deadlineBook <= 0) {
            document.write(` cảm ơn người có ý thức<br>`) ;
        } else if (deadlineBook >0 && deadlineBook <= 5) {
            document.write(`phạt ${5000 * deadlineBook}<br>`) ;
        } else if (deadlineBook >6 && deadlineBook <= 10) {
            document.write(`phạt ${10000 * deadlineBook}<br>`) ;
        } else if (deadlineBook > 10) {
            document.write(`phạt : ${200000 * deadlineBook}<br>`) ;
            document.write(` Bị khóa tài khoản<br>`) ;
            statusCard = 0 ;
        }
        break ;
    case "student" :
        document.write(` chào sinh viên bạn là nhân công giá rẻ có thể mượn sách<br>`) ;
        if (accBalance > 0) {
            document.write(` bạn có thê mượn sách !!! <br>`) ;
        } else {
            document.write(` nghèo nên không được mượn sách`)
        }
        if (deadlineBook <= 0) {
            document.write(` cảm ơn người có ý thức<br>`) ;
        } else if (deadlineBook >0 && deadlineBook <= 5) {
            document.write(`phạt ${5000 * deadlineBook}<br>`) ;
        } else if (deadlineBook >6 && deadlineBook <= 10) {
            document.write(`phạt ${10000 * deadlineBook}<br>`) ;
        } else if (deadlineBook > 10) {
            document.write(`phạt : ${200000 * deadlineBook}<br>`) ;
            document.write(` Bị khóa tài khoản<br>`) ;
            statusCard = 0 ;
        }
        break ;
    case "guest" :
        document.write(`chào khách, nhìn và khen<br>`) ;
        break ;
    default :
        document.write(`lỗi, xôi xéo<br>`) ;
}
