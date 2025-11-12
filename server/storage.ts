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
    roles?: string[];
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
  getStats(roles?: string[]): Promise<{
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
      },
      {
        name: "Military/Veteran",
        description: "Active duty military, veteran, or military family member",
        icon: "shield",
        colorClass: "indigo"
      },
      {
        name: "Senior Citizen",
        description: "Adults 55+ or 60+ years of age",
        icon: "user-group",
        colorClass: "purple"
      },
      {
        name: "Disabled/Accessibility",
        description: "Individuals with disabilities or special accessibility needs",
        icon: "accessibility",
        colorClass: "teal"
      },
      {
        name: "Athlete",
        description: "Professional or amateur athlete",
        icon: "trophy",
        colorClass: "yellow"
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
        offerCount: 11
      },
      {
        id: "education", 
        name: "Education",
        description: "Learning platforms and educational resources",
        imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 5
      },
      {
        id: "entertainment",
        name: "Entertainment", 
        description: "Streaming services and entertainment platforms",
        imageUrl: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 5
      },
      {
        id: "fitness",
        name: "Fitness",
        description: "Health and fitness applications", 
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 5
      },
      {
        id: "retail",
        name: "Retail",
        description: "Shopping and retail discounts",
        imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120", 
        offerCount: 6
      },
      {
        id: "food",
        name: "Food",
        description: "Food delivery and dining offers",
        imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
        offerCount: 4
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
      // Software category real offers
      {
        name: "JetBrains IDEs",
        company: "JetBrains",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free access to all JetBrains IDEs including IntelliJ IDEA, PyCharm, WebStorm, and more for students.",
        fullDescription: "Complete access to the entire JetBrains suite including IntelliJ IDEA Ultimate, PyCharm Professional, WebStorm, PhpStorm, RubyMine, CLion, DataGrip, and more.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid student or faculty email address",
          "Currently enrolled in or employed by an educational institution",
          "Annual renewal required"
        ],
        redemptionSteps: [
          "Visit JetBrains Education page",
          "Apply with your academic email address",
          "Upload documents if verification is needed",
          "Download and activate your free license"
        ],
        benefits: [
          "All JetBrains IDEs included",
          "Regular updates and new features",
          "Premium debugging and profiling tools",
          "Advanced code analysis"
        ],
        expirationDate: "Valid during studies/employment",
        redemptionUrl: "https://www.jetbrains.com/student/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Figma Education",
        company: "Figma",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free Figma Professional plan for students and educators with unlimited projects and version history.",
        fullDescription: "Access to Figma Professional features including unlimited projects, unlimited version history, team libraries, advanced prototyping, and collaboration tools.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid educational email address",
          "Currently enrolled or employed at educational institution",
          "Verification through academic email required"
        ],
        redemptionSteps: [
          "Sign up for Figma with your academic email",
          "Request education verification",
          "Provide additional documentation if needed",
          "Upgrade to Professional plan for free"
        ],
        benefits: [
          "Unlimited projects and files",
          "Unlimited version history",
          "Team libraries and components",
          "Advanced prototyping features"
        ],
        expirationDate: "Valid during academic status",
        redemptionUrl: "https://www.figma.com/education/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Notion Pro",
        company: "Notion",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free Notion Pro plan for students and educators with unlimited blocks and file uploads.",
        fullDescription: "Access to Notion Pro features including unlimited blocks, unlimited file uploads, version history, and advanced permissions for team collaboration.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid student or educator email",
          "Currently enrolled or employed at educational institution",
          "Email verification required"
        ],
        redemptionSteps: [
          "Sign up for Notion with academic email",
          "Apply for education discount",
          "Verify your academic status",
          "Enjoy unlimited Pro features"
        ],
        benefits: [
          "Unlimited blocks and pages",
          "Unlimited file uploads",
          "Version history",
          "Guest permissions"
        ],
        expirationDate: "Valid during studies",
        redemptionUrl: "https://www.notion.so/students",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Education category real offers
      {
        name: "Coursera Plus",
        company: "Coursera",
        category: "education",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "50% off Coursera Plus subscription with access to 7,000+ courses from top universities.",
        fullDescription: "Access to over 7,000 courses, professional certificates, and specializations from universities like Stanford, Yale, and companies like Google, IBM, and Facebook.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student status verification",
          "Currently enrolled in degree program",
          "Student ID or transcript required"
        ],
        redemptionSteps: [
          "Visit Coursera for Students page",
          "Verify your student status",
          "Apply student discount at checkout",
          "Start learning immediately"
        ],
        benefits: [
          "7,000+ courses included",
          "University certificates",
          "Professional certificates",
          "Unlimited course access"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://www.coursera.org/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "MasterClass Student Discount",
        company: "MasterClass",
        category: "education",
        offerType: "discount",
        discountAmount: "40% OFF",
        description: "40% off MasterClass All-Access Pass for students. Learn from world-renowned experts.",
        fullDescription: "Access to 180+ classes taught by masters like Gordon Ramsay, Neil deGrasse Tyson, Serena Williams, and more. Includes workbooks and community access.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email verification",
          "Currently enrolled in educational institution",
          "Student ID may be required"
        ],
        redemptionSteps: [
          "Visit MasterClass student page",
          "Verify student status with SheerID",
          "Apply discount to annual subscription",
          "Access all classes immediately"
        ],
        benefits: [
          "180+ expert-taught classes",
          "Downloadable workbooks",
          "Community access",
          "New classes added monthly"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.masterclass.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Entertainment category real offers
      {
        name: "Amazon Prime Student",
        company: "Amazon",
        category: "entertainment",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "Amazon Prime for students at half price with free shipping, Prime Video, and exclusive deals.",
        fullDescription: "All Amazon Prime benefits at student pricing including free two-day shipping, Prime Video, Prime Music, exclusive student deals, and more.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid .edu email address",
          "Currently enrolled in college or university",
          "Annual verification required"
        ],
        redemptionSteps: [
          "Visit Amazon Prime Student page",
          "Sign up with your .edu email",
          "Verify your student status",
          "Start your 6-month free trial"
        ],
        benefits: [
          "Free two-day shipping",
          "Prime Video streaming",
          "Prime Music access",
          "Exclusive student deals"
        ],
        expirationDate: "Up to 4 years or graduation",
        redemptionUrl: "https://www.amazon.com/prime/student",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "YouTube Premium Student",
        company: "YouTube",
        category: "entertainment",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "YouTube Premium for students with ad-free videos, background play, and YouTube Music included.",
        fullDescription: "Enjoy ad-free YouTube, background play, offline downloads, and full access to YouTube Music with student pricing.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student status verification",
          "Currently enrolled in eligible institution",
          "Annual verification through SheerID"
        ],
        redemptionSteps: [
          "Visit YouTube Premium Student page",
          "Verify student status with SheerID",
          "Complete subscription setup",
          "Enjoy ad-free YouTube experience"
        ],
        benefits: [
          "Ad-free YouTube videos",
          "Background play",
          "Offline downloads",
          "YouTube Music Premium included"
        ],
        expirationDate: "Annual verification required",
        redemptionUrl: "https://www.youtube.com/premium/student",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Hulu Student Plan",
        company: "Hulu",
        category: "entertainment",
        offerType: "discount",
        discountAmount: "75% OFF",
        description: "Hulu streaming for students at just $1.99/month. Watch thousands of shows and movies.",
        fullDescription: "Access to Hulu's streaming library with thousands of TV shows, movies, and Hulu Originals at a heavily discounted student rate.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email verification",
          "Currently enrolled in US college or university",
          "Annual verification required"
        ],
        redemptionSteps: [
          "Visit Hulu Student page",
          "Verify student status",
          "Set up payment method",
          "Start streaming immediately"
        ],
        benefits: [
          "Thousands of shows and movies",
          "Hulu Originals included",
          "Stream on multiple devices",
          "New content added regularly"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://www.hulu.com/student",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Fitness category real offers
      {
        name: "Planet Fitness Student Discount",
        company: "Planet Fitness",
        category: "fitness",
        offerType: "discount",
        discountAmount: "$1 DOWN",
        description: "$1 down payment for students on Planet Fitness Classic membership. Access to all basic amenities.",
        fullDescription: "Access to home club facilities, unlimited fitness training, free wifi, and a Judgement Free Zone environment for just $1 down.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student ID",
          "Currently enrolled in educational institution",
          "Must be 18+ or have parent permission"
        ],
        redemptionSteps: [
          "Visit participating Planet Fitness location",
          "Show valid student ID",
          "Sign up for Classic membership",
          "Pay $1 down payment and start working out"
        ],
        benefits: [
          "Access to home club",
          "Unlimited fitness training",
          "Free wifi",
          "Judgement Free Zone"
        ],
        expirationDate: "Valid with student ID",
        redemptionUrl: "https://www.planetfitness.com/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Nike Student Discount",
        company: "Nike",
        category: "fitness",
        offerType: "discount",
        discountAmount: "10% OFF",
        description: "10% student discount on Nike footwear, apparel, and accessories through UNiDAYS verification.",
        fullDescription: "Exclusive student discount on the latest Nike products including shoes, clothing, and athletic accessories with free shipping on orders over $50.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student status verification",
          "UNiDAYS account required",
          "Currently enrolled in educational institution"
        ],
        redemptionSteps: [
          "Sign up for UNiDAYS student account",
          "Verify your student status",
          "Browse Nike products online",
          "Apply student discount at checkout"
        ],
        benefits: [
          "10% off all Nike products",
          "Free shipping over $50",
          "Access to exclusive releases",
          "Early access to sales"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.nike.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Retail category real offers
      {
        name: "ASOS Student Discount",
        company: "ASOS",
        category: "retail",
        offerType: "discount",
        discountAmount: "10% OFF",
        description: "10% student discount on ASOS fashion and accessories with UNiDAYS verification.",
        fullDescription: "Get 10% off the latest fashion trends including clothing, shoes, accessories, and beauty products from ASOS and over 850 brands.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student verification through UNiDAYS",
          "Currently enrolled in educational institution",
          "Student status verification required"
        ],
        redemptionSteps: [
          "Register with UNiDAYS student platform",
          "Verify your student status",
          "Shop ASOS online",
          "Apply discount code at checkout"
        ],
        benefits: [
          "10% off entire order",
          "Access to over 850 brands",
          "Free shipping on orders over $35",
          "Exclusive student promotions"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.asos.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Apple Education Pricing",
        company: "Apple",
        category: "retail",
        offerType: "discount",
        discountAmount: "UP TO $200 OFF",
        description: "Special education pricing on Mac, iPad, and AppleCare for students, teachers, and staff.",
        fullDescription: "Save on Mac computers, iPad models, and AppleCare protection plans. Also includes discounts on accessories and software.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Currently enrolled student or employed educator",
          "Verification of academic status",
          "Valid photo ID may be required"
        ],
        redemptionSteps: [
          "Visit Apple Education Store",
          "Browse eligible products",
          "Verify your academic status during checkout",
          "Complete purchase with education pricing"
        ],
        benefits: [
          "Up to $200 off Mac computers",
          "Discounts on iPad models",
          "Reduced AppleCare pricing",
          "Exclusive education bundles"
        ],
        expirationDate: "Valid with academic status",
        redemptionUrl: "https://www.apple.com/us-hed/shop",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Adobe Student Discount",
        company: "Adobe",
        category: "retail",
        offerType: "discount",
        discountAmount: "60% OFF",
        description: "60% discount on Creative Cloud All Apps plan for students and teachers.",
        fullDescription: "Access to all Creative Cloud applications including Photoshop, Illustrator, Premiere Pro, After Effects, and more at student pricing.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid student or teacher verification",
          "Currently enrolled or employed at educational institution",
          "Must be 13 years or older"
        ],
        redemptionSteps: [
          "Visit Adobe Education Store",
          "Select Creative Cloud All Apps plan",
          "Verify your educational status",
          "Complete purchase and download apps"
        ],
        benefits: [
          "20+ creative applications",
          "100GB cloud storage",
          "Adobe Fonts access",
          "Premium support"
        ],
        expirationDate: "Valid during academic status",
        redemptionUrl: "https://www.adobe.com/creativecloud/buy/students.html",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Food category real offers
      {
        name: "DoorDash Student Discount",
        company: "DoorDash",
        category: "food",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "50% off DoorDash DashPass subscription for students with free delivery and exclusive offers.",
        fullDescription: "DashPass membership at half price including $0 delivery fees, reduced service fees, and exclusive offers from participating restaurants.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student verification through SheerID",
          "Currently enrolled in degree-granting institution",
          "Annual verification required"
        ],
        redemptionSteps: [
          "Download DoorDash app or visit website",
          "Sign up for DashPass student plan",
          "Verify student status through SheerID",
          "Start ordering with student benefits"
        ],
        benefits: [
          "$0 delivery fees",
          "Reduced service fees",
          "Exclusive member offers",
          "Priority customer support"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://www.doordash.com/student/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Uber Eats Student Discount",
        company: "Uber Eats",
        category: "food",
        offerType: "discount",
        discountAmount: "25% OFF",
        description: "25% off Uber Eats orders for students plus special promotions and deals.",
        fullDescription: "Student discount on food delivery orders from thousands of restaurants with additional promotional offers throughout the year.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student email verification",
          "Currently enrolled in college or university",
          "Student verification required"
        ],
        redemptionSteps: [
          "Download Uber Eats app",
          "Create account with student email",
          "Verify student status",
          "Apply discount to orders"
        ],
        benefits: [
          "25% off eligible orders",
          "Special student promotions",
          "Access to exclusive deals",
          "Free delivery promotions"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.ubereats.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Domino's Student Discount",
        company: "Domino's",
        category: "food",
        offerType: "discount",
        discountAmount: "20% OFF",
        description: "20% student discount on online orders at participating Domino's locations.",
        fullDescription: "Save 20% on pizza, sides, desserts, and drinks when ordering online with valid student verification at participating locations.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student ID or verification",
          "Currently enrolled in educational institution",
          "Online ordering required for discount"
        ],
        redemptionSteps: [
          "Visit Domino's website or app",
          "Create account and verify student status",
          "Browse menu and add items to cart",
          "Apply student discount code at checkout"
        ],
        benefits: [
          "20% off entire order",
          "Valid on all menu items",
          "Online ordering convenience",
          "Participating locations nationwide"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.dominos.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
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
      },
      // Additional software offers
      {
        name: "Autodesk Education",
        company: "Autodesk",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free 3-year access to Autodesk software including AutoCAD, Maya, 3ds Max, and Fusion 360.",
        fullDescription: "Complete access to professional Autodesk software suite for design, engineering, and entertainment including AutoCAD, Inventor, Maya, 3ds Max, Fusion 360, and more.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid educational email address",
          "Currently enrolled or employed at educational institution",
          "Account verification required"
        ],
        redemptionSteps: [
          "Create Autodesk Education account",
          "Verify your academic status",
          "Browse and download software",
          "Install with educational license"
        ],
        benefits: [
          "Full professional software suite",
          "3-year license included",
          "Cloud storage and collaboration",
          "Access to learning resources"
        ],
        expirationDate: "3-year educational license",
        redemptionUrl: "https://www.autodesk.com/education/edu-software",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Additional entertainment offers
      {
        name: "Disney Plus Student Bundle",
        company: "Disney",
        category: "entertainment",
        offerType: "discount",
        discountAmount: "25% OFF",
        description: "Student discount on Disney Plus, Hulu, and ESPN+ bundle with thousands of movies and shows.",
        fullDescription: "Access to Disney Plus, Hulu (with ads), and ESPN+ at a discounted rate for students with content from Disney, Marvel, Star Wars, National Geographic, and more.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student verification",
          "Currently enrolled in US college or university",
          "Annual verification required"
        ],
        redemptionSteps: [
          "Visit Disney Plus student page",
          "Verify student status",
          "Sign up for student bundle",
          "Start streaming on all platforms"
        ],
        benefits: [
          "Disney Plus full library",
          "Hulu streaming included",
          "ESPN+ sports content",
          "Stream on multiple devices"
        ],
        expirationDate: "Valid during enrollment",
        redemptionUrl: "https://disneyplus.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Additional fitness offers
      {
        name: "Adidas Student Discount",
        company: "Adidas",
        category: "fitness",
        offerType: "discount",
        discountAmount: "15% OFF",
        description: "15% student discount on Adidas footwear, apparel, and accessories with UNiDAYS verification.",
        fullDescription: "Exclusive student pricing on the latest Adidas products including shoes, athletic wear, and accessories with free shipping on qualifying orders.",
        eligibleRoles: ["student"],
        requirements: [
          "Valid student verification through UNiDAYS",
          "Currently enrolled in educational institution",
          "Student status verification required"
        ],
        redemptionSteps: [
          "Register with UNiDAYS",
          "Verify your student status",
          "Shop Adidas online",
          "Apply student discount at checkout"
        ],
        benefits: [
          "15% off all Adidas products",
          "Free shipping on orders over $49",
          "Access to exclusive releases",
          "Student-only promotions"
        ],
        expirationDate: "Valid with student status",
        redemptionUrl: "https://www.adidas.com/student-discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Additional retail offers
      {
        name: "Microsoft Surface Student Discount",
        company: "Microsoft",
        category: "retail",
        offerType: "discount",
        discountAmount: "UP TO $400 OFF",
        description: "Save up to $400 on Surface devices including Surface Pro, Surface Laptop, and accessories.",
        fullDescription: "Special education pricing on Microsoft Surface devices, Type Covers, Surface Pens, and other accessories for students and educators.",
        eligibleRoles: ["student", "teacher"],
        requirements: [
          "Valid student or educator verification",
          "Currently enrolled or employed at educational institution",
          "Academic status verification required"
        ],
        redemptionSteps: [
          "Visit Microsoft Education Store",
          "Browse Surface devices",
          "Verify your academic status",
          "Complete purchase with education pricing"
        ],
        benefits: [
          "Up to $400 off Surface devices",
          "Discounts on accessories",
          "Free shipping included",
          "Microsoft warranty coverage"
        ],
        expirationDate: "Valid with academic status",
        redemptionUrl: "https://www.microsoft.com/en-us/store/b/education",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Military/Veteran offers
      {
        name: "Home Depot Military Discount",
        company: "Home Depot",
        category: "retail",
        offerType: "discount",
        discountAmount: "10% OFF",
        description: "Everyday 10% military discount on purchases both in-store and online for active duty, veterans, retirees, and spouses.",
        fullDescription: "Save 10% on eligible purchases every day at The Home Depot. Available to all active-duty service members, retirees, veterans, and their immediate family members.",
        eligibleRoles: ["military/veteran"],
        requirements: [
          "Valid military ID or DD-214",
          "Active duty, veteran, or spouse status",
          "One-time online verification"
        ],
        redemptionSteps: [
          "Visit Home Depot website and create account",
          "Verify military status through ID.me",
          "Shop online or in-store",
          "Discount automatically applied"
        ],
        benefits: [
          "10% off eligible purchases",
          "Applies to both online and in-store",
          "Year-round savings",
          "Covers immediate family"
        ],
        expirationDate: "Valid with military status",
        redemptionUrl: "https://www.homedepot.com/c/Military_Discount",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "ID.me Military Verification Benefits",
        company: "ID.me",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free identity verification service unlocking exclusive military discounts from hundreds of brands and services.",
        fullDescription: "One-time verification gives access to exclusive discounts from over 1,000 brands including Nike, Samsung, Microsoft, and more.",
        eligibleRoles: ["military/veteran"],
        requirements: [
          "Valid military ID or DD-214",
          "Active duty, veteran, or dependent status",
          "Government-issued photo ID"
        ],
        redemptionSteps: [
          "Visit ID.me and create free account",
          "Upload military verification documents",
          "Get verified within minutes",
          "Access thousands of military discounts"
        ],
        benefits: [
          "Free lifetime verification",
          "Access to 1,000+ brand discounts",
          "Secure identity protection",
          "Works across multiple retailers"
        ],
        expirationDate: "Valid with military status",
        redemptionUrl: "https://www.id.me/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Senior Citizen offers
      {
        name: "AARP Membership Benefits",
        company: "AARP",
        category: "retail",
        offerType: "discount",
        discountAmount: "$16/YEAR",
        description: "AARP membership unlocks discounts on travel, dining, entertainment, insurance, and more for seniors 50+.",
        fullDescription: "Access exclusive discounts at restaurants, hotels, car rentals, insurance, and healthcare services. Plus magazine subscription and advocacy benefits.",
        eligibleRoles: ["senior citizen"],
        requirements: [
          "50 years of age or older",
          "Annual membership fee $16",
          "US resident"
        ],
        redemptionSteps: [
          "Visit AARP website",
          "Complete membership application",
          "Pay annual membership fee",
          "Receive membership card and access to discounts"
        ],
        benefits: [
          "Discounts on travel and dining",
          "Healthcare and insurance savings",
          "Free magazine subscription",
          "Financial and legal resources"
        ],
        expirationDate: "Annual renewal required",
        redemptionUrl: "https://www.aarp.org/membership/",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Senior Citizen Amazon Prime Discount",
        company: "Amazon",
        category: "entertainment",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "Eligible seniors can get Amazon Prime for just $6.99/month with qualifying government assistance programs.",
        fullDescription: "Access to free two-day shipping, Prime Video streaming, Prime Music, exclusive deals, and more at a discounted rate for qualifying seniors.",
        eligibleRoles: ["senior citizen"],
        requirements: [
          "Valid EBT card or Medicaid proof",
          "US resident",
          "Government assistance program participation"
        ],
        redemptionSteps: [
          "Visit Amazon Prime discount page",
          "Upload EBT or Medicaid documentation",
          "Complete verification process",
          "Start Prime membership at discounted rate"
        ],
        benefits: [
          "Free two-day shipping",
          "Prime Video streaming",
          "Prime Music access",
          "Exclusive senior deals"
        ],
        expirationDate: "Valid with assistance program",
        redemptionUrl: "https://www.amazon.com/prime",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Disabled/Accessibility offers
      {
        name: "Microsoft Disability Support",
        company: "Microsoft",
        category: "software",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free accessibility features and assistive technology support built into Windows and Microsoft products.",
        fullDescription: "Access to Narrator screen reader, Magnifier, Speech Recognition, Eye Control, and other accessibility tools at no additional cost.",
        eligibleRoles: ["disabled/accessibility"],
        requirements: [
          "Windows operating system",
          "Microsoft account",
          "No verification required"
        ],
        redemptionSteps: [
          "Open Windows Settings",
          "Navigate to Accessibility features",
          "Enable desired assistive technologies",
          "Customize settings for your needs"
        ],
        benefits: [
          "Screen reader and magnifier",
          "Speech recognition",
          "Eye control technology",
          "Closed captions and live transcription"
        ],
        expirationDate: "Available on all Windows devices",
        redemptionUrl: "https://www.microsoft.com/en-us/accessibility",
        verificationRequired: false,
        isSchoolSpecific: false
      },
      {
        name: "Access Pass - National Parks",
        company: "National Park Service",
        category: "entertainment",
        offerType: "free",
        discountAmount: "FREE",
        description: "Free lifetime pass to national parks and federal recreational lands for US citizens with permanent disabilities.",
        fullDescription: "Provides access to over 2,000 federal recreation sites including national parks, wildlife refuges, and forests. Includes discounts on amenity fees.",
        eligibleRoles: ["disabled/accessibility"],
        requirements: [
          "US citizen or permanent resident",
          "Permanent disability documentation",
          "Medical documentation or benefits statement"
        ],
        redemptionSteps: [
          "Visit any federal recreation site in person",
          "Present disability documentation",
          "Complete application form",
          "Receive lifetime Access Pass"
        ],
        benefits: [
          "Free entrance to 2,000+ sites",
          "Discounts on camping and amenities",
          "Lifetime validity",
          "Covers pass holder and guests"
        ],
        expirationDate: "Lifetime pass",
        redemptionUrl: "https://www.nps.gov/subjects/accessibility/access-pass.htm",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      // Athlete offers
      {
        name: "Oakley SI Program",
        company: "Oakley",
        category: "retail",
        offerType: "discount",
        discountAmount: "50% OFF",
        description: "Exclusive discounts on Oakley sunglasses, apparel, and gear for professional athletes and fitness professionals.",
        fullDescription: "Access to Oakley Standard Issue program with up to 50% off performance eyewear, apparel, and accessories designed for athletes.",
        eligibleRoles: ["athlete", "fitness instructor"],
        requirements: [
          "Professional athlete status",
          "Sponsored athlete agreement OR",
          "Certified fitness professional credentials"
        ],
        redemptionSteps: [
          "Apply for Oakley SI program",
          "Submit athlete credentials or certifications",
          "Await approval (1-2 weeks)",
          "Shop with exclusive pricing"
        ],
        benefits: [
          "Up to 50% off eyewear",
          "Performance apparel discounts",
          "Early access to new products",
          "Exclusive athlete-only collections"
        ],
        expirationDate: "Valid with active status",
        redemptionUrl: "https://www.oakley.com/en-us/category/standard-issue",
        verificationRequired: true,
        isSchoolSpecific: false
      },
      {
        name: "Athlete Discount Network",
        company: "GovX",
        category: "retail",
        offerType: "discount",
        discountAmount: "UP TO 40% OFF",
        description: "Exclusive shopping platform for athletes with discounts on top sports brands, nutrition, and recovery products.",
        fullDescription: "Access to exclusive pricing from brands like Under Armour, Garmin, GoPro, and more. Membership benefits include athlete-only deals and early product access.",
        eligibleRoles: ["athlete"],
        requirements: [
          "Professional or collegiate athlete status",
          "Team or league affiliation",
          "Athletic organization verification"
        ],
        redemptionSteps: [
          "Create GovX ID account",
          "Verify athlete status",
          "Browse exclusive marketplace",
          "Purchase with athlete pricing"
        ],
        benefits: [
          "Discounts from 300+ brands",
          "Up to 40% off sports equipment",
          "Nutrition and recovery products",
          "Performance gear savings"
        ],
        expirationDate: "Valid with active athlete status",
        redemptionUrl: "https://www.govx.com/",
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
    roles?: string[]; 
    offerType?: string;
    search?: string;
    school?: string;
  }): Promise<Offer[]> {
    let offers = Array.from(this.offers.values()).filter(offer => offer.isActive);

    if (filters.category) {
      offers = offers.filter(offer => offer.category === filters.category);
    }

    if (filters.roles && filters.roles.length > 0) {
      offers = offers.filter(offer => 
        filters.roles!.some(role => 
          offer.eligibleRoles.includes(role.toLowerCase())
        )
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
      expirationDate: insertOffer.expirationDate ?? null,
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

  async getStats(roles?: string[]): Promise<{
    totalOffers: number;
    freeOffers: number;
    newOffers: number; 
    expiringSoon: number;
  }> {
    let offers = Array.from(this.offers.values()).filter(offer => offer.isActive);
    
    if (roles && roles.length > 0) {
      offers = offers.filter(offer => 
        roles.some(role => offer.eligibleRoles.includes(role.toLowerCase()))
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
