export default class Cell {
    constructor(type) {
        this.type = type
        this.colored = false
    }

    remove() {
        this.colored = true
    }
}
