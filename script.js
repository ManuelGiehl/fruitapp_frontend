async function fetchFruits() {
    try {
        const response = await fetch('http://127.0.0.1:8000/fruits/');
        const data = await response.json();
        console.log(data);
        renderFruits(data.fruits);
        return data;
    } catch (error) {
        console.error('Fehler beim Abrufen der Daten:', error);
    }
}

function renderFruits(fruits) {
    const container = document.getElementById('fruits-container');
    const ul = document.createElement('ul');
    
    fruits.forEach(fruit => {
        const li = document.createElement('li');
        li.textContent = `${fruit.name} - Gewicht: ${fruit.gewicht}g - Farbe: ${fruit.farbe}`;
        ul.appendChild(li);
    });
    
    container.appendChild(ul);
}

fetchFruits();

