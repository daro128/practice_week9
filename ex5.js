const word="aa bb cc dd"
let count =0
for(let i=0;i<word.length;i++){
     if(word[i]==" "&&i>0){
        count++
    }
}
console.log(count+1)