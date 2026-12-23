// Test vector chốt 23/12/2026: seri floor không cộng giờ + biên 23h Tý ngày cũ.
import { lapQueMaiHoaTuSeri, lapQueMaiHoa } from "../lib/engine.js";
import { solar2lunar, yearCanChi, hourBranch } from "../lib/amlich.js";
let fail = 0;
function check(name, got, want) {
  const ok = got === want;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${got}${ok ? "" : " != " + want}`);
  if (!ok) fail++;
}
const seri = (s) => { const r = lapQueMaiHoaTuSeri(s.split("").map(Number)); return `${r.que_chu.name} đ.${r.hao_dong}`; };
check("seri 3487631", seri("3487631"), "Sơn Thiên Đại Súc đ.2");
check("seri 14040262", seri("14040262"), "Thiên Trạch Lý đ.1");
check("seri 66666666", seri("66666666"), "Thuần Khôn đ.6");
function byClock(y, mo, d, h) {
  const lu = solar2lunar(d, mo, y), yc = yearCanChi(lu.year), hb = hourBranch(h);
  const r = lapQueMaiHoa(yc.branchNum, lu.month, lu.day, hb.branchNum);
  return `${hb.branch} ${lu.day}/${lu.month} ${r.que_chu.name} đ.${r.hao_dong}`;
}
check("23:30 22/12/2026", byClock(2026, 12, 22, 23), "Tý 14/11 Địa Thiên Thái đ.3");
check("00:30 23/12/2026", byClock(2026, 12, 23, 0), "Tý 15/11 Thiên Trạch Lý đ.4");
process.exit(fail ? 1 : 0);
