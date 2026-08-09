document.addEventListener('DOMContentLoaded', function () {
    let cartCount = 0;
    let totalCost = 0;

    const cartBadge = document.getElementById('cartCount');
    const totalPriceDisplay = document.getElementById('totalPrice');
    const addButtons = document.querySelectorAll('.btn-add-cart');

    // Fungsi format angka ke Rupiah
    function formatRupiah(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount);
    }

    // Event listener untuk tombol 'Beli Sekarang'
    addButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Ambil harga dari atribut data-price
            const price = parseInt(this.getAttribute('data-price')) || 0;

            // Tambahkan item dan harga
            cartCount++;
            totalCost += price;

            // Update UI
            cartBadge.textContent = cartCount;
            totalPriceDisplay.textContent = formatRupiah(totalCost);

            // Efek visual singkat tombol
            this.textContent = '✓ Ditambahkan';
            this.classList.replace('btn-primary', 'btn-success');
            
            setTimeout(() => {
                this.textContent = 'Beli Sekarang';
                this.classList.replace('btn-success', 'btn-primary');
            }, 800);
        });
    });
});