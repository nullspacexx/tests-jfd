// Script

document.addEventListener("DOMContentLoaded", () => {
    console.log("Готово!");
});

let quantity = 5;
let unitPrice = 500;

function calcDisc(quantity, unitPrice) {
    if(typeof(quantity) !== 'number'||Number.isNaN(quantity)||quantity < 0) {
        console.log('Ошибка: количество должно быть числом не меньше нуля.');
        return;
    }
    if(typeof(unitPrice) !== 'number'||Number.isNaN(unitPrice)||unitPrice < 0) {
        console.log('Ошибка: количество должно быть числом не меньше нуля.')
        return;
    }
    
    let discount = 0;
    
    if(quantity >= 10) {
        discount = 0.15;
    } else if(quantity >=5) {
        discount = 0.10;
    }
    
    const sum = unitPrice * quantity;
    return sum * (1 - discount);
}

for(const qty of [0, 4, 5, 9, 10]) {
    console.log('Количество:', qty, 'Итог:', calcDisc(qty, unitPrice));
}

console.log(calcDisc(0, 500));
console.log(calcDisc(-2, 500));
console.log(calcDisc('десять', 500));