function createAssignment() {
  let title = document.getElementById("assignmentTitle").value;
  if (!title) return alert("Enter title");

  let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

  let newAssignment = {
    id: Date.now(),
    title: title
  };

  assignments.push(newAssignment);
  localStorage.setItem("assignments", JSON.stringify(assignments));

  alert("Assignment Created!");
  document.getElementById("assignmentTitle").value = "";
}
function loadAssignments() {
  let assignments = JSON.parse(localStorage.getItem("assignments")) || [];
  let container = document.getElementById("assignmentList");

  assignments.forEach(a => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h4>${a.title}</h4>
      <input type="text" id="answer${a.id}" placeholder="Enter submission">
      <button onclick="submitAssignment(${a.id})">Submit</button>
      <div id="grade${a.id}"></div>
    `;

    container.appendChild(div);
  });

  checkGrades();
}
function submitAssignment(assignmentId) {
  let answer = document.getElementById("answer" + assignmentId).value;
  if (!answer) return alert("Enter submission");

  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  submissions.push({
    assignmentId: assignmentId,
    student: "Jagan",
    answer: answer,
    grade: null
  });

  localStorage.setItem("submissions", JSON.stringify(submissions));

  alert("Submitted Successfully!");
}
function loadSubmissions() {
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];
  let assignments = JSON.parse(localStorage.getItem("assignments")) || [];
  let container = document.getElementById("submissionList");

  submissions.forEach((s, index) => {
    let assignment = assignments.find(a => a.id === s.assignmentId);

    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h4>${assignment ? assignment.title : "Unknown"}</h4>
      <p>Student: ${s.student}</p>
      <p>Answer: ${s.answer}</p>
      <input type="number" id="gradeInput${index}" placeholder="Enter Grade">
      <button onclick="giveGrade(${index})">Save Grade</button>
    `;

    container.appendChild(div);
  });
}
function giveGrade(index) {
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];
  let grade = document.getElementById("gradeInput" + index).value;

  submissions[index].grade = grade;

  localStorage.setItem("submissions", JSON.stringify(submissions));
  alert("Grade Saved!");
}
function checkGrades() {
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  submissions.forEach(s => {
    if (s.student === "Jagan" && s.grade !== null) {
      let gradeDiv = document.getElementById("grade" + s.assignmentId);
      if (gradeDiv) {
        gradeDiv.innerHTML = "<b>Grade: " + s.grade + "</b>";
      }
    }
  });
}
