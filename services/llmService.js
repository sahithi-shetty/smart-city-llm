async function analyzeComplaint(message) {
  let text = message.toLowerCase();
  let department = "General";

  if (text.includes("road") || text.includes("pothole") || text.includes("traffic")) {
    department = "Roads";
  } else if (text.includes("water") || text.includes("leak") || text.includes("drainage")) {
    department = "Water";
  } else if (text.includes("electric") || text.includes("power") || text.includes("light")) {
    department = "Electricity";
  } else if (text.includes("garbage") || text.includes("dustbin") || text.includes("clean")) {
    department = "Sanitation";
  }

  return {
    department,
    summary: message.slice(0, 80),
    citizen_reply: `Your complaint has been forwarded to the ${department} department.`,
  };
}

module.exports = { analyzeComplaint };
