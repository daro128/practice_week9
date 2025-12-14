const text="ABCDBCDA"
const char="A"
let count=0

for(let i=0;i<text.length;i++){
    if(text[i]==char){
        count++
    }
}
console.log(count)