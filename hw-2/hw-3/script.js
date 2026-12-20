// Script

function calculateTotal(prices) {
    if(prices.length === 0) {
        return 0;
    }
    return prices.reduce((total, price) => {
        return total + price;
        }, 0)
}

const prices1 = [100, 500, 800, 1100];
const prices2 = [];
const prices3 = [1000];


console.log(calculateTotal(prices1));
console.log(calculateTotal(prices2));
console.log(calculateTotal(prices3));