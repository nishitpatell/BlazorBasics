window.showToastr = function (type, message) {
    if (type == "success") {
        toastr.success(message);
    }
    if (type == "warning") {
        toastr.warning(message);
    }
    if (type == "error") {
        toastr.error(message);
    }
}

window.ShowSwal = function (type, message) {
    if (type == "success") {
        Swal.fire({
            title: "Good job!",
            text: message,
            icon: "success",
            footer: '<a href="#">Demn you made it!</a>',
            draggable: true
        });
    }
    if (type == "warning") {
        Swal.fire({
            title: "Warning!!!",
            text: message,
            icon: "warning",
            footer: '<a href="#">Are you sure bhau?</a>',
            draggable: true
        });
    }
    if (type == "error") {
        Swal.fire({
            title: "Oops...",
            text: message,
            icon: "error",
            footer: '<a href="#">Why do I have this issue?</a>',
            draggable: true
        });

    }
}




