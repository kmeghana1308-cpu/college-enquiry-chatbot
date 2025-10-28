
import { College } from './types';
import { LogoIcon } from './components/icons/LogoIcon';

export const COLLEGE_NAME = "Gemini University";
export const COLLEGE_CONTACT = "support@geminiuni.edu";

export const MOCK_FAQS: { [key: string]: string } = {
  "admission": "Our admission process for the Fall 2024 semester is now open. You can apply online through our website. The deadline is August 15th. Key requirements include your high school transcripts, two letters of recommendation, and a personal essay.",
  "courses": "We offer a wide range of undergraduate and postgraduate programs, including Computer Science, Business Administration, Fine Arts, and Environmental Science. You can find a detailed list of courses and their curriculum on our 'Academics' page.",
  "fees": "The tuition fee for undergraduate programs is approximately $20,000 per semester. We offer various scholarships and financial aid options. Please visit the 'Financial Aid' section of our website for more details.",
  "facilities": "Our campus boasts state-of-the-art facilities, including a modern library, fully-equipped science labs, a sports complex with a swimming pool, and on-campus housing. We also have several cafes and student lounges.",
  "events": "We have a vibrant campus life! The annual 'Gemini Fest' is scheduled for October. There are also regular workshops, guest lectures, and club activities happening throughout the semester. Check the 'Events' calendar on our website for the latest updates.",
  "hello": `Hello! How can I help you today? You can ask me about admissions, courses, fees, facilities, or events.`,
  "hi": `Hi there! What would you like to know?`,
  "thanks": "You're welcome! Is there anything else I can help you with?",
  "bye": "Goodbye! Have a great day.",
};

export const DEFAULT_BOT_RESPONSE = `I'm sorry, I don't have information on that topic right now. You can try asking about admissions, courses, fees, or events. For more specific queries, please contact our support team.`;

const commonCourses = ["Computer Science (CSE)", "Electronics & Communication (ECE)", "Mechanical Engineering", "Civil Engineering", "Information Technology (IT)", "Electrical & Electronics (EEE)"];

export const TOP_COLLEGES: College[] = [
    { id: 1, name: "Indian Institute of Technology Hyderabad", nirfRank: 8, logo: LogoIcon, description: "A premier institution for engineering and research, known for its cutting-edge curriculum and innovation.", courses: ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Chemical Engineering"] },
    { id: 2, name: "International Institute of Information Technology Hyderabad", nirfRank: 55, logo: LogoIcon, description: "A globally recognized research university specializing in information technology and computer science.", courses: ["Computer Science", "Electronics & Communication", "Computational Linguistics"] },
    { id: 3, name: "University of Hyderabad", nirfRank: 71, logo: LogoIcon, description: "A prestigious central university offering a wide range of courses across various disciplines.", courses: ["Integrated M.Tech.", "Computer Science", "Physics", "Chemistry"] },
    { id: 4, name: "Jawaharlal Nehru Technological University", nirfRank: 83, logo: LogoIcon, description: "One of the leading technological universities in India, with a vast network of affiliated colleges.", courses: commonCourses },
    { id: 5, name: "Anurag University", nirfRank: 102, logo: LogoIcon, description: "A private university focused on providing quality education in engineering, pharmacy, and management.", courses: commonCourses },
    { id: 6, name: "Goka Raju Ranga Raju Institute of Engineering & Technology", nirfRank: 111, logo: LogoIcon, description: "A well-established engineering college known for its strong academic record and placements.", courses: commonCourses },
    { id: 7, name: "University College of Engineering", nirfRank: 146, logo: LogoIcon, description: "The constituent college of Osmania University, with a rich history of engineering education.", courses: commonCourses },
    { id: 8, name: "Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology", nirfRank: 147, logo: LogoIcon, description: "VNR VJIET is an acclaimed institution fostering excellence in engineering and technology.", courses: commonCourses },
    { id: 9, name: "Chaitanya Bharathi Institute of Technology", nirfRank: 150, logo: LogoIcon, description: "One of the premier engineering colleges in Telangana, committed to technical education and research.", courses: commonCourses },
    { id: 10, name: "Institute of Aeronautical Engineering", nirfRank: 166, logo: LogoIcon, description: "An autonomous institution with NAAC 'A++' accreditation, renowned for its excellence in Aeronautical, Computer Science, and other engineering disciplines with a strong placement record.", courses: ["Aeronautical Engineering", "CSE", "CSE (AI & ML)", "CSE (Data Science)", "CSIT", "ECE", "EEE", "IT", "Mechanical", "Civil"] },
    { id: 11, name: "Mahindra University", nirfRank: 174, logo: LogoIcon, description: "A multidisciplinary university focused on futuristic education and interdisciplinary studies.", courses: ["AI & Data Science", "Robotics", "Mechanical Engineering"] },
    { id: 12, name: "Maulana Azad National Urdu University", nirfRank: 175, logo: LogoIcon, description: "A central university dedicated to promoting education and research through the Urdu medium.", courses: ["Computer Science", "IT", "Polytechnic"] },
    { id: 13, name: "Osmania University, Hyderabad", logo: LogoIcon, description: "One of the oldest and largest universities in Southern India, offering comprehensive education.", courses: commonCourses },
    { id: 14, name: "Balaji Institute of Engineering and Sciences, Warangal", logo: LogoIcon, description: "An engineering college in Warangal providing technical education to rural and urban students.", courses: commonCourses },
    { id: 15, name: "KU College of Engineering & Technology, Kakatiya University, Warangal", logo: LogoIcon, description: "A constituent college of Kakatiya University, offering undergraduate and postgraduate engineering programs.", courses: commonCourses },
    { id: 16, name: "CMR College of Engineering & Technology Kandlakoya, Hyderabad", logo: LogoIcon, description: "Part of the CMR Group of Institutions, known for its quality infrastructure and academic environment.", courses: commonCourses },
    { id: 17, name: "Maturi Venkata Subba Rao Engineering College, Hyderabad", logo: LogoIcon, description: "MVSR Engineering College is a reputed institution with a long-standing history of academic excellence.", courses: commonCourses },
    { id: 18, name: "Malla Reddy Engineering College, Hyderabad", logo: LogoIcon, description: "A prominent college under the Malla Reddy Group, offering a wide array of engineering specializations.", courses: commonCourses },
    { id: 19, name: "University College of Technology, Osmania University, Hyderabad", logo: LogoIcon, description: "A constituent college of Osmania University focusing on technology and chemical engineering.", courses: ["Chemical Engineering", "Food Technology", "Textile Technology"] },
    { id: 20, name: "Mahatma Gandhi Institute of Technology, Hyderabad", logo: LogoIcon, description: "MGIT is dedicated to imparting quality technical education and fostering research and development.", courses: commonCourses },
    { id: 21, name: "Kakatiya Institute of Technology & Science, Warangal", logo: LogoIcon, description: "A premier engineering college in Warangal, known for its academic rigor and industry collaborations.", courses: commonCourses },
    { id: 22, name: "ACE Engineering College, Hyderabad", logo: LogoIcon, description: "A college focused on providing a strong foundation in engineering principles and practices.", courses: commonCourses },
    { id: 23, name: "Teegala Krishna Reddy Engineering College, Hyderabad", logo: LogoIcon, description: "A well-regarded institution offering quality technical education in and around Hyderabad.", courses: commonCourses },
    { id: 24, name: "Vaagdevi Engineering College, Warangal", logo: LogoIcon, description: "An institution committed to providing excellent technical education in the Warangal region.", courses: commonCourses },
    { id: 25, name: "SR Engineering College, Warangal", logo: LogoIcon, description: "An autonomous institution known for its innovative teaching methodologies and research focus.", courses: commonCourses },
    { id: 26, name: "Nalla Malla Reddy Engineering College, Ghatkesar", logo: LogoIcon, description: "Focused on creating skilled engineering professionals with a strong ethical foundation.", courses: commonCourses },
    { id: 27, name: "Bhoj Reddy Engineering College for Women, Hyderabad", logo: LogoIcon, description: "An institution dedicated to empowering women through technical education.", courses: commonCourses },
    { id: 28, name: "Birla Institute of Technology and Science, Hyderabad", logo: LogoIcon, description: "The Hyderabad campus of the prestigious BITS Pilani, offering world-class technical education.", courses: ["Computer Science", "ECE", "Mechanical", "Chemical"] },
    { id: 29, name: "St Martin's Engineering College, Secunderabad", logo: LogoIcon, description: "A leading engineering college with a focus on student-centric learning and holistic development.", courses: commonCourses },
    { id: 30, name: "Sreenidhi Institute of Science and Technology, Hyderabad", logo: LogoIcon, description: "SNIST is known for its strong emphasis on research, innovation, and entrepreneurship.", courses: commonCourses },
    { id: 31, name: "Vasavi College of Engineering, Hyderabad", logo: LogoIcon, description: "An autonomous institution with a legacy of producing competent and ethical engineering graduates.", courses: commonCourses },
    { id: 32, name: "Vidya Jyothi Institute of Technology, Hyderabad", logo: LogoIcon, description: "An autonomous institution dedicated to providing a high-quality learning experience in technology.", courses: commonCourses },
    { id: 33, name: "Mahaveer Institute of Science and Technology", logo: LogoIcon, description: "An institution committed to providing value-based technical education and fostering innovation.", courses: commonCourses },
    { id: 34, name: "Avanthi Institute of Engineering and Technology, Hyderabad", logo: LogoIcon, description: "Part of the Avanthi group, this institute provides comprehensive education in engineering fields.", courses: commonCourses },
    { id: 35, name: "Padmasri Dr Bv Raju Institute of Technology, Hyderabad", logo: LogoIcon, description: "BVRIT is known for its green campus and commitment to excellence in technical education.", courses: commonCourses },
    { id: 36, name: "CVR College of Engineering, Rangareddi", logo: LogoIcon, description: "An autonomous college renowned for its strong academics and placement record in core engineering branches.", courses: commonCourses },
    { id: 37, name: "TKR College of Engineering and Technology, Hyderabad", logo: LogoIcon, description: "A college focused on providing a dynamic learning environment and practical engineering skills.", courses: commonCourses },
    { id: 38, name: "J.B. Institute of Engineering & Technology, Hyderabad", logo: LogoIcon, description: "JBIET is an autonomous institution aiming to produce globally competent engineering professionals.", courses: commonCourses },
    { id: 39, name: "Keshav Memorial Institute of Technology, Hyderabad", logo: LogoIcon, description: "KMIT is known for its focus on computer science and information technology education.", courses: ["CSE", "IT", "Data Science", "AI & ML"] },
    { id: 40, name: "Vignan Institute of Technology & Science, Nalgonda", logo: LogoIcon, description: "An institution dedicated to providing quality technical education in a disciplined environment.", courses: commonCourses },
    { id: 41, name: "Vardhaman College of Engineering, Hyderabad", logo: LogoIcon, description: "An autonomous institution with a strong emphasis on academic excellence and innovation.", courses: commonCourses },
    { id: 42, name: "G Narayanamma Institute of Technology and Science, Hyderabad", logo: LogoIcon, description: "A premier engineering college for women, promoting technical and professional skills.", courses: commonCourses },
    { id: 43, name: "Sridevi Women's Engineering College, Rangareddi", logo: LogoIcon, description: "Empowering women with quality technical education to excel in the engineering profession.", courses: commonCourses },
    { id: 44, name: "Malla Reddy College of Engineering and Technology, Hyderabad", logo: LogoIcon, description: "An autonomous institution under the Malla Reddy Group, offering a variety of engineering programs.", courses: commonCourses },
    { id: 45, name: "JNTU College of Engineering, Hyderabad", logo: LogoIcon, description: "A constituent college of JNTUH, with a long history of excellence in engineering education.", courses: commonCourses },
    { id: 46, name: "Kakatiya University, Warangal", logo: LogoIcon, description: "A public university in Warangal, offering a wide range of undergraduate and postgraduate courses.", courses: commonCourses },
    { id: 47, name: "Matrusri Engineering College, Hyderabad", logo: LogoIcon, description: "A college established by the Matrusri Education Society, focused on providing quality technical education.", courses: commonCourses },
];

export const GENERAL_ENQUIRY_COLLEGE: College = {
  id: 0,
  name: "General Enquiries",
  logo: LogoIcon,
  description: "A general purpose AI assistant for all college-related questions.",
  courses: [...new Set(TOP_COLLEGES.flatMap(c => c.courses))]
};
