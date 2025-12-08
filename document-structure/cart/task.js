const cartProducts = document.querySelector('.cart__products')

const products = document.querySelectorAll('.product');



products.forEach(product => {
    const id = product.getAttribute('data-id');
    const title = product.querySelector('.product__title').textContent.trim();
    const addCard = product.querySelector('.product__add');
    const img = product.getElementsByTagName('img')[0].src;
    const plus = product.querySelector('.product__quantity-control_inc');
    const minus = product.querySelector('.product__quantity-control_dec');
    const countElement = product.querySelector('.product__quantity-value');
    let count = Number(countElement.textContent.trim());
    

    plus.onclick = () => {
        count += 1
        countElement.textContent = count;
    };

    minus.onclick = () => {
        if (count > 1) {
            count -= 1;
            countElement.textContent = count;
    };
    };

    addCard.onclick = () => {
        // console.log(title, count, id, img);
        if (cartProducts.querySelector(`[data-id="${id}"]`)){
            
            const have = cartProducts.querySelector(`[data-id="${id}"]`);
            countInCard = have.querySelector('.cart__product-count')
            countInCard.textContent = Number(countInCard.textContent) + count
            // console.log(`уже есть ${countInCard.textContent}`)
        } else {
            cartProducts.insertAdjacentHTML('beforeend', `
                <div class="cart__product" data-id="${id}">
                    <img class="cart__product-image" src="${img}">
                    <div class="cart__product-count">${count}</div>
                </div>
        `);
        }
        
    
    };
    
});




