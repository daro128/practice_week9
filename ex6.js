function findHighVote(vote) {
    if(vote.length==0){
        return "There is not vote yet"
    }
    let count = [];
    let high_vote = "";
    let High = 0;
    for (let i = 0; i < vote.length; i++) {
        count[i] = 1; 
        for (let k = i + 1; k < vote.length; k++) {
            if (vote[i] === vote[k]) {
                count[i]++;
            }
        }
        if (count[i] > High) {
            High = count[i];
            high_vote = vote[i];
        }
    }
    return high_vote;
}

let votes = ["A", "B", "C", "D", "A", "A"];
console.log(findHighVote(votes));
