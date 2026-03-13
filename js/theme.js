document.addEventListener("DOMContentLoaded",()=>{
    const saved =localStorage.getItem("theme") || "light";
    document.body.className = saved;
});

function setLight(){
    document.body.className="light";
    localStorage.setItem("theme", "light");
}

function setDark(){
    document.body.className="dark";
    localStorage.setItem("theme", "dark");
}
