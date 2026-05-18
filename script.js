let a=document.body.getElementsByTagName("button")[0];
function HandelContinue(){
    a.addEventListener("click",()=>{
        console.log("hello")
        document.body.getElementsByTagName("button")[0].classList.add("but1")
    })
}