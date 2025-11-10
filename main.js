function counter(){
    let count = 0;
    return function(){
        count++;
        return count;

    }

}
let cnt = counter();


let button = document.querySelector(".button");

let h1 = document.querySelector("h1")


button.addEventListener("click", function(){
    const newCNT = cnt();
    h1.textContent = `count: ${newCNT}`
})
