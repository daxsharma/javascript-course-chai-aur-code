const button=document.querySelectorAll('.button')
const body=document.querySelector('body')

//I was just curious how can I convert a nodeList like this to a List 
// console.log(button);
// const textlist=Array.from(button, button=>button.id)
// console.log(textlist);

button.forEach((button)=>{
    button.addEventListener('click',function(e){
        console.log(e);
        console.log(e.target);
        body.style.backgroundColor = e.target.id
})
}
)

