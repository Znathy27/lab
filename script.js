// Edit these two lists to match your school.
const COURSES = [
  {name:"Applied Mathematics",credits:4},
  {name:"Web Design",credits:4},
  {name:"Programming",credits:4},
  {name:"Computer Organization",credits:4},
  {name:"Cybersecurity",credits:2},
  {name:"Computer Science",credits:3}
];

// Highest minimum first. min = lowest mark that earns the grade.
const SCALE = [
  {min:90,letter:"A",points:4.0},
  {min:80,letter:"B",points:3.0},
  {min:70,letter:"C",points:2.0},
  {min:60,letter:"D",points:1.0},
  {min:0, letter:"F",points:0.0}
];

const gradeFor = m => SCALE.find(g => m >= g.min);

// Build the course list
const box = document.getElementById("courses");
COURSES.forEach((c,i)=>{
  const row = document.createElement("div");
  row.className = "course";
  row.innerHTML =
    `<input type="checkbox" id="c${i}" aria-label="Take ${c.name}">
     <label class="name" for="c${i}">${c.name} <span class="cr">(${c.credits} credits)</span></label>
     <input type="number" id="m${i}" min="0" max="100" step="0.1" placeholder="Mark" disabled aria-label="Mark for ${c.name}">`;
  box.appendChild(row);

  const cb = row.querySelector("#c"+i), mk = row.querySelector("#m"+i);
  cb.addEventListener("change",()=>{
    mk.disabled = !cb.checked;
    if(cb.checked) mk.focus(); else mk.value = "";
  });
});

// Calculate on click
document.getElementById("calc").addEventListener("click",()=>{
  const err = document.getElementById("err");
  const name = document.getElementById("name").value.trim();
  const sid = document.getElementById("sid").value.trim();
  err.textContent = "";
  document.getElementById("result").style.display = "none";

  if(!name || !sid){ err.textContent = "Enter your full name and student ID."; return; }

  const picked = [];
  for(let i=0;i<COURSES.length;i++){
    if(!document.getElementById("c"+i).checked) continue;
    const v = document.getElementById("m"+i).value;
    const mark = parseFloat(v);
    if(v === "" || isNaN(mark) || mark < 0 || mark > 100){
      err.textContent = `Enter a mark from 0 to 100 for ${COURSES[i].name}.`;
      return;
    }
    picked.push({...COURSES[i], mark, g:gradeFor(mark)});
  }
  if(!picked.length){ err.textContent = "Select at least one course."; return; }

  let totalPts = 0, totalCr = 0;
  const tbody = document.getElementById("rows");
  tbody.innerHTML = "";

  picked.forEach(p=>{
    totalPts += p.g.points * p.credits;
    totalCr += p.credits;
    const tr = document.createElement("tr");
    // textContent keeps typed text from being treated as HTML
    [p.name,p.credits,p.mark,p.g.letter,p.g.points.toFixed(1)].forEach((val,idx)=>{
      const td = document.createElement("td");
      td.textContent = val;
      if(idx===3) td.className = "grade";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  const gpa = totalPts / totalCr;
  document.getElementById("who").textContent = `${name} (ID: ${sid})`;
  document.getElementById("gpa").textContent = "GPA " + gpa.toFixed(2);
  document.getElementById("gpaNote").textContent =
    `Weighted by credits, on a 4.0 scale, across ${picked.length} course${picked.length>1?"s":""}.`;
  document.getElementById("result").style.display = "block";
});
