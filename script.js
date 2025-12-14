// Form Submission Handling
 const form = document.getElementById('experienceForm');
 form.addEventListener('submit', function(e) {
     e.preventDefault(); // Prevent page reload
     // Get form values
     const name = document.getElementById('name').value;
     const activity = document.getElementById('activity').value;
     // Show colorful confirmation
     alert('🎉 Thanks, ${name}! We're glad you loved ${activity}! Your feedback is on its way.');
     // Reset form
     form.reset();
 });
 // Add hover effect to table rows
 const tableRows = document.querySelectorAll('.activity-table tr:not(:first-child)');
 tableRows.forEach(row => {
     row.addEventListener('mouseover', () => {
         row.style.background = 'rgba(255,255,255,0.2)';
     });
     row.addEventListener('mouseout', () => {
         row.style.background = 'transparent';
     });
 });
