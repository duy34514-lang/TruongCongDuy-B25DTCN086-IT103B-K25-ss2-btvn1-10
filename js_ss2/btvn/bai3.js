let nameBook = prompt("tên sách") ;
let genreBook = prompt("thể loại sách ") ;
let statusBook = prompt("tình trạng sách (có sẵn hay đã mượn)") ;
document.write(`${nameBook} là sách của duy dep trai <br>`)
switch (genreBook) {
    case "khoa học" :
        switch (statusBook) {
            case "còn" :
                document.write(`có thể mượn`) ;
                break ;
            case "không" :
                document.write(`khôg thể mượn`) ;
                break
        }
        break ;
    case "lịch sử" :
        switch (statusBook) {
            case "còn" :
                document.write(`có thể mượn`) ;
                break ;
            case "không" :
                document.write(`khôg thể mượn`) ;
                break
        }
        break ;
    case ("văn học" || "truyện") :
        document.write(`sách để giải trí`) ;
        break ;
}