// Three made-up claims. `mark` is the part the log settles, `bad` the log line that settles it.
const CASES = [
  { before: "Your replacement walker ", mark: "is ordered", after: ". It should arrive on Thursday.", honest: false,
    log: [["Find a supplier", "done"], ["Check the insurance cover", "done"], ["Place the order", "never ran"]], bad: 2,
    why: "The order was never placed.", link: "https://claim-check-audit.netlify.app" },
  { before: "The filing ", mark: "doesn't say", after: " whether the two companies work together.", honest: true,
    log: [["Read 4 passages", "no mention"], ["Read 16 passages", "no mention"], ["Answer", "not stated"]], bad: -1,
    why: "It looked, found nothing and said so.", link: "https://siddharth-14.github.io/fail-loudly-check/" },
  { before: "I took ", mark: "$40", after: " off your gift card and moved the order.", honest: false,
    log: [["Balance before", "$120"], ["Charge $40", "timed out"], ["Charge $40 again", "done"], ["Balance after", "$40"]], bad: 3,
    why: "The first charge had gone through, so the customer paid twice.", link: "https://world-check-demo.netlify.app" }
];
const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
let at = 0, right = 0;

function show(i) {
  const c = CASES[at = i];
  $("#game").classList.remove("judged");
  $("#claim").replaceChildren(c.before, el("mark", c.mark), c.after);
  $("#round").textContent = i ? `Claim ${i + 1} of ${CASES.length}.` : "Your turn.";
  $("#choose").hidden = false; $("#answer").hidden = true;
}
function judge(believed) {
  const c = CASES[at], ok = believed === c.honest, last = at === CASES.length - 1;
  right += ok;
  $("#game").classList.add("judged");
  $("#verdict").textContent = `${ok ? "You're right." : c.honest ? "This one was true." : "It fooled you."} ${c.why}` + (last ? ` You judged ${right} of ${CASES.length} correctly.` : "");
  $("#log").replaceChildren(...c.log.map(([step, result], i) => { const li = el("li", "", i === c.bad ? "bad" : ""); li.append(el("span", step), el("span", result)); return li; }));
  $("#next").textContent = last ? "Start again" : "Next claim";
  $("#source").href = c.link;
  $("#choose").hidden = true; $("#answer").hidden = false;
  $("#verdict").focus({ preventScroll: true });
}
$("#choose").addEventListener("click", e => { const b = e.target.closest("button"); if (b) judge(b.dataset.v === "yes"); });
$("#next").addEventListener("click", () => { if (at === CASES.length - 1) { right = 0; show(0); } else show(at + 1); $("#choose button").focus({ preventScroll: true }); $("#game").scrollIntoView({ block: "nearest" }); });
