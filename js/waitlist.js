// js/waitlist.js – רשימת המתנה להופעות שהכרטיסים שלהן אזלו

// מייל תקין: יש בו @ אחד, משהו לפניו, ונקודה בחלק שאחריו (לא בקצה)
function isValidEmail(email) {
  const at = email.indexOf('@');
  if (at < 1 || at !== email.lastIndexOf('@')) return false;
  const domain = email.slice(at + 1);
  const dot = domain.indexOf('.');
  return dot > 0 && dot < domain.length - 1;
}

// מחזירה מערך חדש ולא משנה את המערך שהתקבל
function joinWaitlist(list, email) {
  const clean = String(email == null ? '' : email).trim().toLowerCase();
  const already = list.some(function (e) { return String(e).trim().toLowerCase() === clean; });
  if (!isValidEmail(clean) || already) return list.slice();
  return list.concat([clean]);
}

module.exports = { joinWaitlist };
