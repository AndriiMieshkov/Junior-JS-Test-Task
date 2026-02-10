import Game from "./Game.js"

const matrixExample = [
    ["♠","♠","♣","♢","♣","♣"],
    ["♠","♠","♣","♢","♢","♢"],
    ["♠","♣","♣","♢","♢","♢"],
    ["♠","♣","♣","♣","♣","♢"],
    ["♡","♣","♣","♣","♡","♡"],
    ["♡","♡","♣","♣","♢","♣"],
    ["♡","♡","♡","♠","♠","♣"],
]

let game
const container = document.getElementById('grid-container')

function render() {
    container.innerHTML = ""
    const rows = game.grid.getRows()
    const cols = game.grid.getCols()

    container.style.gridTemplateColumns = `repeat(${cols}, 40px)`

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cellData = game.grid.getCell(r, c)
            const cellElement = document.createElement('div')
            
            cellElement.classList.add('cell')
            if (cellData.colored) cellElement.classList.add('colored')
            
            cellElement.textContent = cellData.colored ? "X" : cellData.type
            
            cellElement.onclick = () => {
                game.selectCell(r, c)
                render()
            }

            container.appendChild(cellElement)
        }
    }
}

document.getElementById('example-btn').onclick = () => {
    game = new Game(JSON.parse(JSON.stringify(matrixExample)))
    render()
}

document.getElementById('remake-btn').onclick = () => {
    game.remake(10, 10)
    render()
}

game = new Game(JSON.parse(JSON.stringify(matrixExample)))
render()
