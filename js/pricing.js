// מחירון TicketRush
const TICKET_PRICE = 350;        // ₪ לכרטיס
const SERVICE_FEE = 12;          // ₪ עמלת שירות לכל כרטיס (אף פעם לא בהנחה)
const MAX_TICKETS = 8;           // מקסימום כרטיסים להזמנה – לקוחה רגילה
const MEMBER_MAX_TICKETS = 4;    // מקסימום כרטיסים להזמנה – חברת מועדון
const MEMBER_DISCOUNT = 0.2;     // מכירה מוקדמת: 20% על מחיר הכרטיס לחברות מועדון
const STUDENT_DISCOUNT = 0.15;   // מבצע סטודנטיות: 15% על מחיר הכרטיס

// מחיר כרטיס אחרי הנחה, מעוגל לאגורות
function discountedTicket(discount) {
  return Math.round(TICKET_PRICE * (1 - discount) * 100) / 100;
}

// ההנחות לא מצטברות: מי שזכאית לשתיהן מקבלת רק את הגדולה
function bestDiscount(isMember, isStudent) {
  return Math.max(isMember ? MEMBER_DISCOUNT : 0, isStudent ? STUDENT_DISCOUNT : 0);
}

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

// מחזירה null כשהכמות לא חוקית (פחות מ-1 או מעל המכסה של הלקוחה)
function calcTotal(qty, isMember, isStudent) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) return null;
  const ticket = discountedTicket(bestDiscount(isMember, isStudent));
  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
