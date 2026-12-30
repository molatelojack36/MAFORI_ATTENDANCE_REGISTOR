/* Shared by every page after login */

const { text } = require("pdfkit");


async function logout(){
    const result = 
        await Swal.fire({
            title: "Log out?",
            text: "Anything you have not saved will be lost.",
            showCancelButton: true,
            confirmButtonText: "Log out",
            cancelButtonText: "Cancel",
            reverseButtons: true
        });   

        if(!result.isConfirmed){
            return;
        }

        localStorage.removeItem("user");
        sessionStorage.clear();

        window.location.href = "login.html";
}