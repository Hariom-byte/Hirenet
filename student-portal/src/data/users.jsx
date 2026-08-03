const users = [
  { id: 1, name: "Amit Verma", role: "Frontend Developer", cgpa: 8.2, img: "https://i.pravatar.cc/150?img=1", skills: ["React", "JavaScript", "CSS"], eligibleCompanies: ["TCS", "Infosys"] },
  { id: 2, name: "Rahul Sharma", role: "Backend Developer", cgpa: 8.4, img: "https://i.pravatar.cc/150?img=2", skills: ["Node.js", "MongoDB"], eligibleCompanies: ["Accenture", "Capgemini"] },
  { id: 3, name: "Vikram Singh", role: "Full Stack Developer", cgpa: 8.1, img: "https://i.pravatar.cc/150?img=3", skills: ["React", "Node.js", "MySQL"], eligibleCompanies: ["Infosys", "HCL"] },
  { id: 4, name: "Rohan Gupta", role: "Data Analyst", cgpa: 7.9, img: "https://i.pravatar.cc/150?img=4", skills: ["Python", "SQL"], eligibleCompanies: ["Deloitte", "EY"] },
  { id: 5, name: "Kunal Mehta", role: "Software Engineer", cgpa: 8.0, img: "https://i.pravatar.cc/150?img=5", skills: ["Java", "Spring"], eligibleCompanies: ["Wipro", "TCS"] },
  { id: 6, name: "Aditya Jain", role: "Frontend Developer", cgpa: 8.3, img: "https://i.pravatar.cc/150?img=6", skills: ["React", "Tailwind"], eligibleCompanies: ["Infosys", "Accenture"] },
  { id: 7, name: "Saurabh Mishra", role: "Backend Developer", cgpa: 7.8, img: "https://i.pravatar.cc/150?img=7", skills: ["Node.js", "Express"], eligibleCompanies: ["Capgemini", "HCL"] },
  { id: 8, name: "Deepak Yadav", role: "Full Stack Developer", cgpa: 8.5, img: "https://i.pravatar.cc/150?img=8", skills: ["React", "Node.js"], eligibleCompanies: ["TCS", "Infosys"] },
  { id: 9, name: "Nitin Kumar", role: "UI/UX Designer", cgpa: 7.7, img: "https://i.pravatar.cc/150?img=9", skills: ["Figma", "Adobe XD"], eligibleCompanies: ["Zomato", "Swiggy"] },
  { id: 10, name: "Imran Khan", role: "Software Engineer", cgpa: 8.1, img: "https://i.pravatar.cc/150?img=10", skills: ["Java", "Spring Boot"], eligibleCompanies: ["TCS", "Wipro"] },

  { id: 11, name: "Mohit Agarwal", role: "Frontend Developer", cgpa: 8.0, img: "https://i.pravatar.cc/150?img=11", skills: ["React", "CSS"], eligibleCompanies: ["Infosys", "HCL"] },
  { id: 12, name: "Arjun Patel", role: "Data Analyst", cgpa: 8.6, img: "https://i.pravatar.cc/150?img=12", skills: ["Python", "Pandas"], eligibleCompanies: ["EY", "Deloitte"] },
  { id: 13, name: "Shubham Kumar", role: "Backend Developer", cgpa: 7.9, img: "https://i.pravatar.cc/150?img=13", skills: ["Node.js", "MongoDB"], eligibleCompanies: ["Accenture", "Capgemini"] },
  { id: 14, name: "Pooja Singh", role: "Frontend Developer", cgpa: 8.4, img: "https://i.pravatar.cc/150?img=14", skills: ["React", "Tailwind"], eligibleCompanies: ["TCS", "Infosys"] },
  { id: 15, name: "Anil Yadav", role: "Software Engineer", cgpa: 7.8, img: "https://i.pravatar.cc/150?img=15", skills: ["Java", "DSA"], eligibleCompanies: ["Wipro", "HCL"] },
  { id: 16, name: "Priya Sharma", role: "UI/UX Designer", cgpa: 8.2, img: "https://i.pravatar.cc/150?img=16", skills: ["Figma", "Design"], eligibleCompanies: ["Swiggy", "Zomato"] },
  { id: 17, name: "Lokesh Dubey", role: "Full Stack Developer", cgpa: 8.3, img: "https://i.pravatar.cc/150?img=17", skills: ["React", "Node.js"], eligibleCompanies: ["Infosys", "TCS"] },
  { id: 18, name: "Kriti Tiwari", role: "Data Analyst", cgpa: 8.1, img: "https://i.pravatar.cc/150?img=18", skills: ["Python", "SQL"], eligibleCompanies: ["Deloitte", "EY"] },
  { id: 19, name: "Varun Malhotra", role: "Backend Developer", cgpa: 7.7, img: "https://i.pravatar.cc/150?img=19", skills: ["Node.js", "Express"], eligibleCompanies: ["Capgemini", "HCL"] },
  { id: 20, name: "Simran Arora", role: "Frontend Developer", cgpa: 8.5, img: "https://i.pravatar.cc/150?img=20", skills: ["React", "CSS"], eligibleCompanies: ["Infosys", "Accenture"] },

  { id: 21, name: "Abhinav Pandey", role: "Software Engineer", cgpa: 8.0, img: "https://i.pravatar.cc/150?img=21", skills: ["Java", "Spring"], eligibleCompanies: ["TCS", "Wipro"] },
  { id: 22, name: "Nitesh Agarwal", role: "Full Stack Developer", cgpa: 8.3, img: "https://i.pravatar.cc/150?img=22", skills: ["React", "Node.js"], eligibleCompanies: ["Infosys", "HCL"] },
  { id: 23, name: "Sakshi Gupta", role: "Data Analyst", cgpa: 8.4, img: "https://i.pravatar.cc/150?img=23", skills: ["Python", "Pandas"], eligibleCompanies: ["EY", "Deloitte"] },
  { id: 24, name: "Yogesh Thakur", role: "Backend Developer", cgpa: 7.9, img: "https://i.pravatar.cc/150?img=24", skills: ["Node.js", "MongoDB"], eligibleCompanies: ["Capgemini", "Accenture"] },
  { id: 25, name: "Riya Verma", role: "Frontend Developer", cgpa: 8.6, img: "https://i.pravatar.cc/150?img=25", skills: ["React", "Tailwind"], eligibleCompanies: ["TCS", "Infosys"] },
  { id: 26, name: "Manoj Verma", role: "Software Engineer", cgpa: 7.8, img: "https://i.pravatar.cc/150?img=26", skills: ["Java", "DSA"], eligibleCompanies: ["Wipro", "HCL"] },
  { id: 27, name: "Aman Gupta", role: "Full Stack Developer", cgpa: 8.2, img: "https://i.pravatar.cc/150?img=27", skills: ["React", "Node.js"], eligibleCompanies: ["Infosys", "TCS"] },
  { id: 28, name: "Kavita Sharma", role: "UI/UX Designer", cgpa: 8.7, img: "https://i.pravatar.cc/150?img=28", skills: ["Figma", "Adobe XD"], eligibleCompanies: ["Zomato", "Swiggy"] },
  { id: 29, name: "Harsh Vardhan", role: "Backend Developer", cgpa: 7.9, img: "https://i.pravatar.cc/150?img=29", skills: ["Node.js", "Express"], eligibleCompanies: ["Capgemini", "HCL"] },
  { id: 30, name: "Divya Mishra", role: "Data Analyst", cgpa: 8.5, img: "https://i.pravatar.cc/150?img=30", skills: ["Python", "SQL"], eligibleCompanies: ["EY", "Deloitte"] }
];

export default users;