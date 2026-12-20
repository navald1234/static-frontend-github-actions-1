// Sidebar navigation: show the selected section, hide the rest
document.querySelectorAll('.nav-item[data-view]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.remove('active');
    });
    document.getElementById(btn.dataset.view).classList.add('active');

    document.querySelectorAll('.nav-item[data-view]').forEach(function (n) {
      n.classList.remove('active');
    });
    btn.classList.add('active');
  });
});

// Input form: takes a name, CGPA and attendance %, and updates the dashboard
document.getElementById('editForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var name = document.getElementById('nameInput').value.trim() || 'Naval';
  var cgpa = document.getElementById('cgpaInput').value;
  var attendance = document.getElementById('attInput').value;

  document.getElementById('greetName').textContent = name;
  document.getElementById('topName').textContent = name;
  document.getElementById('avatarInitial').textContent = name.charAt(0).toUpperCase();
  document.getElementById('statCgpa').textContent = cgpa;
  document.getElementById('statAttendance').textContent = attendance + '%';
});
