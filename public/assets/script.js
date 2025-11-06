document.querySelectorAll("#delete-post").forEach(element=>{
    element.addEventListener('submit',(event)=>{
        //alert('clicou em deletar')
        const confirm = confirm('deseja realmente excluir?');
        if(!confirm){
            event.preventDefault();
        }
    })
})