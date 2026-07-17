
// navbar scroll

window.addEventListener("scroll", function(){
       let navbar = document.querySelector(".navbar");
    if(this.window.scrollY > 20){
       navbar.classList.add("scrolled")

    }else{

         navbar.classList.remove("scrolled")
    }

});

   // navbar toggle

   const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav_links"); 
     const menuIcons = document.querySelector("i");

     menuBtn.addEventListener('click',(e)=>{
        navLinks.classList.toggle("open")

     
        const IsOpen = navLinks.classList.contains("open");
        menuIcons.setAttribute("class", IsOpen ? 'ri-close-line' : 'ri-menu-line' );


     })