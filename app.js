import Progress from "./progress/progress.js"

const valueInput = document.getElementById("valueInput")
const animateToggle = document.getElementById("animateToggle")
const hideToggle = document.getElementById("hideToggle")

const container = document.getElementById("progressContainer")
const progress = new Progress(container)
progress.setValue(valueInput.value)

valueInput.addEventListener("input", (e) => {
    let val = Number(e.target.value)
    if(val < 0) val = 0
    if(val > 100) val = 100
    e.target.value = val
    progress.setValue(val)
})

animateToggle.addEventListener("change",(e)=>{
    progress.setAnimate(e.target.checked)
})

hideToggle.addEventListener("change",(e)=>{
    progress.setHidden(e.target.checked)
})