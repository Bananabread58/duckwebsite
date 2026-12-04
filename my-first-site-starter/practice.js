visitCount = 0

function incrementCount() {
    visitCount = visitCount + 5
}

function resetCount(){
    visitCount = 0
}

incrementCount()
incrementCount()

console.log(visitCount)
resetCount()

console.log(visitCount)