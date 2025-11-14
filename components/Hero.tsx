
import React from 'react';

const Hero: React.FC = () => {

  const handleDownloadResume = () => {
    const resumeHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Prabakaran R Resume</title>
<style>
  body { font-family: Arial, sans-serif; line-height: 1.4; }
  h1, h2, h3 { margin: 0; padding: 0; }
  h1 { font-size: 24px; }
  h2 { font-size: 18px; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-top: 20px; }
  p { margin: 5px 0; }
  ul { padding-left: 20px; margin-top: 5px;}
</style>
</head>
<body>
  <div style="text-align: center;">
    <h1>PRABAKARAN R</h1>
    <p>Contact: +91 63839 92062 | prabakaran26121998@gmail.com | Location: Urapakkam, Chengalpattu</p>
  </div>
  
  <h2>Summary</h2>
  <p>A dedicated Software QA Engineer with a Master's in Computer Applications. I specialize in test case design, test script execution, bug tracking, and test planning to ensure robust and user-friendly products. I am confident in my ability to learn and adapt quickly to new technologies and frameworks.</p>

  <h2>Experience</h2>
  <h3>S2 Payments and Tech Solutions – Tech Support (May 2022 - Present)</h3>
  <ul>
    <li>Daily Email Monitoring: Check and respond to client and internal emails promptly.</li>
    <li>Lead Generation: Identify and qualify potential leads through online research and coordinate with sales/marketing for follow-up.</li>
    <li>Service Explanation: Explain payment gateway services, pay-in/pay-out processes, and commercials to clients.</li>
  </ul>
  
  <h3 style="margin-top: 15px;">Neodigibiz Solutions & isoft IT Training – Software Testing (Training & Internship) (2021 - 2023)</h3>
  <ul>
    <li>Provided Merchant API Integration Support.</li>
    <li>Collaborated with the development team to resolve issues.</li>
    <li>Checked logs and resolved technical issues promptly.</li>
    <li>Conducted transaction monitoring to ensure system integrity.</li>
    <li>Performed daily backups of transaction data.</li>
  </ul>

  <h2>Education</h2>
  <p><b>Master of Computer Applications (MCA) - 73%</b><br>
  Rajiv Gandhi College of Engineering & Technology (Pondicherry University)<br>
  (Completed 2021)</p>
  
  <p style="margin-top: 15px;"><b>Bachelor of Computer Applications (BCA) - 69%</b><br>
  St.Joseph's College of Arts & Science (Tiruvalluvar University)<br>
  (Completed 2019)</p>

  <h2>Technical Skills</h2>
  <p><b>Languages & Databases:</b> Java, SQL</p>
  <p><b>Testing Tools:</b> Selenium, TestNG, Postman, Jira</p>
  <p><b>Build & IDE:</b> Maven, Eclipse</p>
  <p><b>Web:</b> HTML, CSS</p>
  <p><b>Methodologies:</b> Agile, Waterfall, SDLC, STLC</p>

  <h2>Key Competencies</h2>
  <ul>
    <li>Test Scripting & Execution with TestNG Framework</li>
    <li>Test Case Design based on user requirements and stories</li>
    <li>Bug Reporting and collaboration with developers</li>
    <li>Test Planning for new and existing software</li>
    <li>Regression Testing to ensure stability after code changes</li>
  </ul>
</body>
</html>
`;
    const blob = new Blob([resumeHtml.trim()], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prabakaran_R_Resume.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="hero" className="min-h-[calc(90vh-6rem)] flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          <p className="text-lg md:text-xl text-[var(--color-primary)] font-medium mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-4">Prabakaran R.</h1>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-6">I build quality through testing.</h2>
          <p className="max-w-xl mx-auto md:mx-0 text-base md:text-lg text-slate-600 mb-8">
           A dedicated Software QA Engineer with a Master's in Computer Applications. I specialize in test case design, test script execution, bug tracking, and test planning to ensure robust and user-friendly products.
          </p>
          <div className="flex items-center justify-center md:justify-start">
              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center bg-[var(--color-accent)] text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-[var(--color-accent-hover)] transition-transform duration-300 transform hover:scale-105"
              >
                Download Resume
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
          </div>
        </div>
        <div className="hidden md:block">
            <img 
              src="public/image/18824957.jpg"
              alt="An illustration of a computer setup with code on the screen, a magnifying glass, and gears, representing the concept of code testing and quality assurance."
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
        </div>
      </div>
    </section>
  );
};

export default Hero;
