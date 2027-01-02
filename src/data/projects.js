export const projects = [
  {
    slug: 'blueflow',
    title: 'BlueFlow',
    subtitle: 'Task Management Web Application',
    category: 'Full-Stack',
    summary:
      'BlueFlow is a full-stack task management application built to help users organise their work through multiple task lists and individual tasks. It combines a Django REST Framework backend with a JavaScript and Bootstrap frontend.',
    image: '/projects/blueflow.png',
    imageCrop: 'center',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'SQLite',
      'JavaScript',
      'Bootstrap',
    ],
    repository: 'https://github.com/nazzyvin/todo-app',
    liveUrl: 'https://blueflow.pythonanywhere.com/',
    caseStudy: {
      overview: [
        'BlueFlow is a full-stack task management application built to help users organise their work through multiple task lists and individual tasks. It combines a Django REST Framework backend with a JavaScript and Bootstrap frontend.',
        'Users can register and log in, create and manage lists, add and complete tasks, set due dates, search their content, and manage account settings.',
      ],
      sections: [
        {
          heading: 'Problem and purpose',
          paragraphs: [
            'BlueFlow was created to give users a structured way to organise their work through multiple task lists and individual tasks, keeping list and task management together in one application.',
          ],
        },
        {
          heading: 'Backend API and frontend communication',
          paragraphs: [
            'The backend is built with Django REST Framework, and the frontend uses JavaScript and Bootstrap. The browser interface is designed to communicate with the backend API to support the task-management features.',
          ],
        },
        {
          heading: 'Authentication and user-specific task management',
          paragraphs: [
            'Users can register and log in to access the application. Account settings and task management are part of the authenticated experience.',
          ],
        },
        {
          heading: 'List and task management functionality',
          paragraphs: [
            'Users can create and manage lists, add and complete tasks, set due dates, search their content, and manage account settings.',
          ],
        },
        {
          heading: 'Challenges, decisions and lessons learned',
          paragraphs: [
            'First-draft placeholder: specific challenges, decisions, and lessons learned will be added here once verified.',
          ],
        },
      ],
    },
  },
  {
    slug: 'qr-content-extractor',
    title: 'QR Content Extractor',
    subtitle: 'QR Code and Barcode Content Extraction',
    category: 'Full-Stack',
    summary:
      'QR Content Extractor is a web application that reads QR codes and barcodes from uploaded images, identifies the type of content they contain, and provides structured results with relevant actions. It combines a FastAPI backend and image-processing tools with a browser-based interface.',
    image: '/projects/qr-content-extractor.png',
    imageCrop: 'top',
    technologies: [
      'Python',
      'FastAPI',
      'OpenCV',
      'Pillow',
      'Pyzbar',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    repository: 'https://github.com/nazzyvin/qr_content_extractor',
    liveUrl: null,
    caseStudy: {
      overview: [
        'QR Content Extractor is a web application that reads QR codes and barcodes from uploaded images, identifies the type of content they contain, and provides structured results with relevant actions.',
        'It combines a FastAPI backend and image-processing tools with a browser-based interface.',
      ],
      sections: [
        {
          heading: 'Image upload and decoding workflow',
          paragraphs: [
            'The application accepts uploaded images and processes them to detect and decode QR codes and barcodes before returning results to the browser interface.',
          ],
        },
        {
          heading: 'QR code and barcode format support',
          paragraphs: [
            'The application reads both QR codes and barcodes from uploaded images.',
          ],
        },
        {
          heading: 'Content-type detection and parsing',
          paragraphs: [
            'Once content is decoded, the application identifies the type of content and presents structured results with relevant actions.',
          ],
        },
        {
          heading: 'Browser interface and API communication',
          paragraphs: [
            'A browser-based interface handles the upload and result display, working with the FastAPI backend and image-processing pipeline.',
          ],
        },
        {
          heading: 'Image-processing challenges and lessons learned',
          paragraphs: [
            'First-draft placeholder: specific image-processing challenges and lessons learned will be added here once verified.',
          ],
        },
      ],
    },
  },
  {
    slug: 'academic-portfolio',
    title: 'Academic Portfolio',
    subtitle: 'Responsive Academic Portfolio Website',
    category: 'Frontend',
    summary:
      'A multi-page website created to present academic background, learning journey, projects and contact information. The project demonstrates early experience with frontend development, responsive layouts, interactive navigation and client-side form validation.',
    image: '/projects/academic-portfolio.png',
    imageCrop: 'center',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repository: 'https://github.com/nazzyvin/academic-portfolio',
    liveUrl: 'https://nazzyvin.github.io/academic-portfolio/',
    caseStudy: null,
  },
  {
    slug: 'library-management-api',
    title: 'Library Management API',
    subtitle: 'Learning Project',
    category: 'Backend',
    summary:
      'A completed learning project exploring REST API development with Python and FastAPI. It models a simple library system with API routes for managing users, books and borrowing records.',
    image: '/projects/library-management-api.png',
    imageCrop: 'center',
    technologies: ['Python', 'FastAPI', 'Pydantic'],
    repository: 'https://github.com/nazzyvin/python_project/tree/main/library_api',
    liveUrl: null,
    context:
      'Completed learning project developed with AI assistance. Uses in-memory storage.',
    caseStudy: null,
  },
]
