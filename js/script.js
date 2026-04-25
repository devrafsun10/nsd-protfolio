const submitbtn = document.getElementById("submit");
const name = document.getElementById("error");

      submitbtn.addEventListener("click", (e) => {
        e.preventDefault();
        if(name.value === ""){
            alert("please enter your name")
        }else{
            confirm("Submitted Successfully!");
        }
      });

    //   name.addEventListener("click",(e) => {
    //     e.preventDefault();
    //     if(name.value === ""){
    //         alert("Please enter your name");
    //     }
        
    //   })