const laptops = [
  { brand: 'MSI', model: 'Katana', cpu: 'i7', year: 2022, price: 700 },
  { brand: 'Acer', model: 'Extensa', cpu: 'i5', year: 2023, price: 400 },
  { brand: 'Lenovo', model: 'Legion', cpu: 'i5', year: 2022, price: 550 },
  { brand: 'Asus', model: 'Vivobook', cpu: 'i5', year: 2023, price: 500 },
  { brand: 'Dell', model: 'Vostro', cpu: 'i3', year: 2023, price: 320 },
  { brand: 'HP', model: 'ProBook', cpu: 'i5', year: 2022, price: 500 },
  { brand: 'Apple', model: 'MacBook Pro', cpu: 'i7', year: 2022, price: 700 },
  { brand: 'Razer', model: 'Blade', cpu: 'i9', year: 2021, price: 900 },
  { brand: 'Asus', model: 'ZenBook', cpu: 'i7', year: 2023, price: 550 },
  { brand: 'Huawei', model: 'Matebook', cpu: 'i7', year: 2024, price: 750 },
];

const form = document.querySelector('.form')
const input = document.querySelector('.input')
const boxes = document.querySelector('.boxes')

const printData = (data) => {
    const mapped = data.map(laptop => `
    <article class="box">
        <h2 class="name">${laptop.brand} ${laptop.model}</h2>
        <div class="info">${laptop.cpu} ${laptop.year}</div>
        <div class="price">${laptop.price}</div>
    </article>`
    )

    boxes.innerHTML = mapped.join("")
}

printData(laptops)

form.addEventListener('submit', evt => {
    evt.preventDefault();

    let key = input.value.trim()

    if(!key){
        printData(laptops);
        return;
    }

    const searched = laptops.filter(laptop => laptop.cpu === key)

    printData(searched)
})