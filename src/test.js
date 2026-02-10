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

const testAlgorithm = (algoId, algoName) => {
    console.log(`Testing ${algoName}`)
    
    const game = new Game(JSON.parse(JSON.stringify(matrixExample)))
    
    console.log("Before removal:")
    game.showGrid()

    const start = performance.now()
    game.selectCell(3, 2, algoId)
    const end = performance.now()

    console.log("\nAfter removal (at row 3, col 2):")

    game.showGrid()
    
    console.log(`\nExecution time: ${(end - start).toFixed(4)}ms`)
    console.log("-------------------------------------------\n")
}

testAlgorithm(0, "Depth First Search (DFS)")
testAlgorithm(1, "Breadth First Search (BFS)")
