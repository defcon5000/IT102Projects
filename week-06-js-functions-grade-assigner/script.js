function assignedScore(score) {
  if (score < 0 || score > 100) {
    return "Invalid score. Please enter a score between 0 and 100.";
  } else if (score >= 90) {
    return "You've received an A";
  } else if (score >= 80) {
    return "You've received a B";
  } else if (score >= 70) {
    return "You've received a C";
  } else if (score >= 60) {
    return "You've received a D";
  } else {
    return "You've received an F. Please see your instructor for help.";
  }
}

alert(assignedScore(105)); // Example usage, should return "Invalid score. Please enter a score between 0 and 100."