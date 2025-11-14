document.getElementById("fitness-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const values = Array.from(new FormData(e.target).values()).map(Number);
  const score = Math.round((values.reduce((a, b) => a + b) / (values.length * 4)) * 100);

  showReport(score);
});

function showReport(score) {
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("report-page").classList.remove("hidden");

  const needle = document.getElementById("needle");
  const text = document.getElementById("fitness-score");
  const advice = document.getElementById("advice");

  needle.style.transform = `rotate(${score * 1.8 - 90}deg)`;
  text.textContent = `${score}%`;

  let diet, exercise;
  if (score < 40) {
    diet = "Focus on protein-rich foods, avoid junk, and hydrate well.";
    exercise = "Start with 20-min walks and light stretching daily.";
  } else if (score < 70) {
    diet = "Maintain a balanced diet with fruits and lean protein.";
    exercise = "Include 30-min workouts like yoga or cardio 4 times a week.";
  } else {
    diet = "Keep your current diet balanced; include fiber and hydration.";
    exercise = "Maintain regular workouts and focus on muscle strength.";
  }

  advice.innerHTML = `
    <h3>Diet Plan:</h3><p>${diet}</p>
    <h3>Exercise Plan:</h3><p>${exercise}</p>
  `;

  document.getElementById("save-report").onclick = () => saveReport(score, diet, exercise);
  document.getElementById("download-pdf").onclick = () => downloadPDF(score, diet, exercise);
  document.getElementById("back-btn").onclick = () => location.reload();
}

function saveReport(score, diet, exercise) {
  const report = { score, diet, exercise, date: new Date().toLocaleString() };
  localStorage.setItem("fitnessReport", JSON.stringify(report));
  alert("✅ Report saved successfully!");
}
function downloadPDF(score, diet, exercise) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    compress: true,
    unit: "mm",
    format: "a4",
    putOnlyUsedFonts: true,
  });

  // Ensure clean ASCII-only text
  const clean = (t) => t.replace(/[^\x00-\x7F]/g, ""); // removes hidden/unicode chars

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(0, 150, 136);
  doc.text(clean("★ FITNESS REPORT ★"), 60, 20);

  // Basic info
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(clean(`Date: ${new Date().toLocaleString()}`), 20, 35);
  doc.text(clean(`Fitness Score: ${score}%`), 20, 50);

  // Diet section
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 100, 200);
  doc.text(clean("✦ DIET PLAN ✦"), 20, 70);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.text(doc.splitTextToSize(clean(diet), 170), 20, 80);

  // Exercise section
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 100, 200);
  doc.text(clean("✦ EXERCISE PLAN ✦"), 20, 110);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.text(doc.splitTextToSize(clean(exercise), 170), 20, 120);

  // Footer line + text
  doc.setDrawColor(0, 150, 136);
  doc.line(20, 140, 190, 140);
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text(clean("Stay consistent and keep improving your fitness journey! ✩"), 20, 150);

  doc.save("Fitness_Report.pdf");
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker Registered'))
    .catch((err) => console.log('SW registration failed:', err));
}

