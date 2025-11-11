const picker = document.getElementById('picker');
const hexCode = document.getElementById('hexCode');
const body = document.body;

picker.addEventListener('input', function() {
    const selectedColor = this.value;
    
    body.style.backgroundColor = selectedColor;
    hexCode.textContent = selectedColor;
    hexCode.style.color = selectedColor;
});

