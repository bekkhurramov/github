const name =document.querySelector("#name");
const age = document.querySelector("#age");
const form = document.querySelector("form");
const headway  = document.querySelector(".result");
const img = document.querySelector("#img");
form.addEventListener("submit", (event) => {
    event.preventDefault()
   f ()
})
function f() {
    const box =document.createElement('div')
    let namecapitalize =name.value[0]?.toUpperCase()+name.value.slice(1)
    box.innerHTML=`<p>name : ${ namecapitalize} </p>
                     <p>age : ${age.value}</p>
                     <img  src="${img.value}" alt="dda">
`;
    headway.appendChild(box)
    name.value = '';
    age.value = '';
    img.value = '';
}

