const { calcTotal, maxTickets } = require('../js/pricing');

test('member gets 20% off the ticket only: 2 tickets = 584', function () { assertEq(calcTotal(2, true), 584); });
test('regular customer price unchanged: 2 tickets = 724', function () { assertEq(calcTotal(2, false), 724); });
test('member limit is 6 tickets', function () { assertEq(maxTickets(true), 6); });
test('regular limit is 8 tickets', function () { assertEq(maxTickets(false), 8); });
test('member above the limit returns null', function () { assertEq(calcTotal(7, true), null); });
test('zero tickets returns null', function () { assertEq(calcTotal(0, false), null); });
test('regular above the limit returns null', function () { assertEq(calcTotal(9, false), null); });
test('member may buy exactly 6 tickets', function () { assertEq(calcTotal(6, true), 1752); });
