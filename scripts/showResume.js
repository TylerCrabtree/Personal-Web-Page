function showResume() {
  const resumeImage = document.getElementById('resume-image');
  // Show the resume image with a fade-in effect
  resumeImage.style.display = 'block';
  resumeImage.classList.add('fade-in');  // Add fade-in class

  // After 10 seconds, start fading the image out
  setTimeout(function() {
    resumeImage.classList.remove('fade-in');  // Remove fade-in class
    resumeImage.classList.add('fade-out');   // Add fade-out class
  }, 10000);  // 10000 milliseconds = 10 seconds

  // After 11 seconds (1 second after fade-out), hide the resume image completely
  setTimeout(function() {
    resumeImage.style.display = 'none';
    resumeImage.classList.remove('fade-out');  // Reset fade-out class
  }, 11000);  // 11000 milliseconds = 11 seconds
}
