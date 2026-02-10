import Grid from "./Grid.js"

export default class Game {
    constructor(matrix) {
        this.grid = new Grid(matrix)
    }

    remake(rows, cols) {
        this.grid.remake(rows, cols)
    }

    selectCell(row, col, algorithm = 0) {
        this.grid.removeCell(row, col, algorithm)
    }

    showGrid() {
        for (let r = 0; r < this.grid.getRows(); r++) {
            let line = ""
            for (let c = 0; c < this.grid.getCols(); c++) {
                const cell = this.grid.getCell(r, c)
                if (cell.colored) {
                    line += "\x1b[31mX\x1b[0m "
                } else {
                    line += cell.type + " "
                }
            }
            console.log(line)
        }
    }
}
