import type { Project, CarouselItem } from '../types';

export const personalInfo = {
  name: "Netoiu Oana Mihaela",                   
  title: "Student la Facultatea de Inginerie in LImbi Straine (CTI-E)",              
  description: `Studenta in anul 2 la FILS CTI-E, pasionata de web development si dezvoltarea modelelor de machine learning`,                         // ← descrierea ta (2-3 propoziții)
  profileImage: "/images/profile.jpg",           
  githubUsername: "oanaNetoiu",          
  githubRepo: "portofolio",            
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Precision Parking Simulator",     
    shortDescription: "Simulator simplu de parcare cu precizie care detecteaza miscarea si ofera feedback vizual si auditiv.", 
    longDescription: "Partea de hardware consta intr-un senzor de miscare, 3 LED-uri RGB, un servomotor care controleaza bariera unei parcari imaginare, un cititor de fisiere MP3 pentru feedback-ul auditiv impreuna cu un difuzor, un ecran OLED pentru feedback-ul vizual si un buton pentru input. Partea de software este scrisa integral in Rust, folosind librarii precum embassy-stm32, embassy-executor si embassy-time. Scopul proiectului este de a simula o parcare perfecta in timp record. Logica din spate este ca la apasarea butonului un numar aleatoriu intre 0 si 30 (cm) apare pe ecranul OLED, alaturi de distanta reala a masinii (de jucarie) de senzor. Jucarorul are 15 secunde sa aduca masina la distanta exacta generata. In cazul in care reuseste, un sunet de victorie va fi difuzat si LED-urile vor lumina verde urmat de ridicarea barierei, in caz contrar se va auzi un sunet de esec si LED-urile vor lumina rosu fara a se ridica bariera.", 
    imageUrl: "/images/project1.jpg",                           
    projectUrl: "#",    
  },
  {
    id: 2,
    title: "To-Do Planner",
    shortDescription: "Pagina web de tip To-Do List cu memorie locala",
    longDescription: "Planner ce utilizeaza LocalStorage pentru a usura planificarea. Proiectul utilizeaza HTML, CSS si JS. Desi a fost creat in scopul unei teme, planner-ul m-a ajutat considerabil cu organizarea in timpul sesiunii, memoria locala jucand un rol important.",
    imageUrl: "/images/project2.jpg",
    projectUrl: "#",
  },
  {
    id: 3,
    title: "Prezentare de CV-uri tip carousel",
    shortDescription: "Site web menit sa usureze sarcina unui recrutor.",
    longDescription: "Pagina contine un carusel cu potentialii angajati, posturile pentru care candideaza si optiunea de a le vizualiza CV-ul intr-o alta pagina. Exista un buton de adaugare/stergere din lista de favoriti si optiunea de a schimba culoarea de fundal. Proiect realizat utilizând React, TypeScript și Vite, gestionat cu npm și Node.js, cu stilizare în CSS.",
    imageUrl: "/images/project3.jpg",
    projectUrl: "#",
  },
];


export const carouselItems: CarouselItem[] = [
  {
    id: 1,
    title: "Diploma Voluntariat ASAFF",           
    date: "2024-prezent",                              
    imageUrl: "/images/diploma1.jpg",          
    description: "Voluntar in cadrul asociatiei de studenti ASAFF (recent transformata in LSFILS) pe postul de coordonator al departamentului de PR.",
  },
  {
    id: 2,
    title: "Certificat de absolvire a cursului Web101 Hackademy",
    date: "2025",
    imageUrl: "/images/diploma2.jpg",
    description: "Atesta cunostinetele de baza in web development.",
  },
  {
    id: 3,
    title: "Certificat de absolvire a cursului Data Management Stategies din programul ATHENS la CTU Prague",
    date: "2023",
    imageUrl: "/images/diploma3.jpg",
    description: "Atesta cunostintele de baza despre functionalitatile inteligentei artificiale si implementarea diversor modele la locul de munca.",
  },
  {
    id: 4,
    title: "Certificat Advanced English Cambridge",
    date: "2023",
    imageUrl: "/images/diploma4.jpg",
    description: "Atesta nivel de engleza C2.",
  },
  {
    id: 5,
    title: "Certificat ECDL",
    date: "2023",
    imageUrl: "/images/diploma5.jpg",
    description: "Atesta nivel de engleza C2.",
  },
  
];