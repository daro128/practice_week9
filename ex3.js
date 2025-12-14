const score=[3,4,5,6,6,5]

function avg(score){
        let SUM=0
        for(let i=0;i<score.length;i++){
        SUM+=score[i]
    } 
    return SUM/score.length
}
console.log(avg(score)) 