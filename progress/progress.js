export default class Progress {
    constructor(container) {
        this.container = container
        this.el = document.createElement("div")
        this.el.classList.add("progress")
        container.appendChild(this.el)
        this.value = 0
        this.animate = false
    }

    setValue(value) {
        value = Math.max(0, Math.min(100, value))
        this.value = value
        this.el.style.setProperty("--angle", value * 3.6 + "deg")
    }
    setAnimate(state) {
        this.animate = state
        if(this.animate) {
            this.el.classList.add("is-animating") }
        else{
            this.el.classList.remove("is-animating")
        }
    }

    setHidden(state) {
        if(state){
            this.el.classList.add("hidden")
        }else{
            this.el.classList.remove("hidden")
        }
    }

}