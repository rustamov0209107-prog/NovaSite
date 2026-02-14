//
// //let world = "Hi"
//
// //switch (world){
//     case "Hi":
//     case "hi":
//     case "Hello":
//         console.log("Salom")
//     break;
//     case "Book":
//             console.log("Kitob")
//         break
//     case "Pen":
//             console.log("Ruchka")
//         break;
//     default:
//         console.log(" Nomalum so'z")
// }
//
//

function tarjoma() {
    let matn = document.getElementById('matn').value
    let natija = document.getElementById('natija')

    switch (matn) {
        case "Hi" :
            natija.innerText = "Salom"
            break;
        case "Pen":
            natija.innerText = "Ruchka"
            break

        default:
            natija.innerText = "Nomalum so'z"

    }


}


