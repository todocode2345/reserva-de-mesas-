const availableTables = [
    { number: 1 }, { number: 2 }, { number: 3 }, { number: 4 },
    { number: 5 }, { number: 6 }, { number: 7 }, { number: 8 },
    { number: 9 }, { number: 10 }, { number: 11 }, { number: 12 }
];

const occupiedTables = [];

document.addEventListener('DOMContentLoaded', () => {
    renderTables();
    document.getElementById('reserveButton').addEventListener('click', reserveTable);
    document.getElementById('reportButton').addEventListener('click', generateReport);
});

function renderTables() {
    const availableDiv = document.getElementById('availableTables');
    const occupiedDiv = document.getElementById('occupiedTables');

    availableDiv.innerHTML = '';
    occupiedDiv.innerHTML = '';

    availableTables.forEach(table => {
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `
            <img src="img/perragay.jpg" alt="Mesa ${table.number}">
            <div class="table-name">Mesa ${table.number}</div>
        `;
        const reserveButton = document.createElement('button');
        reserveButton.className = 'button';
        reserveButton.textContent = 'Reservar';
        reserveButton.onclick = () => reserveTableByNumber(table.number);
        tableDiv.appendChild(reserveButton);
        availableDiv.appendChild(tableDiv);
    });

    occupiedTables.forEach(res => {
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `
            <img src="img/perragay.jpg" alt="Mesa ${res.number}">
            <div class="table-name">Mesa ${res.number}</div>
            <div>Cliente: ${res.customer}</div>
            <div>${res.datetime.toLocaleString()}</div>
        `;
        const releaseButton = document.createElement('button');
        releaseButton.className = 'button';
        releaseButton.textContent = 'Liberar';
        releaseButton.onclick = () => releaseTable(res);
        tableDiv.appendChild(releaseButton);
        occupiedDiv.appendChild(tableDiv);
    });
}

function reserveTable() {
    const customerName = document.getElementById('customerName').value.trim();
    const tableNumber = parseInt(document.getElementById('tableNumber').value);
    const datetime = document.querySelector('input[type="datetime-local"]').value;

    if (!customerName || isNaN(tableNumber) || !datetime) {
        alert('Por favor ingresa nombre, número de mesa y fecha/hora válidos.');
        return;
    }

    const newDate = new Date(datetime);

    
    const conflict = occupiedTables.some(
        r => r.number === tableNumber && r.datetime.getTime() === newDate.getTime()
    );

    if (conflict) {
        alert(' Esa mesa ya está reservada para esa fecha y hora.');
        return;
    }

    occupiedTables.push({
        number: tableNumber,
        customer: customerName,
        datetime: newDate
    });

    renderTables();
    document.getElementById('customerName').value = '';
    document.getElementById('tableNumber').value = '';
    document.querySelector('input[type="datetime-local"]').value = '';
}

function reserveTableByNumber(tableNumber) {
    const customerName = document.getElementById('customerName').value.trim();
    const datetime = document.querySelector('input[type="datetime-local"]').value;

    if (!customerName || !datetime) {
        alert('Por favor, ingrese nombre y fecha/hora válidos.');
        return;
    }

    const newDate = new Date(datetime);

    const conflict = occupiedTables.some(
        r => r.number === tableNumber && r.datetime.getTime() === newDate.getTime()
    );

    if (conflict) {
        alert(' Esa mesa ya está reservada para esa fecha y hora.');
        return;
    }

    occupiedTables.push({
        number: tableNumber,
        customer: customerName,
        datetime: newDate
    });

    renderTables();
    document.getElementById('customerName').value = '';
    document.querySelector('input[type="datetime-local"]').value = '';
}

function releaseTable(reservation) {
    const index = occupiedTables.indexOf(reservation);
    if (index !== -1) {
        occupiedTables.splice(index, 1);
        renderTables();
    }
}

function generateReport() {
    const reportOutput = document.getElementById('reportOutput');
    reportOutput.textContent = '📋 Reporte de reservas actuales:\n\n';

    if (occupiedTables.length > 0) {
        reportOutput.textContent += 'Mesas Ocupadas:\n';
        occupiedTables.forEach(res => {
            const fecha = res.datetime.toLocaleDateString();
            const hora = res.datetime.toLocaleTimeString();
            reportOutput.textContent += `Mesa ${res.number} - Reservada por: ${res.customer} | Fecha: ${fecha} | Hora: ${hora}\n`;
        });
    } else {
        reportOutput.textContent += 'No hay mesas ocupadas.\n';
    }
}

renderTables();
