const { joinWaitlist } = require('../js/waitlist');

test('adds a trimmed, lowercased email', function () { assertEq(JSON.stringify(joinWaitlist([], '  Dana@Mail.COM ')), '["dana@mail.com"]'); });
test('does not add a duplicate email', function () { assertEq(JSON.stringify(joinWaitlist(['a@b.co'], 'A@B.CO')), '["a@b.co"]'); });
test('ignores an email without @', function () { assertEq(JSON.stringify(joinWaitlist(['a@b.co'], 'abc')), '["a@b.co"]'); });
test('ignores an email without a dot after @', function () { assertEq(JSON.stringify(joinWaitlist([], 'abc.def@ghi')), '[]'); });
test('returns a new array and keeps the original', function () {
  const original = ['x@y.co'];
  const result = joinWaitlist(original, 'z@y.co');
  assertEq(original.length, 1);
  assertEq(result.length, 2);
  assertEq(result !== original, true);
});
