/* Shared by every page after login */

const { text } = require("pdfkit");

/* Shared by every page after login */

async function logout() {

    const result =
        await Swal.fire({
            title: "Log out?",
            text: "Anything you have not saved will be lost.",
            showCancelButton: true,
            confirmButtonText: "Log out",
            cancelButtonText: "Cancel",
            reverseButtons: true
        });

    if (!result.isConfirmed) {
        return;
    }

    localStorage.removeItem("user");
    sessionStorage.clear();

    /* The login page also ends the session on the server */
    window.location.href = "login.html";

}