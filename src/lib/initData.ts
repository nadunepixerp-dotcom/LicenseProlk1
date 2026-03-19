import { collection, doc, getDocs, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import { Category, Product, HeroSlide, Settings } from '../types';

const SAMPLE_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Windows Licenses', description: 'Official Windows OS licenses', order: 1 },
  { id: 'cat-2', name: 'Office Licenses', description: 'Microsoft Office productivity suites', order: 2 },
  { id: 'cat-3', name: 'Antivirus', description: 'Premium security and protection', order: 3 },
  { id: 'cat-4', name: 'Design Software', description: 'Professional creative tools', order: 4 },
];

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Windows 11 Pro Retail',
    shortDescription: 'Official Windows 11 Professional Retail License Key.',
    fullDescription: 'Windows 11 Pro is designed for hybrid work. It has the business and management features your team needs to work more efficiently, productively, and securely.\n\n### Key Features:\n- BitLocker device encryption\n- Windows Information Protection (WIP)\n- Mobile device management\n- Group Policy\n- Enterprise State Roaming with Azure\n- Microsoft Store for Business\n- Assigned Access\n- Dynamic Provisioning\n- Windows Update for Business\n- Kiosk mode setup\n- Support for Active Directory\n- Support for Azure Active Directory',
    price: 4500,
    categoryId: 'cat-1',
    imageUrl: 'https://picsum.photos/seed/windows/400/400',
    callActionText: 'Order via WhatsApp',
    isFeatured: true,
    features: ['Lifetime License', 'Global Activation', '24/7 Support', 'Official Key'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-2',
    name: 'Office 2021 Pro Plus',
    shortDescription: 'Microsoft Office 2021 Professional Plus Lifetime License.',
    fullDescription: 'Office 2021 Professional Plus is the latest version of Microsoft Office for PC. It includes all the essential tools you need to get your work done.\n\n### Included Apps:\n- Word 2021\n- Excel 2021\n- PowerPoint 2021\n- Outlook 2021\n- OneNote 2021\n- Publisher 2021\n- Access 2021',
    price: 8500,
    categoryId: 'cat-2',
    imageUrl: 'https://picsum.photos/seed/office/400/400',
    callActionText: 'Call to Order',
    isFeatured: true,
    features: ['Lifetime Activation', 'All Office Apps', 'Official Microsoft Key'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-3',
    name: 'Kaspersky Total Security',
    shortDescription: '1 Year / 1 PC Premium Antivirus Protection.',
    fullDescription: 'Kaspersky Total Security provides premium protection for your PC, Mac, and mobile devices. It helps you stay safe from viruses, ransomware, and other online threats.',
    price: 2500,
    categoryId: 'cat-3',
    imageUrl: 'https://picsum.photos/seed/kaspersky/400/400',
    callActionText: 'Order Now',
    isFeatured: true,
    features: ['1 Year Protection', '1 PC License', 'Real-time Protection'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-4',
    name: 'Adobe Creative Cloud',
    shortDescription: '1 Year All Apps Subscription for Creative Professionals.',
    fullDescription: 'Adobe Creative Cloud gives you the world\'s best creative apps and services so you can make anything you can imagine, wherever you\'re inspired.',
    price: 45000,
    categoryId: 'cat-4',
    imageUrl: 'https://picsum.photos/seed/adobe/400/400',
    callActionText: 'Contact for Price',
    isFeatured: true,
    features: ['All Adobe Apps', '1 Year Subscription', 'Cloud Storage'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-5',
    name: 'Windows 10 Home',
    shortDescription: 'Official Windows 10 Home Edition License Key.',
    fullDescription: 'Windows 10 Home is the perfect operating system for home users. It includes all the essential features you need for your daily tasks.',
    price: 3500,
    categoryId: 'cat-1',
    imageUrl: 'https://picsum.photos/seed/win10/400/400',
    callActionText: 'Call Now',
    isFeatured: false,
    features: ['Lifetime License', 'Official Key', 'Free Upgrade to Win 11'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-6',
    name: 'ESET NOD32 Antivirus',
    shortDescription: '1 Year / 1 PC Essential Antivirus Protection.',
    fullDescription: 'ESET NOD32 Antivirus is the legendary antivirus that provides essential protection against malware and hackers.',
    price: 1800,
    categoryId: 'cat-3',
    imageUrl: 'https://picsum.photos/seed/eset/400/400',
    callActionText: 'Order via Phone',
    isFeatured: false,
    features: ['1 Year Protection', 'Low System Impact', 'Gamer Mode'],
    createdAt: new Date().toISOString(),
  },
];

const SAMPLE_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    imageUrl: 'https://picsum.photos/seed/banner1/1920/1080',
    title: 'Official Software Licenses',
    subtitle: 'Get genuine Windows, Office, and Antivirus licenses at the best prices in Sri Lanka.',
    buttonText: 'View All Products',
    order: 1,
    isEnabled: true,
  },
  {
    id: 'slide-2',
    imageUrl: 'https://picsum.photos/seed/banner2/1920/1080',
    title: 'Fast & Secure Delivery',
    subtitle: 'Receive your license keys instantly via email or WhatsApp. 100% guaranteed activation.',
    buttonText: 'Order Now',
    order: 2,
    isEnabled: true,
  },
];

const DEFAULT_SETTINGS: Settings = {
  contactPhone: '+94 77 123 4567',
  contactEmail: 'sales@licenseprolk.com',
  contactAddress: 'No. 123, Main Street, Colombo 01, Sri Lanka',
  siteTitle: 'LicenseProlk - Official Software Licenses',
  metaTitle: 'LicenseProlk | Buy Genuine Software Licenses in Sri Lanka',
  metaDescription: 'Official Windows, Office, Antivirus and Design software licenses at affordable prices. Fast delivery and trusted support.',
  footerText: '© 2026 LicenseProlk. All rights reserved. Your trusted software partner.',
  logoUrl: '',
  faviconUrl: '',
  googleAnalyticsId: 'G-XXXXXXXXXX',
  isAnalyticsEnabled: false,
  socialLinks: {
    facebook: 'https://facebook.com/licenseprolk',
    twitter: 'https://twitter.com/licenseprolk',
    instagram: 'https://instagram.com/licenseprolk',
    whatsapp: 'https://wa.me/94771234567',
  },
};

export const initializeData = async () => {
  try {
    const settingsDoc = await getDocs(collection(db, 'settings'));
    if (settingsDoc.empty) {
      console.log('Attempting to initialize sample data...');
      
      // Note: This will only succeed if the user is an admin 
      // or if the rules allow it. In production, this should be 
      // triggered manually by an admin.
      
      await setDoc(doc(db, 'settings', 'global'), DEFAULT_SETTINGS);

      for (const cat of SAMPLE_CATEGORIES) {
        await setDoc(doc(db, 'categories', cat.id), cat);
      }

      for (const prod of SAMPLE_PRODUCTS) {
        await setDoc(doc(db, 'products', prod.id), prod);
      }

      for (const slide of SAMPLE_SLIDES) {
        await setDoc(doc(db, 'heroSlides', slide.id), slide);
      }

      console.log('Sample data initialized successfully.');
    }
  } catch (err) {
    // Silently fail for guests - they don't need to initialize data
    console.warn('Data initialization skipped or failed (likely due to permissions):', err);
  }
};
