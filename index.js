const panelsE = document.querySelectorAll('.panel');

panelsE.forEach(panel => {
    panel.addEventListener('click', function(){
        removeFromActiveClassList()
        panel.classList.add('active')
    })
})

function removeFromActiveClassList(){
    panelsE.forEach(panel => {
        panel.classList.remove('active')
    })
}