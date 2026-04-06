const MOCK_CARDS = [
  { id: 'c1', cardNumber: '4532-1234-5678-8901', cardType: 'Debit Card', cardStatus: 'Active' },
  { id: 'c2', cardNumber: '5543-9876-5432-1098', cardType: 'Credit Card', cardStatus: 'Active' },
  { id: 'c3', cardNumber: 'A1B2-C3D4-E5F6-7890', cardType: 'Prepaid Card', cardStatus: 'Cancelled' },
];

export const fetchCards = async () => {
    return new Promise(resolve => {
        setTimeout(() => resolve(JSON.parse(JSON.stringify(MOCK_CARDS))), 600);
    });
};

export const cancelCardApi = async (id, simulateUnauthorized = false) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (simulateUnauthorized) {
                reject({ type: 'UNAUTHORIZED', message: 'Access denied' });
            } else {
                // Simulate an occasional random failure for demo purpose
                if (Math.random() < 0.2) {
                    reject({ type: 'SYSTEM_ERROR', message: 'Card could not be cancelled, please retry' });
                } else {
                    resolve({ success: true });
                }
            }
        }, 800);
    });
};
