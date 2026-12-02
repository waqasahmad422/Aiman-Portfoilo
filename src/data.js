// ---- Edit your contact details & links here ----
export const profile = {
  name: 'Aiman Ali',
  role: 'Graphic Designer & Video Editor',
  email: 'sayyedyair623@gmail.com',
  phone: '03138685282',
  whatsapp: 'https://wa.me/923138685282',
  location: 'Peshawar, KPK, Pakistan',
  // LinkedIn comes from the QR code on your portfolio. Replace the other '#' links with real URLs.
  socials: {
    linkedin: 'https://www.linkedin.com/in/aimanali1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    instagram: 'https://www.instagram.com/muhammad566929?exln=Z21iOHFtdTMzNGp1',
    facebook: '#', // not added yet (icon stays hidden)
    behance: '#', // not added yet (icon stays hidden)
  },
}

export const nav = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/skills', 'Skills'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']]

export const education = [
  { year: '2020', title: 'Matriculation — SSC', place: 'GGHS Ocha Wala Shabqadar', note: 'Marks: 889 / 1100 (80.8%)' },
  { year: '2022', title: 'Intermediate — FA', place: 'BISE Peshawar', note: 'Marks: 869 / 1100 (79%)' },
  { year: '2025', title: 'Associate Degree in Political Science', place: 'Bacha Khan University, Charsadda, Pakistan', note: 'CGPA: 3.88 / 4.0 — Distinction' },
]

export const certification = { title: 'Graphic Designing Certificate', place: 'Arfa Karim Technology Incubator, Peshawar', length: '3 months — fully certified', date: 'Sep 19, 2025' }

export const services = [
  ['Logo & Branding Design', 'Memorable marks and identity systems that make a business recognisable.', 'Shapes'],
  ['Print Design', 'Flyers, brochures and stationery that look sharp on paper.', 'Printer'],
  ['Graphic Design', 'Clean, purposeful visuals for campaigns, ads and promotions.', 'PenTool'],
  ['Social Media Design', 'Posts and carousels that stop the scroll and carry the message.', 'Smartphone'],
  ['Packaging Design', 'Product packaging and label concepts with shelf presence.', 'Package'],
  ['Web Layout Design', 'Website layouts planned around clarity, hierarchy and flow.', 'Monitor'],
  ['Typography', 'Type-led layouts with strong rhythm and readable hierarchy.', 'Type'],
  ['Video Editing', 'Cuts, pacing and motion that turn raw footage into a story.', 'Clapperboard'],
]

export const tools = [['ai', 'Adobe Illustrator'], ['ps', 'Adobe Photoshop'], ['pr', 'Adobe Premiere Pro'], ['canva', 'Canva'], ['corel', 'CorelDRAW'], ['office', 'MS Office']]

// Skills page content. 'use' lines are short descriptions — edit to match your real workflow.
export const toolGroups = [
  { title: 'Design & Illustration', icon: 'PenTool', items: [['ai', 'Adobe Illustrator', 'Logos, vector artwork, brand marks'], ['ps', 'Adobe Photoshop', 'Social posts, photo edits, ad creatives'], ['corel', 'CorelDRAW', 'Print layouts and vector design'], ['canva', 'Canva', 'Quick social content and templates']] },
  { title: 'Video & Office', icon: 'Clapperboard', items: [['pr', 'Adobe Premiere Pro', 'Cutting, pacing and finishing video'], ['office', 'MS Office', 'Documents, presentations and spreadsheets']] },
]
export const designSkills = ['Logo & Branding', 'Typography', 'Social Media Design', 'Print Design', 'Packaging Design', 'Web Layout Design', 'Video Editing', 'Layout & Composition']
// Taken from the bio on the About page.
export const strengths = [
  ['Analytical thinking', 'Research and analysis skills from a Political Science degree, applied to design problems.'],
  ['Communication', 'Clear, strong communication with clients and teammates.'],
  ['Collaboration', 'A collaborative spirit and comfort working with others.'],
  ['Adaptability', 'Able to adjust quickly in fast-paced environments.'],
]

// Generic working process — edit the wording to match how you actually work.
export const process = [
  ['Discover', 'Understand the brand, audience and goal before a single shape is drawn.'],
  ['Concept', 'Sketch directions and pick the idea that communicates most clearly.'],
  ['Design', 'Build it with deliberate typography, color and layout, then refine the details.'],
  ['Deliver', 'Export production-ready files for social, print or web, with revisions as needed.'],
]

export const languages = [['English', 'Proficient'], ['Urdu', 'Fluent'], ['Pashto', 'Native']]
export const hobbies = ['Reading Books', 'Graphic Designing', 'Learning New Skills']

const img = (f) => `${import.meta.env.BASE_URL}images/${f}`
export const categories = ['All', 'Social Media', 'Logo & Branding', 'Print', 'Web Layout', 'Other Designs']
// Add new work: drop an image in public/images and add a row here.
export const projects = [
  ['post-bcl-hiring', 'We Are Hiring — Graphic Designer', 'Social Media'],
  ['post-digital-marketing', 'Digital Marketing Admissions', 'Social Media'],
  ['post-hiring-wide', 'Join the TechNova X Team', 'Social Media'],
  ['post-explore', 'Explore. Innovate. Excel.', 'Social Media'],
  ['post-future-tech', 'Shaping the Future of Technology', 'Social Media'],
  ['post-technova-partner', 'Innovate. Upgrade. Lead.', 'Social Media'],
  ['post-restaurant', 'Run Your Restaurant Smarter', 'Social Media'],
  ['post-neon-cafe', 'Neon Nexus Cafe Promotion', 'Social Media'],
  ['post-travel', 'Time to Travel Poster', 'Social Media'],
  ['carousel-roadmap', 'Pick a Number & Grow Your Business — Carousel', 'Social Media'],
  ['carousel-restaurant', 'Restaurant Sales Mistakes — Carousel', 'Social Media'],
  ['logo-wall', 'TechNova X Logo — Office Wall', 'Logo & Branding'],
  ['logo-building', 'TechNova X Logo — Building Sign', 'Logo & Branding'],
  ['logo-shah', 'Shah Wraps & Burgers Logo', 'Logo & Branding'],
  ['print-brochure', 'TechNova X Tri-fold Brochure', 'Print'],
  ['print-flyer', 'Complete IT Solutions Flyer', 'Print'],
  ['print-stationery', 'TechNova X Stationery Set', 'Print'],
  ['web-monitor', 'TechNova X Website Hero', 'Web Layout'],
  ['web-technova', 'TechNova X Landing Page', 'Web Layout'],
  ['web-neon', 'Neon Nexus Cafe Website', 'Web Layout'],
  ['other-drinks', 'Fresh Drinks — Strawberry Milkshake', 'Other Designs'],
  ['other-rouge', 'Rouge Velvet Beauty Ad', 'Other Designs'],
  ['other-look', 'Magic World — Look Event Poster', 'Other Designs'],
  ['other-fashion', 'Fashion Expert', 'Other Designs'],
  ['other-memories', 'Memories Never Die', 'Other Designs'],
].map(([f, title, category]) => ({ src: img(f + '.jpg'), title, category }))

export { img }

export const featured = ['post-bcl-hiring.jpg', 'logo-shah.jpg', 'other-look.jpg', 'print-stationery.jpg', 'post-travel.jpg', 'web-monitor.jpg']
  .map((f) => projects.find((p) => p.src.endsWith(f)))
