const cells=document.querySelectorAll(".cell");
const board=document.querySelector(".board");
const restart=document.querySelector("#id");

let prev="";
cells.forEach((cell) =>{
    cell.addEventListener("click", ()=>{
        if(cell.textContent!=="")
        {
            return;
        }
        if(prev==="X")
        {
        cell.textContent="0";
        prev="0";
        }
        else{
            cell.textContent="X";
            prev="X";
        }
        
    })
})