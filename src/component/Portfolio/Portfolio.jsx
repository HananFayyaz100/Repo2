import React, { useState } from 'react';
import './Portfolio.css';
const projectsData = [
  {
    id: 1,
    category: 'UI/UX',
    title: 'hanan Vista Properties',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/project1.jpg',
    email: 'contact@example.com',
  },
  {
    id: 2,
    category: 'UI/UX',
    title: 'Vista Toure',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/project2.jpg',
    email: 'jfs1@gmail.com',
  },
  {
    id: 3,
    category: 'UI/UX',
    title: 'Vista Properties',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/project3.jpg',
    email: 'logo@example.com',
  },
  {
    id: 4,
    category: 'UI/UX',
    title: 'Branding Project',
    description: "Branding and marketing assets.",
    imageUrl: 'src/component/Portfolio/project6.jpg',
    email: 'branding@example.com',

  },
  {
    id: 5,
    category: 'Logo',
    title: 'Branding Project',
    description: "A vibrant clothing brand that brings boldcolors and stunning designs to life, craftedfor you. At GraFist, fashion meets creativity because style should be as unique as you are.",
    imageUrl: 'src/component/Portfolio/project5.jpg',
    email: 'branding@example.com',
  },
  {
    id: 6,
    category: 'Logo',
    title: 'Rolex Brand',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/project6.jpg',
    email: 'branding@example.com',
  },
  {
    id: 7,
    category: 'Logo',
    title: 'Branding Project',
    description: "Discover a vibrant collection of premium kitchenware and home décor that brings calm, comfort, and elegance to every cooking routine. Utensiluxx turns everyday moments into luxurious experiences with stylish, functional accessories.",
    imageUrl: 'src/component/Portfolio/pro7.jpg',
    email: 'branding@example.com',
  },
  {
    id: 8,
    category: 'Social media',
    title: 'Branding Project',
    description: "Branding and marketing assets.",
    imageUrl: 'src/component/Portfolio/pro15.jpg',
    email: 'branding@example.com',
  },
  {
    id: 9,
    category: 'Social media',
    title: 'Social Media Post',
    description: "Explore the projects I've worked on below,demonstrating my skills",
    imageUrl: 'src/component/Portfolio/pro9.jpg',
    email: 'socailmediag@example.com',
  },
  {
    id: 10,
    category: 'Social media',
    title: 'Trading',
    description: "Explore the projects I've worked on below,demonstrating my skills",
    imageUrl: 'src/component/Portfolio/pro10.jpg',
    email: 'branding@example.com',
  },
  {
    id: 11,
    category: 'Social media',
    title: 'Army',
    description: "Explore the projects I've worked on below,demonstrating my skills",
    imageUrl: 'src/component/Portfolio/pro11.jpg',
    email: 'branding@example.com',
  },
  {
    id: 12,
    category: 'Social media',
    title: 'Trading',
    description: "Explore the projects I've worked on below,demonstrating my skills",
    imageUrl: 'src/component/Portfolio/pro12.jpg',
    email: 'branding@example.com',
  },
  {
    id: 13,
    category: 'Branding',
    title: 'Branding',
    description: "Explore the projects I've worked on below,demonstrating my skills",
    imageUrl: 'src/component/Portfolio/pro13.jpg',
    email: 'branding@example.com',
  },
  {
    id: 14,
    category: 'Branding',
    title: 'Branding',
    description: "Explore the projects I've worked on below,demonstrating my skills,",
    imageUrl: 'src/component/Portfolio/pro14.jpg',
    email: 'branding@example.com',
  },
  {
    id: 15,
    category: 'Social media',
    title: 'Bussiness Digital Marketing',
    description: "Explore the projects I've worked on below,demonstrating my skills,",
    imageUrl: 'src/component/Portfolio/pro8.jpg',
    email: 'branding@example.com',
  },
  {
    id: 16,
    category: 'Branding',
    title: 'Book Design',
    description: "Explore the projects I've worked on below,demonstrating my skills,",
    imageUrl: 'src/component/Portfolio/pro16.jpg',
    email: 'branding@example.com',
  },
  {
    id: 17,
    category: 'Branding',
    title: 'Branding Project',
    description: "Explore the projects I've worked on below,demonstrating my skills,",
    imageUrl: 'src/component/Portfolio/pro17.jpg',
    email: 'branding@example.com',
  },
  {
    id: 18,
    category: 'UI/UX',
    title: 'Branding Project',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/project4.jpg',
    email: 'branding@example.com',
  },
  {
    id: 19,
    category: 'Logo',
    title: 'Logo',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/Llogo.jpg',
    email: 'branding@example.com',
  },
  {
    id: 20,
    category: 'Logo',
    title: 'Logo',
    description: "Explore the projects I've worked on below,demonstrating my skills,WWW.jfsl@gmail.com",
    imageUrl: 'src/component/Portfolio/seven.jpg',
    email: 'branding@example.com',
  }   
  
  // Add more projects as needed
];

const categories = ['All', 'UI/UX', 'Logo', 'Social media', 'Branding'];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  


  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section className="portfolio-section">
      <h2 className="portfolio-title">
         <span className="highlight">My Portfolio</span>
      </h2>
      <p className="portfolio-subtitle">
        Explore the projects I've worked on below, demonstrating my skills,
        creativity, and dedication to delivering high-quality work:.
      </p>

      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${
              activeCategory === category ? 'active' : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(({ id, title, description, imageUrl, email }) => (
          <div data-aos="fade-up" data-aos-duration={1000} key={id} className="project-card">
            <img src={imageUrl} alt={title} className="project-image" />
            <div className="project-popup">
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={`mailto:${email}`} className="project-email">
                {email}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
