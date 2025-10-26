let quiz = ['going', 'to', 'will', 'are', 'you', 'school', '?']
let quiz2 = ['went', 'to', 'market', 'i', 'yesterday']
let quiz3 = ['he', 'repairing', 'my', 'car', 'is']
let h1 = document.querySelector("h1")
let savol = document.querySelectorAll(".savol")
let sub = document.querySelector(".submit")
let modal = document.querySelector(".modal")
let overlay = document.querySelector(".overlay")
let answer = document.querySelector(".answer")
let close = document.querySelector(".close")
let ok = document.querySelector(".ok")
let back = document.querySelector(".back")


savol.forEach((item, index) => {
    item.innerHTML = quiz[index]
    item.addEventListener("click", () => {
        h1.innerHTML += " " + item.textContent
    })



})

sub.addEventListener("click", () => {


    if (h1.textContent == " are you will going to school ?") {

        modal.style.display = "block"
        answer.innerHTML = "This is correct !"
        overlay.style.display = "block"
        h1.innerHTML = ""
        savol.forEach((item, index) => {
            if (quiz2[index]) {
                item.innerHTML = quiz2[index]
                item.style.display = "inline-block"
            } else {
                item.style.display = "none"
            }
        })

    }






    else if (h1.textContent == " i went to market yesterday") {

        modal.style.display = "block"
        answer.innerHTML = "This is correct !"
        overlay.style.display = "block"
        h1.innerHTML = ""
        savol.forEach((item, index) => {
            item.innerHTML = quiz3[index] || ""
        })
    }





    else if (h1.textContent == " he is repairing my car") {

        modal.style.display = "block"
        answer.innerHTML = "This is correct !"
        overlay.style.display = "block"
        h1.innerHTML = ""
        savol.forEach((item, index) => {
            item.innerHTML = quiz3[index] || ""
        })
    } else {
        modal.style.display = "block"
        answer.innerHTML = "This is incorrect !"
        overlay.style.display = "block"
    }







})















close.addEventListener("click", () => {
    modal.style.display = "none"
    overlay.style.display = "none"
})
ok.addEventListener("click", () => {
    modal.style.display = "none"
    overlay.style.display = "none"
})
overlay.addEventListener("click", () => {
    modal.style.display = "none"
    overlay.style.display = "none"
})
back.addEventListener("click", () => {
    h1.innerHTML = h1.textContent.split(" ").slice(0, -1).join(" ")
})

