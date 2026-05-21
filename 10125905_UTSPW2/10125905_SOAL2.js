const resetAllInputForm = () => {
    const inputsForm = document.querySelectorAll('input');
    inputsForm.forEach(input => {
        if (input.type === 'number') {
            input.value = 0;
        } else {
            input.value = '';
        }
    });
}

const prosesBtn = document.getElementById('proses');
const resetBtn = document.getElementById('reset');
const allProductInputs = document.querySelectorAll('.product[id]');

const subtotalInput = document.getElementById('subtotal');
const jumlahTagihanInput = document.getElementById('total');
const diskonText = document.querySelector('.diskon_text');

const products = {};
const discounts = {
    '10125905': {
        discount: 50/100,
        minSubtotal: 50000,
        maxDiscount: 35000,
    },
    'HNF': {
        discount: 30/100,
        minSubtotal: 0,
        maxDiscount: 25000,
    },
}
let subtotal = 0;

resetBtn.addEventListener('click', () => {
    resetAllInputForm();
    subtotal = 0;
    for (const key in products) {
        if (products.hasOwnProperty(key)) {
            delete products[key];
        }
    }
    subtotalInput.value = subtotal;
});

allProductInputs.forEach(productInputClass => {
    const productSlug = productInputClass.getAttribute('id');
    const price = Number.parseInt(productInputClass.getAttribute('price'));
    const inputElement = productInputClass.parentElement.querySelector('input[type="number"]');

    if (price && !Number.isNaN(price) && inputElement) {
        inputElement.addEventListener('change', (ev) => {
            const quantity = Number.parseInt(ev.target.value);
            if (quantity && !Number.isNaN(quantity)) {
                const currentProductSaved = products[productSlug];
                if (currentProductSaved) {
                    subtotal -= currentProductSaved;
                }
                
                const totalPrice = price * quantity;
                products[productSlug] = totalPrice;
                subtotal += totalPrice;
            } else {
                const currentProductSaved = products[productSlug];
                if (currentProductSaved) {
                    subtotal -= currentProductSaved;
                    delete products[productSlug];
                }
            }
        });
    }
});


prosesBtn.addEventListener('click', () => {
    const kodeVoucherInput = document.getElementById('diskon');

    subtotalInput.value = subtotal;

    const kodeVoucher = kodeVoucherInput.value;
    const discountData = discounts[kodeVoucher];
    if (discountData) {
        diskonText.toggleAttribute('hidden', false);
        if (subtotal >= discountData.minSubtotal) {
            diskonText.classList.add('hijau');
            diskonText.classList.remove('merah');
            const discountAmount = Math.min(subtotal * discountData.discount, discountData.maxDiscount);
            const totalAfterDiscount = subtotal - discountAmount;
            jumlahTagihanInput.value = totalAfterDiscount;
            diskonText.textContent = `Diskon ${Math.round(discountData.discount * 100)}% (Maks potongan Rp. ${discountData.maxDiscount.toLocaleString('id-ID')}) berhasil diterapkan. Anda hemat Rp. ${discountAmount.toLocaleString('id-ID')}.`;
        } else {
            diskonText.classList.add('merah');
            diskonText.classList.remove('hijau');
            jumlahTagihanInput.value = subtotal;
            diskonText.textContent = `Minimum pembelian belum mencapai minimum untuk mendapatkan diskon. Minimum: Rp. ${discountData.minSubtotal.toLocaleString('id-ID')}`;
        }
    } else {
        diskonText.classList.add('merah');
        diskonText.classList.remove('hijau');
        jumlahTagihanInput.value = subtotal;
        diskonText.textContent = 'Kode voucher tidak valid.';
    }
});

