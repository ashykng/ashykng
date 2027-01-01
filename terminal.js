// $('body').terminal({

//     // ==========================================
//     // AVAILABLE COMMANDS
//     // ==========================================
//     ls: function() {
//         this.echo(
//             'skill      -> My technical skills\n' +
//             'education  -> My education\n' +
//             'experience -> My professional experience\n' +
//             'projects   -> My projects\n' +
//             'contact    -> Ways of contacting me\n' +
//             'resume     -> Download PDF version of my resume\n' +
//             '!?         -> Something unexpected\n'
//         );
//     },

//     // ==========================================
//     // TECHNICAL SKILLS
//     // ==========================================
//     skill: function() {
//         this.echo(
//             '================ TECHNICAL SKILLS ================\n\n' +

//             'Languages:\n' +
//             '  C#, TypeScript, JavaScript, Python, Java, SQL\n\n' +

//             'Frontend Development:\n' +
//             '  Angular, React, Next.js, HTML5, CSS3\n' +
//             '  Tailwind CSS, Bootstrap, PrimeNG, RxJS\n\n' +

//             'Backend Development:\n' +
//             '  ASP.NET Core, Django, Django REST Framework\n' +
//             '  Flask, Spring Boot, REST APIs\n\n' +

//             'Architecture & Design:\n' +
//             '  Clean Architecture, Microservices\n' +
//             '  API Gateway, Identity Services\n\n' +

//             'Databases & DevOps:\n' +
//             '  PostgreSQL, Redis, MySQL, SQLite\n' +
//             '  Docker, Docker Compose, Kubernetes, .NET Aspire\n\n' +

//             'Tools & Other Technologies:\n' +
//             '  Git, GitHub, Swagger / OpenAPI, Linux\n' +
//             '  Kotlin Multiplatform, JavaFX, Cordova\n' +
//             '  BeautifulSoup, Selenium, ESP32, Arduino\n'
//         );
//     },

//     // ==========================================
//     // SOMETHING UNEXPECTED
//     // ==========================================
//     '!?': function() {
//         this.echo("I like your curiosity :D\n");
//     },

//     // ==========================================
//     // EDUCATION
//     // ==========================================
//     education: function() {
//         this.echo(
//             '[[;rgb(255,255,255);]University of Tabriz]\n' +
//             'Bachelor\'s Degree in Computer Engineering\n' +
//             'October 2023 - Present\n'
//         );
//     },

//     // ==========================================
//     // CONTACT INFORMATION
//     // ==========================================
//     contact: function() {
//         this.echo('================ CONTACT ME ================\n');

//         const github = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng'>GitHub</a>");

//         const linkedin = $("<a target='_blank' rel='noopener noreferrer' href='https://www.linkedin.com/in/ashykng/'>LinkedIn</a>");

//         const email = $("<a href='mailto:ashkan.tavassoli.2005@gmail.com'>Email</a>");

//         this.echo('GitHub: ');
//         this.echo(github);

//         this.echo('LinkedIn: ');
//         this.echo(linkedin);

//         this.echo('Email: ');
//         this.echo(email);
//     },

//     // ==========================================
//     // RESUME DOWNLOAD
//     // ==========================================
//     resume: function() {
//         this.echo('Here is my latest resume:\n');

//         const resume = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/ashykng/raw/ashykng.github.io/Ashkan%20Tavassoli.pdf'>Download Resume (PDF)</a>");

//         this.echo(resume);
//     },

//     // ==========================================
//     // PROFESSIONAL EXPERIENCE
//     // ==========================================
//     experience: function() {

//         // Azarbaijan Software Developers
//         this.echo(
//             '\n[[;rgb(255,255,255);]Azarbaijan Software Developers (ASD)]\n' +
//             'February 2026 - Present\n' +
//             '[[;rgb(255,165,0);]Full Stack Developer]\n' +
//             '\t- Develop government-sector applications using ASP.NET Core, C#, Angular, and TypeScript.\n' +
//             '\t- Build modular backend features following Clean Architecture principles.\n' +
//             '\t- Contribute to a microservices environment using Redis and API Gateway infrastructure.\n' +
//             '\t- Integrate Angular applications with distributed backend APIs and a separately deployed identity service.\n'
//         );

//         // Mozayedegar
//         this.echo(
//             '\n[[;rgb(255,255,255);]Mozayedegar]\n' +
//             'May 2023 - January 2024\n' +
//             '[[;rgb(255,165,0);]Python Developer]\n' +
//             '\t- Develop dynamic web interfaces using HTML, CSS, and JavaScript.\n' +
//             '\t- Design and implement RESTful APIs using Django and Flask.\n' +
//             '\t- Document APIs using Swagger / OpenAPI.\n' +
//             '\t- Automate data collection using BeautifulSoup and Selenium.\n' +
//             '\t- Store collected data in PostgreSQL databases.\n' +
//             '\t- Containerize applications with Docker and deploy them to servers.\n'
//         );

//         // Professional Development
//         this.echo(
//             '\n[[;rgb(255,255,255);]Professional Development & Independent Projects]\n' +
//             'February 2024 - January 2026\n' +
//             '[[;rgb(255,165,0);]Self-Directed Development]\n' +
//             '\t- Strengthened frontend development skills with Angular, React, and Next.js.\n' +
//             '\t- Expanded backend experience with .NET and REST API development.\n' +
//             '\t- Explored software architecture, database integration, and distributed systems.\n' +
//             '\t- Developed independent web and cross-platform software projects.\n'
//         );
//     },

//     // ==========================================
//     // PROJECTS
//     // ==========================================
//     projects: function() {

//         // Reservation
//         this.echo(
//             '\n[[;rgb(255,255,255);]Reservation (Nobatban) - Salon Appointment Platform]\n' +
//             'A full-stack salon discovery and appointment booking platform.\n' +
//             '\t- Salon discovery and service listings.\n' +
//             '\t- Staff scheduling and availability management.\n' +
//             '\t- Appointment booking functionality.\n' +
//             '\t- Backend architecture using ASP.NET Core and YARP.\n' +
//             '\t- Next.js frontend with PostgreSQL and Redis.\n' +
//             '\t- Docker and Kubernetes deployment workflows.\n' +
//             'Technologies: ASP.NET Core, YARP, Next.js, PostgreSQL, Redis, .NET Aspire\n'
//         );

//         const reservation = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/Reservation'>View on GitHub</a>");
//         this.echo(reservation);


//         // Soft98 Angular
//         this.echo(
//             '\n[[;rgb(255,255,255);]Soft98 Angular - Persian RTL Web Interface]\n' +
//             'An Angular recreation of a Persian software portal.\n' +
//             '\t- Right-to-left layout and navigation.\n' +
//             '\t- Software and news listing interfaces.\n' +
//             '\t- Client-side search functionality.\n' +
//             'Technologies: Angular, TypeScript, PrimeNG, RxJS, Tailwind CSS\n'
//         );

//         const soft98 = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/soft98-angular'>View on GitHub</a>");
//         this.echo(soft98);


//         // Java Spring E-commerce
//         this.echo(
//             '\n[[;rgb(255,255,255);]Java Spring E-commerce]\n' +
//             'An e-commerce application featuring:\n' +
//             '\t- User authentication.\n' +
//             '\t- Product management.\n' +
//             '\t- Shopping cart functionality.\n' +
//             'Technologies: Java, Spring Boot\n'
//         );

//         const ecommerce = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/java-spring-e-commerce'>View on GitHub</a>");
//         this.echo(ecommerce);


//         // JavaFX Student Management
//         this.echo(
//             '\n[[;rgb(255,255,255);]JavaFX Student Management]\n' +
//             'A desktop CRUD application with file-based data storage.\n' +
//             'Technologies: Java, JavaFX\n'
//         );

//         const student = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/javafx-student-management'>View on GitHub</a>");
//         this.echo(student);


//         // Smart Home Automation
//         this.echo(
//             '\n[[;rgb(255,255,255);]Smart Home Automation]\n' +
//             'A smart home automation prototype combining hardware and software.\n' +
//             '\t- ESP32-based sensor and control functionality.\n' +
//             '\t- HTTP API integration.\n' +
//             '\t- React dashboard for device management.\n' +
//             '\t- Cordova mobile application wrapper.\n' +
//             'Technologies: ESP32, React, Cordova, HTTP API\n'
//         );

//         const smartHome = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/smart-home'>View on GitHub</a>");
//         this.echo(smartHome);


//         // Auto Bin
//         this.echo(
//             '\n[[;rgb(255,255,255);]Auto Bin]\n' +
//             'A touch-free automatic trash bin prototype.\n' +
//             '\t- Ultrasonic sensor for proximity detection.\n' +
//             '\t- Servo motor for automatic lid control.\n' +
//             'Technologies: Arduino, Ultrasonic Sensor, Servo Motor\n'
//         );

//         const autoBin = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng/auto-bin'>View on GitHub</a>");
//         this.echo(autoBin);

//         this.echo(
//             '\n==================================================\n' +
//             'More projects available on my GitHub profile!\n'
//         );

//         const github = $("<a target='_blank' rel='noopener noreferrer' href='https://github.com/ashykng'>Explore My GitHub</a>");
//         this.echo(github);
//     }

// }, {

//     // ==========================================
//     // TERMINAL CONFIGURATION
//     // ==========================================
//     checkArity: false,
//     completion: true,

//     greetings:
//         '[[;rgb(255,255,255);]Welcome to my online portfolio!]\n' +
//         '[[;rgb(255,255,255);]My name is Ashkan Tavassoli.]\n' +
//         '[[;rgb(19,124,139);]Full-Stack Web Developer | .NET & Angular]\n\n' +
//         'I build modern web applications and backend systems.\n\n' +
//         'Type [[;rgb(255,165,0);]ls] to explore my portfolio!\n'

// });



(function ($) {
  'use strict';

  // Mobile navigation
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  // Subtle section reveal. The page remains fully readable without IntersectionObserver.
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  // jQuery Terminal setup
  if (!$.fn.terminal || !document.getElementById('terminal-window')) {
    console.error('jQuery Terminal did not load. Check the CDN links in index.html.');
    return;
  }

  function echoLink(terminal, label, url) {
    const safeUrl = $('<a>', {
      href: url,
      target: '_blank',
      rel: 'noopener noreferrer',
      text: label
    });
    terminal.echo(safeUrl);
  }

  const commands = {
    help: function () {
      this.echo(
        'Available commands:\n' +
        '  ls         List all commands\n' +
        '  skill      Explore my technical skills\n' +
        '  education  View my education\n' +
        '  experience View my professional experience\n' +
        '  projects   Browse selected projects\n' +
        '  contact    Find ways to reach me\n' +
        '  resume     Open my PDF resume\n' +
        '  clear      Clear the terminal\n' +
        '  !?         A little surprise\n'
      );
    },

    ls: function () {
      this.exec('help');
    },

    skill: function () {
      this.echo(
        '================ TECHNICAL SKILLS ================\n\n' +
        'Languages:\n' +
        '  C#, TypeScript, JavaScript, Python, Java, SQL\n\n' +
        'Frontend:\n' +
        '  Angular, React, Next.js, HTML5, CSS3\n' +
        '  Tailwind CSS, Bootstrap, PrimeNG, RxJS\n\n' +
        'Backend:\n' +
        '  ASP.NET Core, Django, Django REST Framework\n' +
        '  Flask, Spring Boot, REST APIs\n\n' +
        'Architecture:\n' +
        '  Clean Architecture, Microservices\n' +
        '  API Gateway, Identity Services\n\n' +
        'Data & DevOps:\n' +
        '  PostgreSQL, Redis, MySQL, SQLite\n' +
        '  Docker, Docker Compose, Kubernetes, .NET Aspire\n\n' +
        'Tools & Other:\n' +
        '  Git, GitHub, Swagger / OpenAPI, Linux\n' +
        '  Kotlin Multiplatform, JavaFX, Cordova\n' +
        '  BeautifulSoup, Selenium, ESP32, Arduino'
      );
    },

    education: function () {
      this.echo(
        'University of Tabriz\n' +
        'Bachelor’s Degree in Computer Engineering\n' +
        'October 2023 — Present'
      );
    },

    experience: function () {
      this.echo(
        '[[b;#edf4f5;]Azarbaijan Software Developers (ASD)]\n' +
        'February 2026 — Present\n' +
        '[[;#61d8c5;]Full Stack Developer]\n' +
        '  - Develop government-sector applications using ASP.NET Core, C#, Angular, and TypeScript.\n' +
        '  - Build modular backend features following Clean Architecture principles.\n' +
        '  - Contribute to a microservices environment using Redis and API Gateway infrastructure.\n' +
        '  - Integrate Angular applications with distributed APIs and a separately deployed identity service.\n'
      );

      this.echo(
        '\n[[b;#edf4f5;]Professional Development & Independent Projects]\n' +
        'February 2024 — January 2026\n' +
        '[[;#61d8c5;]Self-Directed Development]\n' +
        '  - Developed skills across Angular, React, Next.js, and .NET.\n' +
        '  - Explored backend APIs, software architecture, database integration, and cross-platform projects.\n'
      );

      this.echo(
        '\n[[b;#edf4f5;]Mozayedegar]\n' +
        'May 2023 — January 2024\n' +
        '[[;#61d8c5;]Python Developer]\n' +
        '  - Developed dynamic web interfaces using HTML, CSS, and JavaScript.\n' +
        '  - Designed RESTful APIs using Django and Flask.\n' +
        '  - Documented APIs using Swagger / OpenAPI.\n' +
        '  - Automated data collection using BeautifulSoup and Selenium.\n' +
        '  - Stored collected data in PostgreSQL and deployed applications using Docker.'
      );
    },

    projects: function () {
      this.echo(
        '[[b;#edf4f5;]01. Reservation (Nobatban)]\n' +
        'Salon discovery and appointment booking platform.\n' +
        'Stack: ASP.NET Core, YARP, Next.js, PostgreSQL, Redis, .NET Aspire'
      );
      echoLink(this, 'GitHub repository — Reservation', 'https://github.com/ashykng/Reservation');

      this.echo(
        '\n[[b;#edf4f5;]02. Soft98 Angular]\n' +
        'Persian RTL software portal interface with listings and client-side search.\n' +
        'Stack: Angular, TypeScript, PrimeNG, RxJS, Tailwind CSS'
      );
      echoLink(this, 'GitHub repository — Soft98 Angular', 'https://github.com/ashykng/soft98-angular');

      this.echo(
        '\n[[b;#edf4f5;]03. Java Spring E-commerce]\n' +
        'E-commerce application with authentication, product management, and cart functionality.'
      );
      echoLink(this, 'GitHub repository — Java Spring E-commerce', 'https://github.com/ashykng/java-spring-e-commerce');

      this.echo(
        '\n[[b;#edf4f5;]04. JavaFX Student Management]\n' +
        'Desktop CRUD application with file-based storage.'
      );
      echoLink(this, 'GitHub repository — JavaFX Student Management', 'https://github.com/ashykng/javafx-student-management');

      this.echo(
        '\n[[b;#edf4f5;]05. Smart Home Automation]\n' +
        'ESP32 sensor and control prototype with an HTTP API, React dashboard, and Cordova wrapper.'
      );
      echoLink(this, 'GitHub repository — Smart Home', 'https://github.com/ashykng/smart-home');

      this.echo(
        '\n[[b;#edf4f5;]06. Auto Bin]\n' +
        'Touch-free bin lid prototype using ultrasonic detection and a servo motor.'
      );
      echoLink(this, 'GitHub repository — Auto Bin', 'https://github.com/ashykng/auto-bin');

      this.echo('\nMore code and experiments:');
      echoLink(this, 'github.com/ashykng', 'https://github.com/ashykng');
    },

    contact: function () {
      this.echo('Let’s connect:\n');
      this.echo('Email: ashkan.tavassoli.2005@gmail.com');
      echoLink(this, 'Send me an email', 'mailto:ashkan.tavassoli.2005@gmail.com');
      echoLink(this, 'GitHub — github.com/ashykng', 'https://github.com/ashykng');
      echoLink(this, 'LinkedIn — linkedin.com/in/ashykng', 'https://www.linkedin.com/in/ashykng/');
    },

    resume: function () {
      this.echo('Opening my resume...');
      window.open('https://github.com/ashykng/ashykng/raw/ashykng.github.io/Ashkan%20Tavassoli.pdf', '_blank', 'noopener,noreferrer');
    },

    clear: function () {
      this.clear();
    },

    '!?': function () {
      this.echo('I like your curiosity :D');
    }
  };

  const terminal = $('#terminal-window').terminal(commands, {
    greetings:
      '[[b;#edf4f5;]Welcome to Ashkan’s portfolio terminal.]\n' +
      'Type [[b;#61d8c5;]help] or [[b;#61d8c5;]ls] to see what you can explore.\n',
    prompt: '[[b;#61d8c5;]ashkan@portfolio:~$] ',
    checkArity: false,
    completion: ['help', 'ls', 'skill', 'education', 'experience', 'projects', 'contact', 'resume', 'clear', '!?'],
    greetingsVersion: false,
    name: 'ashkan-portfolio-terminal',
    height: 310,
    onInit: function () {
      this.echo('Tip: use ↑ and ↓ to navigate command history.');
    }
  });

  // The command shortcuts next to the terminal send a command into the same session.
  document.querySelectorAll('[data-terminal-command]').forEach(function (button) {
    button.addEventListener('click', function () {
      const command = button.getAttribute('data-terminal-command');
      if (command && terminal) {
        terminal.exec(command);
        document.getElementById('terminal').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Highlight the navigation item for the section currently in view.
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const observedSections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    observedSections.forEach(function (section) { sectionObserver.observe(section); });
  }
})(jQuery);
