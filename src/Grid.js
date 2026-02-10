import Cell from "./Cell.js"

export default class Grid {
    constructor(matrix, types = ["♡","♠","♣","♢"]) {
        this.rows = matrix.length
        this.cols = matrix[0].length
        this.cells = this.proccessMatrix(matrix)
        this.types = types
    }

    getRows() {
        return this.rows;
    }

    getCols() {
        return this.cols;
    }

    remake(rows, cols) {
        this.rows = rows
        this.cols = cols
        this.cells = this.generateGrid()
    }

    getCell(row, col) {
        if (row < 0 || col < 0 || row >= this.rows || col >= this.cols) return null

        return this.cells[row][col]
    }

    proccessMatrix(matrix) {
        for (let r = 0; r < this.rows;  r++) {
            for (let c = 0; c < this.cols;  c++) {
                let cell = new Cell(matrix[r][c])
                matrix[r][c] = cell
            }
        }

        return matrix
    }

    generateGrid() {
        let matrix = []
        for (let r = 0; r < this.rows;  r++) {
            matrix[r] = []
            for (let c = 0; c < this.cols;  c++) {
                let rand = Math.floor(Math.random() * this.types.length)
                let cell = new Cell(this.types[rand])
                matrix[r][c] = cell
            }
        }

        return matrix
    }

    removeCell(startRow, startCol, algorithm) {
        const startCell = this.getCell(startRow, startCol)
        if (!startCell || startCell.colored) return

        const groupType = startCell.type

        switch (algorithm){
            case 0:
                this.dfs(startRow, startCol, groupType)
                break
            case 1:
                this.bfs(startRow, startCol, groupType)
                break
            default:
                this.dfs(startRow, startCol, groupType)
        }
    }

    dfs(row, col, groupType) {
        const cell = this.getCell(row, col)
        if (!cell || cell.colored || cell.type !== groupType) return

        cell.remove()

        this.dfs(row + 1, col, groupType)
        this.dfs(row - 1, col, groupType)
        this.dfs(row, col + 1, groupType)
        this.dfs(row, col - 1, groupType)
    }

    bfs(startRow, startCol, groupType) {
        const queue = []
        queue.push([startRow, startCol])

        let i = 0
        while (i < queue.length) {
            const [row, col] = queue[i++]
            const cell = this.getCell(row, col)

            if (!cell || cell.colored || cell.type !== groupType) continue

            cell.remove()

            queue.push([row + 1, col])
            queue.push([row - 1, col])
            queue.push([row, col + 1])
            queue.push([row, col - 1])
        }
    }
}
