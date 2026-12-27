        // Modal Handlers (Currency Converter Modal)
        window.openCurrencyModal = function() {
            const modal = document.getElementById('currency-modal');
            if (modal) {
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                calculateModalCurrency();
                updateReferenceTable();
            }
        };

        window.closeCurrencyModal = function() {
            const modal = document.getElementById('currency-modal');
            if (modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        };
