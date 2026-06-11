const files = [
  {client:'Marquez Family Trust', attorney:'Dana Liu', assets:'7 / 10', risk:'High', next:'Record deed packet'},
  {client:'Rothman Revocable Trust', attorney:'Eli Stone', assets:'9 / 9', risk:'Low', next:'Review final proof'},
  {client:'Patel Family Trust', attorney:'Mia Chen', assets:'4 / 8', risk:'High', next:'Brokerage transfer stalled'},
  {client:'Harris Living Trust', attorney:'Dana Liu', assets:'6 / 7', risk:'Med', next:'IRA beneficiary confirmation'},
  {client:'Nguyen Trust', attorney:'Owen Brooks', assets:'5 / 5', risk:'Low', next:'Archive completion packet'}
];
function renderRows(){
  document.getElementById('fileRows').innerHTML = files.map(f => `<tr><td><strong>${f.client}</strong></td><td>${f.attorney}</td><td>${f.assets}</td><td><span class="pill ${f.risk.toLowerCase()}">${f.risk}</span></td><td>${f.next}</td></tr>`).join('');
}
renderRows();
let week=0;
document.getElementById('advanceWeek').addEventListener('click',()=>{
  week++;
  const completion = Math.min(82,64 + week*6);
  const stale = Math.max(3,11 - week*3);
  const proofs = Math.max(6,18 - week*4);
  const hours = 27 + week*9;
  document.getElementById('completionRate').textContent = completion + '%';
  document.getElementById('staleFiles').textContent = stale;
  document.getElementById('proofQueue').textContent = proofs;
  document.getElementById('paralegalHours').textContent = hours + 'h';
  if(week===1){ files[0].risk='Med'; files[0].assets='8 / 10'; files[0].next='Advisor packet sent'; }
  if(week>=2){ files[2].risk='Med'; files[2].assets='6 / 8'; files[2].next='Client uploaded brokerage proof'; }
  renderRows();
});
