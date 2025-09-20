const categories = [
  {
      name: "Худи",
      products: [
          {
              name: "Худи 1",
              price: 79990,
              oldPrice: 84990,
              image: "1.jpg"
          },
          {
              name: "Худи 2",
              price: 69990,
              oldPrice: 74990,
              image: "2.jpg"
          }
      ]
  },
  {
      name: "Шорты",
      products: [
          {
              name: "Шорты 1",
              price: 129990,
              oldPrice: 149990,
              image: "3.jpg"
          },
          {
              name: "Шорты 2",
              price: 89990,
              oldPrice: 99990,
              image: "4.jpg"
          }
      ]
  }
];

function renderProducts() {
  const container = document.getElementById('main');
  const categoryTemplate = document.getElementById('category-template');
  const productTemplate = document.getElementById('product-template');

  categories.forEach(category => {
      const categoryClone = categoryTemplate.content.cloneNode(true);
      const categoryTitle = categoryClone.querySelector('.category-title');
      const productsRow = categoryClone.querySelector('.products-row');

      categoryTitle.textContent = category.name;

      category.products.forEach(product => {
          const productClone = productTemplate.content.cloneNode(true);
          productClone.querySelector('img').src = "/src/" + product.image;
          productClone.querySelector('img').alt = product.name;
          productClone.querySelector('.current-price').textContent = `${product.price} -₽-`;
          productClone.querySelector('.old-price').textContent = `${product.oldPrice} ₽`;
          productClone.querySelector('.product-name').textContent = product.name;

          productsRow.appendChild(productClone);
      });

      container.appendChild(categoryClone);
  });
}

document.addEventListener('DOMContentLoaded', renderProducts);



document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (event) => {
    if (event.target.classList.contains('add-to-cart')) {
      const button = event.target;
      if (button.textContent === 'Добавить в корзину') {
        button.textContent = 'В корзине';

      }else{
        button.textContent = 'Добавить в корзину';
      }
    }
  });
});