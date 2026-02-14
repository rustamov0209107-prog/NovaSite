let word = "type me to find out how many words per minute you can type"
let index = 0

function genText() {
    let matn = document.getElementById('matn')

    matn.innerHTML = ""
    for (let i = 0; i < word.length; i++)
        matn.innerHTML += "<span>" + word[0].classList.add('active')
}

function activeKey(key) {
    if (key === word [index]) {
        if (word [index] === "")
            document.getElementById('space').classList.remove('active')
        else
            document.getElementById(word[index]).classList.remove('active')
        let matn = document.getElementById('matn')
        matn.innerHTML = ""
        for (let i = 0; i < word.length; i++) {


        }


    }


}







