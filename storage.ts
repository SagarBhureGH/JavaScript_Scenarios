import { type User, type InsertUser, type CarouselSlide, type Service, type Benefit, type ContactInfo, type SiteContent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getSiteContent(): Promise<SiteContent>;
  getSlides(): Promise<CarouselSlide[]>;
  getServices(): Promise<Service[]>;
  getBenefits(): Promise<Benefit[]>;
  getContactInfo(): Promise<ContactInfo>;
  getAboutText(): Promise<string>;
}

const defaultSlides: CarouselSlide[] = [
  {
    id: 1,
    title: "Raise Your Child's Future",
    subtitle: "with RAISE ABACUS",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&q=80",
    ctaText: "Get Started",
    ctaLink: "#services",
  },
  {
    id: 2,
    title: "Master Mental Mathematics",
    subtitle: "Build Lifelong Skills",
    image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=1920&q=80",
    ctaText: "Learn More",
    ctaLink: "#about",
  },
  {
    id: 3,
    title: "Raise Your Career",
    subtitle: "with RAISE ABACUS",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80",
    ctaText: "Join Us",
    ctaLink: "#services",
  },
];

const defaultServices: Service[] = [
  {
    id: 1,
    title: "Abacus Teacher Training & Franchise",
    subtitle: "Owning The Entire Solution",
    description: "We provide systematic training & business guidance. Raise Abacus guides you with less investment & more profit-oriented business concept.",
    icon: "bi-mortarboard",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
  },
  {
    id: 2,
    title: "Student Abacus Learning",
    subtitle: "Build, Operate, and Transfer Knowledge",
    description: "According to researchers, Abacus training has a positive effect on children especially when practised regularly. Students who received abacus training were recognised to have high levels of concentration and memory.",
    icon: "bi-calculator",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
  },
];

const defaultBenefits: Benefit[] = [
  {
    id: 1,
    title: "Improves Confidence",
    icon: "bi-lightbulb",
    description: "Build self-assurance through mathematical mastery",
  },
  {
    id: 2,
    title: "Enhances Visualization",
    icon: "bi-eye",
    description: "Develop strong visualization and imagination skills",
  },
  {
    id: 3,
    title: "Gym For Brain",
    icon: "bi-activity",
    description: "Exercise your brain with mental calculations",
  },
  {
    id: 4,
    title: "Improves Concentration",
    icon: "bi-bullseye",
    description: "Sharpen focus and attention to detail",
  },
  {
    id: 5,
    title: "Super Memory Charger",
    icon: "bi-lightning-charge",
    description: "Enhance memory retention and recall",
  },
  {
    id: 6,
    title: "Boosts Creativity",
    icon: "bi-palette",
    description: "Unlock creative thinking abilities",
  },
];

const defaultContactInfo: ContactInfo = {
  address: "Flat No - 402, Ekdant Apt. Amba Colony, Near Adivasi Hostel, Amravati, Maharashtra 444601",
  phone: ["+91 77450 29284", "+91 7219585305"],
  email: "raiseabacus2020@gmail.com",
};

const defaultAboutText = "We are Raise Abacus Academy working in ABACUS field in last 15 years. Due to our quality education service and Research in abacus, we are present in all over India. We developed 560+ trainers in Abacus and gives benefit of 90000+ students.";

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private slides: CarouselSlide[];
  private services: Service[];
  private benefits: Benefit[];
  private contactInfo: ContactInfo;
  private aboutText: string;

  constructor() {
    this.users = new Map();
    this.slides = defaultSlides;
    this.services = defaultServices;
    this.benefits = defaultBenefits;
    this.contactInfo = defaultContactInfo;
    this.aboutText = defaultAboutText;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSiteContent(): Promise<SiteContent> {
    return {
      slides: this.slides,
      services: this.services,
      benefits: this.benefits,
      aboutText: this.aboutText,
      contactInfo: this.contactInfo,
    };
  }

  async getSlides(): Promise<CarouselSlide[]> {
    return this.slides;
  }

  async getServices(): Promise<Service[]> {
    return this.services;
  }

  async getBenefits(): Promise<Benefit[]> {
    return this.benefits;
  }

  async getContactInfo(): Promise<ContactInfo> {
    return this.contactInfo;
  }

  async getAboutText(): Promise<string> {
    return this.aboutText;
  }
}

export const storage = new MemStorage();
