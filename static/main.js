
document.addEventListener("DOMContentLoaded", function() {
    const deleteLinks = document.querySelectorAll("a[href^='/delete/']");
    
    deleteLinks.forEach(function(link) {
        link.addEventListener("click", function(event) {
            const confirmDelete = confirm("Voulez-vous vraiment supprimer cette tâche ?");
            if (!confirmDelete) {
                event.preventDefault(); 
            }
        });
    });
});


