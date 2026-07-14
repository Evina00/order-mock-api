const orders = {
  'customer@gmail.com': [
    { id: 'ORD-1001', amount: 1280, status: '已出貨', date: '2026-07-01' },
    { id: 'ORD-1002', amount: 560, status: '處理中', date: '2026-07-10' },
    { id: 'ORD-1003', amount: 2400, status: '已完成', date: '2026-06-15' },
    { id: 'ORD-1004', amount: 890, status: '已取消', date: '2026-07-12' },
  ],
  'test@example.com': [
    { id: 'ORD-2001', amount: 3200, status: '已完成', date: '2026-06-20' },
  ],
};

module.exports = orders;