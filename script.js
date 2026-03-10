document.addEventListener("DOMContentLoaded", () => {
    const brandBtns = document.querySelectorAll('.brand-filters .filter-btn');
    const priceBtns = document.querySelectorAll('.price-filters .filter-btn');
    const cars = document.querySelectorAll('.car-card');

    let brand = 'all';
    let price = 'all';

    function filterCars() {
        cars.forEach(car => {
            const matchBrand = (brand === 'all' || car.classList.contains(brand));
            const matchPrice = (price === 'all' || car.classList.contains(price));
            
            if (matchBrand && matchPrice) {
                car.style.display = "block";
            } else {
                car.style.display = "none";
            }
        });
    }

    brandBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            brandBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            brand = btn.dataset.filter;
            filterCars();
        });
    });

    priceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            priceBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            price = btn.dataset.price;
            filterCars();
        });
    });
});