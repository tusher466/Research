// Data from IEEE Report (FY2018-19 to FY2025-26 & n=120 Student Survey)
const fiscalData = [
  { fy: "FY2018-19", rate: 5.5, pp: "—", phase: "Early stability (Min)" },
  { fy: "FY2019-20", rate: 5.6, pp: "+0.1", phase: "Early stability" },
  { fy: "FY2020-21", rate: 5.7, pp: "+0.1", phase: "Early stability" },
  { fy: "FY2021-22", rate: 6.1, pp: "+0.4", phase: "Early stability" },
  { fy: "FY2022-23", rate: 8.7, pp: "+2.6", phase: "Sharp acceleration" },
  { fy: "FY2023-24", rate: 10.7, pp: "+2.0", phase: "Double-digit plateau (Max)" },
  { fy: "FY2024-25", rate: 10.7, pp: "0.0", phase: "Double-digit plateau (Max)" },
  { fy: "FY2025-26", rate: 8.1, pp: "-2.6", phase: "Easing / slower growth (8.06%)" }
];

const calendarData = [
  { year: "2021", mean: 5.56, peak: 6.15, cost: 4210 },
  { year: "2022", mean: 7.72, peak: 9.94, cost: 4495 },
  { year: "2023", mean: 9.75, peak: 12.56, cost: 4860 },
  { year: "2024", mean: 10.74, peak: 14.10, cost: 5440 },
  { year: "2025", mean: 8.62, peak: 12.92, cost: 5940 }
];

const housingData = [
  { group: "Shared Mess / Flat", n: 54, shareSample: "45.0%", baseSpend: 4380, currSpend: 6190, baseShare: 46.2, currShare: 55.1, shiftPp: "+8.9 pp" },
  { group: "University Hall", n: 42, shareSample: "35.0%", baseSpend: 4120, currSpend: 5780, baseShare: 46.8, currShare: 54.4, shiftPp: "+7.6 pp" },
  { group: "Living with Family", n: 24, shareSample: "20.0%", baseSpend: 2890, currSpend: 3840, baseShare: 33.5, currShare: 39.4, shiftPp: "+5.9 pp" }
];

const copingData = [
  { label: "Protein → Eggs/Lentils/Veg", pct: 33.3, n: 40 },
  { label: "Cut Cafe/Restaurant Dining", pct: 30.8, n: 37 },
  { label: "Skipped Breakfast/Lunch", pct: 20.8, n: 25 },
  { label: "Cut Non-Food Spending", pct: 15.0, n: 18 }
];

// Mobile Nav Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

// Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Populate Fiscal Table & Chart
const fiscalTbody = document.getElementById("fiscalTableBody");
fiscalData.forEach((d) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td><strong>${d.fy}</strong></td><td>${d.rate.toFixed(1)}%</td><td>${d.pp}</td><td>${d.phase}</td>`;
  fiscalTbody.appendChild(tr);
});

new Chart(document.getElementById("fiscalChart"), {
  type: "bar",
  data: {
    labels: fiscalData.map((d) => d.fy),
    datasets: [{
      label: "Annual Average Food Inflation (%)",
      data: fiscalData.map((d) => d.rate),
      backgroundColor: ["#0D9488", "#0D9488", "#0D9488", "#0D9488", "#D97706", "#E11D48", "#E11D48", "#3B82F6"],
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    plugins: {
      title: { display: true, text: "Annual Food Inflation in Bangladesh (FY2018-19 to FY2025-26)" },
      legend: { display: false }
    },
    scales: { y: { beginAtZero: true, max: 13 } }
  }
});

// Populate Calendar Table & Chart
const calTbody = document.getElementById("calendarTableBody");
calendarData.forEach((d) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td><strong>${d.year}</strong></td><td>${d.mean.toFixed(2)}%</td><td>${d.peak.toFixed(2)}%</td><td>BDT ${d.cost.toLocaleString()}</td>`;
  calTbody.appendChild(tr);
});

new Chart(document.getElementById("calendarChart"), {
  type: "bar",
  data: {
    labels: calendarData.map((d) => d.year),
    datasets: [
      {
        type: "bar",
        label: "Student Monthly Food Cost (BDT)",
        data: calendarData.map((d) => d.cost),
        backgroundColor: "#1B2A4A",
        yAxisID: "yCost",
        borderRadius: 6
      },
      {
        type: "line",
        label: "Mean YoY Inflation (%)",
        data: calendarData.map((d) => d.mean),
        borderColor: "#E11D48",
        backgroundColor: "#E11D48",
        tension: 0.25,
        yAxisID: "yInf"
      }
    ]
  },
  options: {
    responsive: true,
    plugins: { title: { display: true, text: "Student Food Cost (BDT) vs. Mean Inflation (2021–2025)" } },
    scales: {
      yCost: { type: "linear", position: "left", beginAtZero: true, max: 7200 },
      yInf: { type: "linear", position: "right", beginAtZero: true, max: 15, grid: { drawOnChartArea: false } }
    }
  }
});

// Housing Filter, Highlight Strip & Chart
const housingFilter = document.getElementById("housingFilter");
const housingHighlight = document.getElementById("housingHighlight");

const housingChart = new Chart(document.getElementById("housingChart"), {
  type: "bar",
  data: {
    labels: housingData.map((d) => d.group),
    datasets: [
      { label: "Baseline Spend (BDT)", data: housingData.map((d) => d.baseSpend), backgroundColor: "#94A3B8", borderRadius: 5 },
      { label: "Current Spend (BDT)", data: housingData.map((d) => d.currSpend), backgroundColor: "#1B2A4A", borderRadius: 5 }
    ]
  },
  options: {
    responsive: true,
    plugins: { title: { display: true, text: "Monthly Food Spend: Baseline vs. Current (BDT)" } },
    scales: { y: { beginAtZero: true, max: 7200 } }
  }
});

function renderHousingSection() {
  const val = housingFilter.value;
  const filtered = val === "ALL" ? housingData : housingData.filter((d) => d.group === val);

  housingChart.data.labels = filtered.map((d) => d.group);
  housingChart.data.datasets[0].data = filtered.map((d) => d.baseSpend);
  housingChart.data.datasets[1].data = filtered.map((d) => d.currSpend);
  housingChart.update();

  if (val === "ALL") {
    housingHighlight.innerHTML = `
      <div><strong>Overall Sample (n = 120):</strong><br>Mean spend rose BDT 4,015 → 5,575 (+38.9%)</div>
      <div><strong>Overall Budget Share:</strong><br>44.3% → 55.8% (+11.5 pp)</div>
      <div><strong>Hardest Hit Group:</strong><br>Shared Mess/Flat (BDT 6,190; 55.1% share)</div>
      <div><strong>Dormitory Group:</strong><br>University Hall (BDT 5,780; 54.4% share)</div>
    `;
  } else {
    const item = filtered[0];
    housingHighlight.innerHTML = `
      <div><strong>Group Size:</strong><br>${item.n} students (${item.shareSample})</div>
      <div><strong>Food Spend Shift:</strong><br>BDT ${item.baseSpend.toLocaleString()} → BDT ${item.currSpend.toLocaleString()}</div>
      <div><strong>Budget Share Shift:</strong><br>${item.baseShare}% → ${item.currShare}%</div>
      <div><strong>Percentage-Point Change:</strong><br>${item.shiftPp}</div>
    `;
  }
}

housingFilter.addEventListener("change", renderHousingSection);
renderHousingSection();

// Coping Chart
new Chart(document.getElementById("copingChart"), {
  type: "bar",
  data: {
    labels: copingData.map((d) => d.label),
    datasets: [{
      label: "Share of Students (%)",
      data: copingData.map((d) => d.pct),
      backgroundColor: ["#0D9488", "#1B2A4A", "#E11D48", "#D97706"],
      borderRadius: 6
    }]
  },
  options: {
    indexAxis: "y",
    responsive: true,
    plugins: {
      title: { display: true, text: "Primary Student Coping Strategies (% of n = 120)" },
      legend: { display: false }
    },
    scales: { x: { beginAtZero: true, max: 40 } }
  }
});

// Budget Calculator
const calcHousing = document.getElementById("calcHousing");
const calcAllowance = document.getElementById("calcAllowance");
const calcPrevSpend = document.getElementById("calcPrevSpend");
const calcCurrSpend = document.getElementById("calcCurrSpend");
const calcResultBox = document.getElementById("calcResultBox");

const avgShareMap = {
  "Shared Mess / Flat": 55.1,
  "University Hall": 54.4,
  "Living with Family": 39.4
};

function updateCalculator() {
  const allow = Math.max(1, Number(calcAllowance.value) || 1);
  const prev = Math.max(1, Number(calcPrevSpend.value) || 1);
  const curr = Math.max(0, Number(calcCurrSpend.value) || 0);
  const hType = calcHousing.value;

  const sharePct = (curr / allow) * 100;
  const diffBdt = curr - prev;
  const growthPct = ((diffBdt / prev) * 100).toFixed(1);
  const remBdt = allow - curr;
  const benchShare = avgShareMap[hType];
  const vsBench = (sharePct - benchShare).toFixed(1);

  const alertClass = sharePct > 55 ? "alert-warn" : "alert-ok";
  const statusMsg = sharePct > 55
    ? `Your food budget share (${sharePct.toFixed(1)}%) exceeds the 55.8% Dhaka student average—high pressure on remaining allowance.`
    : `Your food budget share (${sharePct.toFixed(1)}%) is within or below the 55.8% Dhaka student survey average.`;

  calcResultBox.innerHTML = `
    <h3>Your Monthly Food Budget Summary</h3>
    <div class="result-big">${sharePct.toFixed(1)}% <span class="muted">food budget share</span></div>
    <p><strong>Change vs. Past Spend:</strong> BDT ${diffBdt >= 0 ? "+" : ""}${diffBdt.toLocaleString()} (${growthPct >= 0 ? "+" : ""}${growthPct}%)</p>
    <p><strong>Difference vs. ${hType} Avg (${benchShare}%):</strong> ${vsBench >= 0 ? "+" : ""}${vsBench} pp</p>
    <p><strong>Remaining Allowance for Other Needs:</strong> BDT ${remBdt.toLocaleString()} / month</p>
    <div class="alert-box ${alertClass}">${statusMsg}</div>
  `;
}

[calcHousing, calcAllowance, calcPrevSpend, calcCurrSpend].forEach((el) => {
  el.addEventListener("input", updateCalculator);
  el.addEventListener("change", updateCalculator);
});
updateCalculator();

// Survey Form & CSV Export
const surveyForm = document.getElementById("surveyForm");
const surveyLogArea = document.getElementById("surveyLogArea");
const downloadCsvBtn = document.getElementById("downloadCsvBtn");
const collectedRows = [];

function renderSurveyTable() {
  if (collectedRows.length === 0) {
    surveyLogArea.innerHTML = `<p class="muted">No survey entries submitted yet in this browser session.</p>`;
    return;
  }
  const rowsHtml = collectedRows.map((r, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td>${r.study_level}</td>
      <td>${r.living_arrangement}</td>
      <td>${r.previous_spend}</td>
      <td>${r.current_spend}</td>
      <td>${r.food_source}</td>
      <td>${r.reduced_quality}</td>
      <td>${r.changed_habits}</td>
    </tr>
  `).join("");

  surveyLogArea.innerHTML = `
    <h4>Session Submissions (${collectedRows.length})</h4>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th><th>Level</th><th>Housing</th><th>Past (BDT)</th><th>Curr (BDT)</th><th>Source</th><th>Reduced?</th><th>Habits?</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

surveyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  collectedRows.push({
    study_level: document.getElementById("s_level").value,
    living_arrangement: document.getElementById("s_housing").value,
    baseline_budget: Number(document.getElementById("s_base_bud").value),
    previous_spend: Number(document.getElementById("s_base_sp").value),
    current_budget: Number(document.getElementById("s_curr_bud").value),
    current_spend: Number(document.getElementById("s_curr_sp").value),
    food_source: document.getElementById("s_source").value,
    reduced_quality: document.getElementById("s_reduced").value,
    changed_habits: document.getElementById("s_habits").value,
    comment: document.getElementById("s_note").value
  });
  renderSurveyTable();
});

downloadCsvBtn.addEventListener("click", () => {
  if (collectedRows.length === 0) {
    alert("Please submit at least one survey entry before downloading CSV.");
    return;
  }
  const headers = Object.keys(collectedRows[0]);
  const csvLines = [
    headers.join(","),
    ...collectedRows.map((r) => headers.map((h) => `"${String(r[h]).replace(/"/g, '""')}"`).join(","))
  ];
  const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "student_food_survey_responses.csv";
  a.click();
  URL.revokeObjectURL(url);
});

renderSurveyTable();
