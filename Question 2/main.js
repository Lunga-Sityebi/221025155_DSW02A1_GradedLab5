const btnBlend = document.getElementById('btn-blend');
const btnAppearance = document.getElementById('btn-appearance');

function blend() {
    const output = document.getElementById('output');
    // clear previous output
    output.innerHTML = '';

    const surname = document.getElementById('surname').value;
    if (!surname) {
        alert("Please enter a surname");
        return;
    } 

    const font = document.getElementById('font').value;
    const color = document.getElementById('color').value;
    const fontSize = document.getElementById('font-size').value;

    const pos = document.querySelector('input[name="pos"]:checked').value;

    const chars = surname.split('');
    const n = chars.length;

    //positioning characters
    chars.forEach(function(ch, i) {
        const span = document.createElement('span');
        span.textContent = ch;

        span.style.position = 'absolute';
        span.style.fontFamily = font;
        span.style.fontSize = fontSize + 'px';
        span.style.color = color;

        let x, y;

        if (pos === 'seq') {
            x = 15 + (i * 15);
            y = 15 + (i * 15);

        } else if (pos === 'rev') {
            const rev = n - 1 - i;
            console.log(rev)
            x = 15 + (rev * 15);
            y = 15 + (rev * 15);
        } else {
            x = Math.floor(Math.random() * 301);
            y = Math.floor(Math.random() * 101);
            
        }

        span.style.left = x + 'px';
        span.style.top = y + 'px';

        output.appendChild(span);        
    });

    output.style.border = '1px solid orange'
}


//changing appearance
function changeAppearance(){
    const output = document.getElementById('output');
    
    const font = document.getElementById('font').value;
    const color = document.getElementById('color').value;
    const fontSize = document.getElementById('font-size').value;
    const spacing = Number(document.getElementById("spacing").value);

    Array.from(output.children).forEach(child => {
        child.style.fontFamily = font;
        child.style.fontSize = fontSize + 'px';
        child.style.color = color; 
    })
    
}

btnBlend.addEventListener('click', (e) =>{
    blend();
})

btnAppearance.addEventListener('click', (e) => {
    changeAppearance();
})