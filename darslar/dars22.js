let oldKey = ""

function playSound(key) {
    let music = document.getElementById('music')
    music.src = "sounds/" + key + ".wav"
    music.play()
    document.getElementById(key).classList.add('bg-dark-subtle')
    oldKey = key

    setTimeout(restoreKey, 100)
}

function restoreKey() {
    document.getElementById(oldKey).classList.remove('bg-dark-subtle')
}

function showKey() {
    let keyShow = document.getElementById('keyShow')
    if (keyShow.checked) {
        document.getElementById('keyQ').textContent = "Q"
        document.getElementById('keyW').textContent = "W"
        document.getElementById('keyE').textContent = "E"
        document.getElementById('keyR').textContent = "R"
        document.getElementById('keyT').textContent = "T"
        document.getElementById('keyY').textContent = "Y"
    } else {
        document.getElementById('keyU').textContent = "U"
        document.getElementById('keyI').textContent = "I"
        document.getElementById('keyO').textContent = "O"
        document.getElementById('keyP').textContent = "P"
        document.getElementById('key[').textContent = "["
        document.getElementById('key]').textContent = "]"

    }
}

function changeVal(val) {
    document.getElementById('music').volume = val
}
