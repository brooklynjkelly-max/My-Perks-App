import { type Offer, type InsertOffer, type Category, type InsertCategory, type UserRole, type InsertUserRole, type UserProfile, type InsertUserProfile } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Offers
  getOffers(): Promise<Offer[]>;
  getOffersByCategory(category: string): Promise<Offer[]>;
  getOffersByRole(role: string): Promise<Offer[]>;
  getOffersBySearch(query: string): Promise<Offer[]>;
  getOffersByFilters(filters: {
    category?: string;
    role?: string;
    offerType?: string;
    search?: string;
    school?: string;
  }): Promise<Offer[]>;
  getOfferById(id: string): Promise<Offer | undefined>;
  createOffer(offer: InsertOffer): Promise<Offer>;
  
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // User Roles
  getUserRoles(): Promise<UserRole[]>;
  getUserRoleById(id: string): Promise<UserRole | undefined>;
  createUserRole(role: InsertUserRole): Promise<UserRole>;
  
  // Stats
  getStats(role?: string): Promise<{
    totalOffers: number;
    freeOffers: number;
    newOffers: number;
    expiringSoon: number;
  }>;
}

export class MemStorage implements IStorage {
  private offers: Map<string, Offer>;
  private categories: Map<string, Category>;
  private userRoles: Map<string, UserRole>;

  constructor() {
    this.offers = new Map();
    this.categories = new Map();
    this.userRoles = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize user roles
    const roles: InsertUserRole[] = [
      {
        name: "Student",
        description: "High school, college, or university student",
        icon: "academic-cap",
        colorClass: "blue"
      },
      {
        name: "Teacher/Educator", 
        description: "K-12 teacher, professor, or educational staff",
        icon: "light-bulb",
        colorClass: "green"
      },
      {
        name: "Healthcare Worker",
        description: "Doctor, nurse, or medical professional", 
        icon: "heart",
        colorClass: "red"
      },
      {
        name: "Fitness Instructor",
        description: "Personal trainer, yoga instructor, or fitness professional",
        icon: "bolt",
        colorClass: "orange"
      }
    ];

    roles.forEach(role => {
      this.createUserRole(role);
    });

    // Initialize categories
    const categories = [
      {
        id: "software",
        name: "Software",
        description: "Development tools and software applications",
        imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 42
      },
      {
        id: "education", 
        name: "Education",
        description: "Learning platforms and educational resources",
        imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 28
      },
      {
        id: "entertainment",
        name: "Entertainment", 
        description: "Streaming services and entertainment platforms",
        imageUrl: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 19
      },
      {
        id: "fitness",
        name: "Fitness",
        description: "Health and fitness applications", 
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 15
      },
      {
        id: "retail",
        name: "Retail",
        description: "Shopping and retail discounts",
        imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120", 
        offerCount: 23
      },
      {
        id: "food",
        name: "Food",
        description: "Food delivery and dining offers",
        imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 11
      }
    ];

    categories.forEach(category => {
      this.categories.set(category.id, category as Category);
    });

    // Initialize offers
    const offers: InsertOffer[] = [
      {
        name: "Canva Pro",
        company: "Canva",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Get free access to Canva Pro with premium templates, brand kit, and advanced design tools for students.",
        fullDescription: "Access all premium features of Canva Pro including unlimited premium templates, brand kit, team collaboration features, Magic Resize, Background Remover, and 100GB cloud storage.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email address (.edu domain preferred)",
          "Currently enrolled in an accredited institution", 
          "May require periodic re-verification"
        ],
        redemptionSteps: [
          "Visit Canva's education page and click 'Verify Student Status'",
          "Enter your school email address or upload student verification",
          "Complete verification process (usually instant)",
          "Enjoy free Canva Pro access until graduation!"
        ],
        benefits: [
          "Premium templates and elements",
          "Brand Kit and team collaboration",
          "Magic Resize and Background Remover", 
          "100GB cloud storage"
        ],
        expirationDate: "Valid until graduation",
        redemptionUrl: "https://www.canva.com/education/",
        verificationRequired: true
      },
      {
        name: "Spotify Premium",
        company: "Spotify", 
        category: "entertainment",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "Get Spotify Premium for just $4.99/month with student discount. Ad-free music, offline downloads, and more.",
        fullDescription: "Enjoy ad-free music streaming, offline downloads, unlimited skips, and high-quality audio. Includes access to Hulu with ads at no additional cost.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student status verification",
          "Currently enrolled in Title IV accredited institution",
          "Annual verification required"
        ],
        redemptionSteps: [
          "Visit Spotify Student page",
          "Verify your student status through SheerID", 
          "Complete payment setup with student pricing",
          "Start enjoying Premium features immediately"
        ],
        benefits: [
          "Ad-free music streaming",
          "Offline downloads",
          "Unlimited skips",
          "Includes Hulu access"
        ],
        expirationDate: "Annual verification required",
        redemptionUrl: "https://www.spotify.com/us/student/",
        verificationRequired: true
      },
      {
        name: "Adobe Creative Suite",
        company: "Adobe",
        category: "software", 
        offerType: "discount",
        discountAmount: "60% OFF",
        description: "Access all Adobe apps including Photoshop, Illustrator, Premiere Pro, and more with student pricing.",
        fullDescription: "Complete access to over 20 creative applications including Photoshop, Illustrator, InDesign, Premiere Pro, After Effects, and more. Includes 100GB cloud storage and access to Adobe Fonts.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid student or educator verification",
          "Must be 13 years or older",
          "Proof of eligibility required"
        ],
        redemptionSteps: [
          "Visit Adobe Education Store",
          "Select Creative Cloud plan",
          "Verify eligibility through Adobe or SheerID",
          "Complete purchase and download apps"
        ],
        benefits: [
          "20+ creative apps included",
          "100GB cloud storage",
          "Adobe Fonts access",
          "Regular updates and new features"
        ],
        expirationDate: "While enrolled/employed",
        redemptionUrl: "https://www.adobe.com/creativecloud/buy/students.html",
        verificationRequired: true
      },
      {
        name: "GitHub Pro",
        company: "GitHub",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free GitHub Pro account with unlimited private repositories, advanced collaboration features, and more.",
        fullDescription: "Includes unlimited private repositories, GitHub Actions minutes, GitHub Packages storage, advanced tools and insights, and access to the GitHub Student Developer Pack with free access to developer tools.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email or student ID",
          "Currently enrolled in a degree or certificate program",
          "Must be 13 years or older"
        ],
        redemptionSteps: [
          "Apply for GitHub Student Developer Pack",
          "Provide proof of academic status",
          "Wait for approval (usually within 7 days)",
          "Access all included benefits and tools"
        ],
        benefits: [
          "GitHub Pro features for free", 
          "Student Developer Pack included",
          "Unlimited private repositories",
          "Advanced collaboration tools"
        ],
        expirationDate: "Valid during studies",
        redemptionUrl: "https://education.github.com/pack",
        verificationRequired: true
      },
      {
        name: "Microsoft 365",
        company: "Microsoft",
        category: "software",
        offerType: "free", 
        discountAmount: "FREE",
        description: "Free access to Word, Excel, PowerPoint, and 1TB OneDrive storage for students and educators.",
        fullDescription: "Full access to Microsoft 365 apps including Word, Excel, PowerPoint, OneNote, Microsoft Teams, and 1TB of OneDrive cloud storage. Available for both web and desktop applications.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid school email address",
          "Institution must be eligible for Education licensing",
          "Must be currently enrolled/employed"
        ],
        redemptionSteps: [
          "Visit Microsoft Education page",
          "Enter your school email address",
          "Verify your institution's eligibility", 
          "Download and install Office apps"
        ],
        benefits: [
          "Full Microsoft 365 suite",
          "1TB cloud storage included",
          "Web and desktop apps",
          "Collaboration tools included"
        ],
        expirationDate: "While enrolled/employed",
        redemptionUrl: "https://www.microsoft.com/en-us/education/products/office",
        verificationRequired: true
      },
      {
        name: "Notion Pro",
        company: "Notion",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free Notion Pro with unlimited file uploads, version history, and advanced collaboration features for students.",
        fullDescription: "Upgrade to Notion Pro at no cost with unlimited file uploads, version history, advanced permissions, and priority support. Perfect for note-taking, project management, and collaboration.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email address (.edu domain)",
          "Must be enrolled in an accredited institution",
          "One account per student"
        ],
        redemptionSteps: [
          "Sign up for Notion with student email",
          "Request education discount",
          "Verify student status if prompted",
          "Enjoy Pro features for free"
        ],
        benefits: [
          "Unlimited file uploads",
          "Version history",
          "Advanced permissions",
          "Priority support"
        ],
        expirationDate: "Valid with .edu email",
        redemptionUrl: "https://www.notion.so/education",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // TCU-specific offers
      {
        name: "TCU Campus Recreation Membership",
        company: "Texas Christian University",
        category: "fitness",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free access to TCU's state-of-the-art Campus Recreation Center with fitness equipment, pool, and group classes.",
        fullDescription: "All TCU students get complimentary access to the Campus Recreation Center featuring cardio and weight equipment, swimming pool, basketball courts, group fitness classes, and personal training consultations.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid TCU student ID required",
          "Current enrollment verification",
          "Completed recreation center orientation"
        ],
        redemptionSteps: [
          "Visit the Campus Recreation Center with your TCU ID",
          "Complete the brief orientation and waiver",
          "Get your access activated at the front desk",
          "Start enjoying all facilities and classes!"
        ],
        benefits: [
          "24/7 access to fitness equipment",
          "Free group fitness classes",
          "Swimming pool and basketball courts",
          "Personal training consultations"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://campusrec.tcu.edu/",
        verificationRequired: true,
        isSchoolSpecific: true,
        eligibleSchools: ["Texas Christian University", "TCU"]
      },
      {
        name: "TCU Library 24/7 Study Spaces",
        company: "Texas Christian University",
        category: "education",
        offerType: "free",
        discountAmount: "FREE",
        description: "Access to quiet study spaces, group study rooms, and research resources available 24/7 during finals.",
        fullDescription: "TCU Library provides round-the-clock access to study spaces during exam periods, including private study rooms, collaborative spaces, research databases, and printing services.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid TCU student ID",
          "Current enrollment status",
          "Library orientation completed"
        ],
        redemptionSteps: [
          "Tap your TCU ID at any library entrance",
          "Reserve study rooms through the library website",
          "Access research databases with your TCU login",
          "Use printing stations with your ID card balance"
        ],
        benefits: [
          "24/7 access during finals week",
          "Private and group study rooms",
          "Access to research databases",
          "Free printing allowance"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://library.tcu.edu/",
        verificationRequired: true,
        isSchoolSpecific: true,
        eligibleSchools: ["Texas Christian University", "TCU"]
      },
      {
        name: "TCU Student Dining Plan Discounts",
        company: "Texas Christian University",
        category: "food",
        offerType: "discount",
        discountAmount: "Up to 15% OFF",
        description: "Special discounts at campus dining locations and local Fort Worth restaurants partnered with TCU.",
        fullDescription: "TCU students get exclusive discounts at all campus dining locations plus special deals at local restaurants that partner with the university. Show your Horned Frog pride and save money!",
        eligibleRoles: ["student"],
        requirements: [
          "Valid TCU student ID",
          "Current enrollment verification",
          "Some locations require meal plan"
        ],
        redemptionSteps: [
          "Show your TCU student ID at participating locations",
          "Ask about student discounts when ordering",
          "Use the TCU Dining app for mobile ordering discounts",
          "Check weekly specials on the dining website"
        ],
        benefits: [
          "10-15% off at campus dining",
          "Special deals at local restaurants",
          "Exclusive student meal combos",
          "Free drink upgrades at select locations"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://dining.tcu.edu/",
        verificationRequired: true,
        isSchoolSpecific: true,
        eligibleSchools: ["Texas Christian University", "TCU"]
      },
      {
        name: "TCU Software Bundle",
        company: "Texas Christian University",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free access to Microsoft Office 365, Adobe Creative Suite, and other essential software for TCU students.",
        fullDescription: "TCU provides all enrolled students with free access to industry-standard software including the full Microsoft Office suite, Adobe Creative Cloud, statistical software, and specialized programs for your major.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid TCU email address",
          "Current enrollment status",
          "Agreement to software usage terms"
        ],
        redemptionSteps: [
          "Log in to the TCU Software Center with your credentials",
          "Browse available software for your major",
          "Download and install approved applications",
          "Use your TCU email for activation"
        ],
        benefits: [
          "Microsoft Office 365 full suite",
          "Adobe Creative Cloud access",
          "Statistical analysis software",
          "Major-specific applications"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://software.tcu.edu/",
        verificationRequired: true,
        isSchoolSpecific: true,
        eligibleSchools: ["Texas Christian University", "TCU"]
      },
      // Healthcare-specific offers
      {
        name: "Medscape Premium Subscription",
        company: "Medscape",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free premium access to medical references, drug information, and continuing education for healthcare professionals.",
        fullDescription: "Get complimentary access to Medscape's premium features including advanced drug interaction checker, medical calculators, clinical decision support tools, and CME courses.",
        eligibleRoles: ["healthcare worker"],
        requirements: [
          "Valid medical license or healthcare certification",
          "Professional healthcare email address",
          "Verification of credentials"
        ],
        redemptionSteps: [
          "Visit Medscape and click 'Sign Up for Professionals'",
          "Enter your professional credentials and license information",
          "Verify your professional status",
          "Access premium features immediately"
        ],
        benefits: [
          "Advanced drug interaction checker",
          "Medical calculators and tools",
          "Free CME courses",
          "Clinical decision support"
        ],
        expirationDate: "Valid with active license",
        redemptionUrl: "https://www.medscape.com/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Scrubs & Beyond Healthcare Discount",
        company: "Scrubs & Beyond",
        category: "retail",
        offerType: "discount",
        discountAmount: "20% OFF",
        description: "Exclusive discount on medical scrubs, shoes, and healthcare accessories for verified healthcare workers.",
        fullDescription: "Save 20% on all scrubs, medical footwear, stethoscopes, and other essential healthcare gear. Free shipping on orders over $75.",
        eligibleRoles: ["healthcare worker"],
        requirements: [
          "Valid healthcare worker ID or badge",
          "Professional email verification",
          "Current employment in healthcare"
        ],
        redemptionSteps: [
          "Visit Scrubs & Beyond website",
          "Create account with healthcare verification",
          "Upload proof of healthcare employment",
          "Apply discount code at checkout"
        ],
        benefits: [
          "20% off all medical apparel",
          "Free shipping over $75",
          "Exclusive healthcare collections",
          "Priority customer support"
        ],
        expirationDate: "Valid with current employment",
        redemptionUrl: "https://www.scrubsandbeyond.com/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "MyFitnessPal Premium for Trainers",
        company: "MyFitnessPal",
        category: "fitness",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "Special pricing on MyFitnessPal Premium for certified personal trainers and fitness instructors.",
        fullDescription: "Access advanced nutrition tracking, custom meal plans, and client management tools at a discounted rate for fitness professionals.",
        eligibleRoles: ["fitness instructor"],
        requirements: [
          "Valid personal training certification",
          "Current fitness professional status",
          "Professional fitness industry email"
        ],
        redemptionSteps: [
          "Visit MyFitnessPal Professional page",
          "Upload your certification documents",
          "Verify your professional status",
          "Apply discount to Premium subscription"
        ],
        benefits: [
          "Advanced nutrition analysis",
          "Custom meal planning tools",
          "Client progress tracking",
          "Professional reporting features"
        ],
        expirationDate: "Valid with current certification",
        redemptionUrl: "https://www.myfitnesspal.com/professional",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Lululemon Sweat Collective",
        company: "Lululemon",
        category: "retail",
        offerType: "discount",
        discountAmount: "25% OFF",
        description: "Exclusive discount program for yoga instructors, personal trainers, and fitness professionals.",
        fullDescription: "Join the Sweat Collective for 25% off Lululemon gear, early access to new products, and exclusive fitness professional events.",
        eligibleRoles: ["fitness instructor"],
        requirements: [
          "Valid fitness instructor certification",
          "Minimum 10 classes taught per month",
          "Professional fitness facility affiliation"
        ],
        redemptionSteps: [
          "Apply for Sweat Collective membership online",
          "Upload proof of fitness instructor certification",
          "Provide class schedule or facility verification",
          "Receive approval and start shopping with discount"
        ],
        benefits: [
          "25% off all Lululemon products",
          "Early access to new releases",
          "Exclusive fitness professional events",
          "Free hemming services"
        ],
        expirationDate: "Valid with active instructor status",
        redemptionUrl: "https://info.lululemon.com/sweat-collective",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "CEU.com Continuing Education",
        company: "CEU.com",
        category: "education",
        offerType: "discount",
        discountAmount: "30% OFF",
        description: "Discounted continuing education courses for nurses, therapists, and other healthcare professionals.",
        fullDescription: "Access hundreds of accredited continuing education courses at a reduced rate. Courses are available 24/7 and accepted nationwide.",
        eligibleRoles: ["healthcare worker"],
        requirements: [
          "Valid healthcare license",
          "Professional email address",
          "Continuing education requirements"
        ],
        redemptionSteps: [
          "Create account on CEU.com with professional credentials",
          "Browse available courses for your profession",
          "Apply healthcare professional discount at checkout",
          "Complete courses and receive certificates"
        ],
        benefits: [
          "30% off all continuing education courses",
          "24/7 course access",
          "Instant certificate printing",
          "Nationwide accreditation"
        ],
        expirationDate: "Valid with active license",
        redemptionUrl: "https://www.ceu.com/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "NASM Fitness Professional Resources",
        company: "NASM",
        category: "education",
        offerType: "discount",
        discountAmount: "15% OFF",
        description: "Continuing education and specialty certification discounts for certified fitness professionals.",
        fullDescription: "Access discounted rates on specialty certifications, continuing education courses, and professional development resources from NASM.",
        eligibleRoles: ["fitness instructor"],
        requirements: [
          "Current NASM certification or other recognized fitness certification",
          "Professional fitness industry email",
          "Active certification status"
        ],
        redemptionSteps: [
          "Log into NASM website with your certification credentials",
          "Browse specialty certifications and courses",
          "Apply professional discount during checkout",
          "Access materials immediately after purchase"
        ],
        benefits: [
          "15% off specialty certifications",
          "Discounted continuing education",
          "Professional development resources",
          "Career advancement tools"
        ],
        expirationDate: "Valid with active certification",
        redemptionUrl: "https://www.nasm.org/",
        verificationRequired: true,
        isSchoolSpecific: false
      }
    ];

    offers.forEach(offer => {
      this.createOffer(offer);
    });
  }

  async getOffers(): Promise<Offer[]> {
    return Array.from(this.offers.values()).filter(offer => offer.isActive);
  }

  async getOffersByCategory(category: string): Promise<Offer[]> {
    return Array.from(this.offers.values()).filter(
      offer => offer.isActive && offer.category === category
    );
  }

  async getOffersByRole(role: string): Promise<Offer[]> {
    return Array.from(this.offers.values()).filter(
      offer => offer.isActive && offer.eligibleRoles.includes(role.toLowerCase())
    );
  }

  async getOffersBySearch(query: string): Promise<Offer[]> {
    const searchLower = query.toLowerCase();
    return Array.from(this.offers.values()).filter(offer => 
      offer.isActive && (
        offer.name.toLowerCase().includes(searchLower) ||
        offer.company.toLowerCase().includes(searchLower) ||
        offer.description.toLowerCase().includes(searchLower)
      )
    );
  }

  async getOffersByFilters(filters: {
    category?: string;
    role?: string; 
    offerType?: string;
    search?: string;
    school?: string;
  }): Promise<Offer[]> {
    let offers = Array.from(this.offers.values()).filter(offer => offer.isActive);

    if (filters.category) {
      offers = offers.filter(offer => offer.category === filters.category);
    }

    if (filters.role) {
      offers = offers.filter(offer => 
        offer.eligibleRoles.includes(filters.role!.toLowerCase())
      );
    }

    if (filters.offerType) {
      offers = offers.filter(offer => offer.offerType === filters.offerType);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      offers = offers.filter(offer => 
        offer.name.toLowerCase().includes(searchLower) ||
        offer.company.toLowerCase().includes(searchLower) ||
        offer.description.toLowerCase().includes(searchLower)
      );
    }

    // Filter by school - include general offers and school-specific offers
    if (filters.school) {
      offers = offers.filter(offer => 
        !offer.isSchoolSpecific || 
        (offer.eligibleSchools && offer.eligibleSchools.some(school => 
          school.toLowerCase().includes(filters.school!.toLowerCase()) ||
          filters.school!.toLowerCase().includes(school.toLowerCase())
        ))
      );
    } else {
      // If no school specified, only show general offers (not school-specific)
      offers = offers.filter(offer => !offer.isSchoolSpecific);
    }

    return offers;
  }

  async getOfferById(id: string): Promise<Offer | undefined> {
    return this.offers.get(id);
  }

  async createOffer(insertOffer: InsertOffer): Promise<Offer> {
    const id = randomUUID();
    const offer: Offer = {
      ...insertOffer,
      id,
      createdAt: new Date(),
      isActive: insertOffer.isActive ?? true,
      discountAmount: insertOffer.discountAmount ?? null,
      fullDescription: insertOffer.fullDescription ?? null,
      isSchoolSpecific: insertOffer.isSchoolSpecific ?? false,
      eligibleSchools: insertOffer.eligibleSchools ?? null
    };
    this.offers.set(id, offer);
    return offer;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(categoryData: Category): Promise<Category> {
    this.categories.set(categoryData.id, categoryData);
    return categoryData;
  }

  async getUserRoles(): Promise<UserRole[]> {
    return Array.from(this.userRoles.values());
  }

  async getUserRoleById(id: string): Promise<UserRole | undefined> {
    return this.userRoles.get(id);
  }

  async createUserRole(insertRole: InsertUserRole): Promise<UserRole> {
    const id = insertRole.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const role: UserRole = {
      ...insertRole,
      id,
      icon: insertRole.icon ?? null,
      colorClass: insertRole.colorClass ?? null
    };
    this.userRoles.set(id, role);
    return role;
  }

  async getStats(role?: string): Promise<{
    totalOffers: number;
    freeOffers: number;
    newOffers: number; 
    expiringSoon: number;
  }> {
    let offers = Array.from(this.offers.values()).filter(offer => offer.isActive);
    
    if (role) {
      offers = offers.filter(offer => 
        offer.eligibleRoles.includes(role.toLowerCase())
      );
    }

    const totalOffers = offers.length;
    const freeOffers = offers.filter(offer => offer.offerType === 'free').length;
    
    // New offers (created in last 7 days)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const newOffers = offers.filter(offer => 
      offer.createdAt && offer.createdAt > weekAgo
    ).length;

    // Simulate expiring soon offers
    const expiringSoon = Math.floor(totalOffers * 0.1); // ~10% expiring soon

    return {
      totalOffers,
      freeOffers,
      newOffers,
      expiringSoon
    };
  }
}

export const storage = new MemStorage();
