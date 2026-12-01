// slidebar-functionality

const close_slidebar = document.getElementById("slidebar-close")
const open_slidebar = document.getElementById("slidebar-open")

const slidebar = document.getElementById("slide-nav")

open_slidebar.addEventListener("click",()=>{
    slidebar.style.top = 0;
    slidebar.style.right = 0;
})

close_slidebar.addEventListener("click", ()=>{
    slidebar.style.top = "0";
    slidebar.style.right = "-80%";
})
