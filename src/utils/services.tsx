import { JSX } from 'react'
import {
  FiCopy,
  FiPrinter,
  FiCreditCard,
  FiUser,
  FiClipboard,
  FiCamera,
  FiHome,
  FiSend,
  FiFileText,
  FiUserCheck,
  FiHeart,
  FiBook,
  FiGlobe,
} from 'react-icons/fi'

export interface Service {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  icon: JSX.Element
  image?: string
  processingTime: string
  charges?: string[]
  documents: string[]
  offeredServices?: string[]
  faq: Array<{
    question: string
    answer: string
  }>
}

export const services: Service[] = [
  {
    id: 'xerox',
    title: 'Xerox Services',
    shortDesc: 'High-quality document copying and printing',
    fullDesc:
      'If you want to print both side of the document then it will cost you ₹3 per page. If you want to print both side of the document for 50 to 100 pages we will charge you ₹2.5 per page. If you want to print both side of the document for more than 100 pages we will charge you ₹2 per page',
    icon: <FiCopy />,
    image: '/xerox.webp',
    processingTime: '5-10 minutes',
    charges: ['₹2 per page'],
    documents: ['Original document to be photocopied'],
    faq: [
      {
        question: 'What sizes of copies do you support?',
        answer: 'We support all standard sizes: A4, A3, B4, and more.',
      },
      {
        question: 'Is color copying available?',
        answer: 'Yes, we offer both B&W and color copying at competitive rates.',
      },
    ],
  },
  {
    id: 'color-print',
    title: 'Colour Print',
    shortDesc: 'Professional color printing services',
    fullDesc:
      'For colour print we will charge ₹10 per page. If you want to print 25 to 50 pages we will charge you ₹8 per page. If you want to print 100 to 200 pages we will charge you ₹6 per page. If to want print more than 200 pages we will charge you ₹5 per page. We also print on A3 size paper for ₹20 per page. We use premium quality paper and inks.',
    icon: <FiPrinter />,
    image: '/color-Xerox.webp',
    processingTime: '2-3 business days',
    charges: ['₹5-10 per page depending on the quantity'],
    documents: ['Digital file (PDF, JPG, PNG)', 'Specifications and quantity needed'],
    faq: [
      {
        question: 'What file formats are accepted?',
        answer: 'We accept PDF, JPG, PNG, and other common formats. Files should be high-resolution (300 DPI or higher).',
      },
      {
        question: 'Can you design my promotional material?',
        answer: 'Yes, we offer basic design services. Please contact us for custom requirements.',
      },
    ],
  },
  {
    id: 'pan-card',
    title: 'PAN Card',
    shortDesc: 'NSDL Authorized center',
    fullDesc:
      'NSDL PAN CARD AUTHORIZED CENTER. Complete assistance with PAN card application including form filling, verification, and submission to Income Tax Department.',
    icon: <FiCreditCard />,
    image: '/pan-card.webp',
    processingTime: '7-10 business days',
    charges: ['Contact for pricing'],
    documents: ['Aadhar card', 'Passport/Voter ID/Driving License', 'Address Proof', 'Photograph'],
    offeredServices: [
      'New PAN Card Application',
      'PAN Card Correction / Update',
      'Reprint / Duplicate PAN Card',
      'Link PAN with Aadhar',
    ],
    faq: [
      {
        question: 'How long does PAN card take to arrive?',
        answer: 'Usually 7-10 business days after approval from Income Tax Department.',
      },
      {
        question: 'Do I need to be physically present?',
        answer: 'Yes, you need to be present for verification and signature.',
      },
    ],
  },
  {
    id: 'aadhar-update',
    title: 'Aadhar Update',
    shortDesc: 'Aadhar card address and data updates',
    fullDesc:
      'We assist with updating your Aadhar card information including address changes, demographic data updates, and corrections.',
    icon: <FiUser />,
    image: '/Aadhar.png',
    processingTime: '5-7 business days',
    charges: ['Contact for pricing'],
    documents: ['Current Aadhar card', 'New address proof', 'Identification document'],
    offeredServices: [
      'New Aadhar Card (3 months to 12 years age only)',
      'Aadhar Card Update',
      'Biometric Update',
      'Change of Name After Marriage',
      'Spelling Mistake Correction in Aadhar',
      'Photo & Mobile Update',
      'Male or Female Gender Correction',
    ],
    faq: [
      {
        question: 'Can I update my address online?',
        answer: 'Yes, but we can guide you through the process or do it for you.',
      },
      {
        question: 'What if I need to update my name?',
        answer: 'Name changes require additional documents like a marriage certificate or gazette notification.',
      },
    ],
  },
  {
    id: 'lamination',
    title: 'Lamination',
    shortDesc: 'Document and photo lamination services',
    fullDesc:
      'Professional lamination service to protect your important documents. We offer various thicknesses and finishes - matte, glossy, and semi-gloss.',
    icon: <FiClipboard />,
    image: '/lamination.jpg',
    processingTime: '15-30 minutes',
    charges: ['₹10-40 per document depending on size'],
    documents: ['Document or photo to be laminated'],
    faq: [
      {
        question: 'What is the thickest lamination available?',
        answer: 'We offer lamination from 100 micron (thin) up to 250 micron (heavy-duty).',
      },
      {
        question: 'Can certificates be laminated?',
        answer: 'Yes, we regularly laminate certificates and important documents.',
      },
    ],
  },
  {
    id: 'passport-photo',
    title: 'Passport Photo',
    shortDesc: 'Professional passport-sized photographs',
    fullDesc:
      'Studio-quality passport photographs meeting international standards. We ensure proper size, background, and formatting per government requirements.',
    icon: <FiCamera />,
    image: '/passport1.jpeg',
    processingTime: '10-15 minutes',
    charges: ['₹30-50 for 12 - 46 copies'],
    documents: ['Your presence for photo'],
    faq: [
      {
        question: 'What are the passport photo specifications?',
        answer: '4x6 cm, white/off-white background, full face visible, neutral expression, recent photo.',
      },
      {
        question: 'Can I edit the photos?',
        answer: 'We provide minimal professional touch-ups ensuring compliance with passport standards.',
      },
    ],
  },
  {
    id: 'banking-services',
    title: 'Banking Services',
    shortDesc: 'Assistance with banking operations',
    fullDesc:
      'We help you with various banking services including account opening, document verification, and forms submission.',
    icon: <FiHome />,
    image: '/bank.png',
    processingTime: 'Varies',
    charges: ['Contact for pricing'],
    documents: ['Identification and address proof', 'Bank-specific documents as required'],
    faq: [
      {
        question: 'Which banks do you assist with?',
        answer: 'We assist with all major banks in India including SBI, ICICI, HDFC, and others.',
      },
      {
        question: 'Do you help with account opening?',
        answer: 'Yes, we assist with form filling and documentation for account opening.',
      },
    ],
  },
  {
    id: 'money-transfer',
    title: 'Money Transfer',
    shortDesc: 'Domestic and international money transfer',
    fullDesc:
      'Fast and secure money transfer services for domestic and international transactions. Competitive rates with minimal processing time.',
    icon: <FiSend />,
    image: '/moneytransfer.jpg',
    processingTime: 'Real-time to 2 business days',
    charges: ['Varies by amount and destination'],
    documents: ['Sender ID proof', 'Recipient details', 'Purpose of transfer'],
    faq: [
      {
        question: 'What is the maximum amount I can transfer?',
        answer: 'Limits vary based on compliance requirements and partner networks.',
      },
      {
        question: 'Are international transfers available?',
        answer: 'Yes, we offer international money transfer via partner networks.',
      },
    ],
  },
  {
    id: 'rent-agreement',
    title: 'Rent Agreement',
    shortDesc: 'Professional rent deed preparation and registration',
    fullDesc:
      'Complete assistance in drafting, notarization, and registration of rent agreements. Ensures legal compliance and protection for both parties.',
    icon: <FiFileText />,
    image: '/rent-agreement.webp',
    processingTime: '3-5 business days',
    charges: ['₹500-1500 depending on complexity'],
    documents: ['Landlord and tenant ID proofs', 'Property documents', 'Address proof'],
    faq: [
      {
        question: 'Is registration mandatory?',
        answer: 'Registration is recommended for legal protection and tax compliance purposes.',
      },
      {
        question: 'How long is a rent agreement valid?',
        answer: 'Standard rent agreements are valid for 11 months, as per Indian law.',
      },
    ],
  },
  {
    id: 'e-shram',
    title: 'E-Shram Card',
    shortDesc: 'E-Shram card registration and assistance',
    fullDesc:
      'Assistance with E-Shram card registration for unorganized workers. Provides social security benefits and accident insurance.',
    icon: <FiUserCheck />,
    image: '/E-shram-Card.webp',
    processingTime: '2-3 days',
    charges: ['₹200 service fee'],
    documents: ['Aadhar card with linked mobile number', 'Bank account details', 'Nominee details'],
    faq: [
      {
        question: 'Who is eligible for E-Shram card?',
        answer: 'Unorganized workers with annual income less than ₹2 lakh are eligible.',
      },
      {
        question: 'What benefits does E-Shram provide?',
        answer: 'E-Shram provides accident insurance cover of ₹2 lakh and access to government schemes.',
      },
    ],
  },
  {
    id: 'ayushman-card',
    title: 'Ayushman Card',
    shortDesc: 'Ayushman Bharat health insurance registration',
    fullDesc:
      'Complete assistance with Ayushman Bharat - PM-JAY scheme registration. Provides free health insurance coverage up to ₹5 lakh.',
    icon: <FiHeart />,
    image: '/ayushman-card.jpg',
    processingTime: '3-5 business days',
    charges: ['₹200 service fee'],
    documents: ['Aadhar card with linked mobile number', 'Ration card or address proof', 'Nominee details'],
    faq: [
      {
        question: 'How much health coverage does Ayushman provide?',
        answer: 'Up to ₹5 lakh per family per year for hospitalization and treatment.',
      },
      {
        question: 'Which hospitals accept Ayushman card?',
        answer: 'All empaneled hospitals in the PMJAY network accept the card.',
      },
    ],
  },
  {
    id: 'spiral-binding',
    title: 'Spiral Binding',
    shortDesc: 'Professional spiral binding for documents and projects',
    fullDesc:
      'High-quality spiral binding services for your documents, reports, and student projects. Fast and durable binding to keep your pages secure. For students we provide spiral binding at ₹20 per binding.',
    icon: <FiBook />,
    image: '/spiral-binding.jpg', // Placeholder image
    processingTime: '10-20 minutes',
    charges: ['₹25 per binding', '₹20 for student spiral binding'],
    documents: ['Printed pages or documents to be bound'],
    offeredServices: [
      'Spiral Binding',
      'Student Spiral Binding'
    ],
    faq: [
      {
        question: 'Do you provide covers for spiral binding?',
        answer: 'Yes, we provide standard transparent front covers and solid thick back covers.',
      },
      {
        question: 'How long does spiral binding take?',
        answer: 'Wait time is typically 10 to 20 minutes.',
      },
    ],
  },
  {
    id: 'smart-cards',
    title: 'Smart Cards',
    shortDesc: 'High-quality PVC smart card printing',
    fullDesc:
      'Get your important documents printed on durable, high-quality PVC smart cards. They are easy to carry in your wallet, long-lasting, and water-resistant.',
    icon: <FiCreditCard />,
    image: '/smart-cards.png', // Placeholder image
    processingTime: '10-15 minutes',
    charges: ['₹80 per card'],
    documents: ['Soft copy of the document or original physical copy'],
    offeredServices: [
      'Aadhar Smart Card',
      'PAN Smart Card',
      'Voter ID Smart Card',
      'ID Smart Card',
      'Scan Copy Smart Card',
      'QR Code Smart Card'
    ],
    faq: [
      {
        question: 'What is a smart card?',
        answer: 'A smart card is a durable PVC card similar to an ATM card, making your IDs long-lasting and water-resistant.',
      },
      {
        question: 'Can any document be printed as a smart card?',
        answer: 'Standard IDs like Aadhar, PAN, Voter ID, and other wallet-sized cards work perfectly.',
      },
    ],
  },
  {
    id: 'udyam-aadhar',
    title: 'Udyam Aadhar (MSME)',
    shortDesc: 'MSME registration certificate for businesses',
    fullDesc:
      'Complete assistance with Udyam Aadhar (MSME Certificate) registration for small and medium enterprises. Essential for formalizing your business and availing government schemes.',
    icon: <FiFileText />,
    image: '/udyam.png', // Placeholder
    processingTime: '2-4 business days',
    charges: ['Contact for pricing'],
    documents: [
      'Aadhar Card',
      'PAN Card',
      'Bank Details',
      'Email ID & Mobile Number'
    ],
    faq: [
      {
        question: 'Is Udyam Aadhar mandatory?',
        answer: 'It is highly recommended as it acts as proof of business and provides access to various MSME subsidies and benefits.',
      },
    ],
  },
  {
    id: 'gumasta',
    title: 'Gumasta (Shop License)',
    shortDesc: 'Shop & Establishment Certificate',
    fullDesc:
      'Assistance with Gumasta (Shop & Establishment Certificate) registration, which is legally required to operate commercial establishments and shops.',
    icon: <FiHome />,
    image: '/gumasta1.jpeg', // Placeholder
    processingTime: '5-10 business days',
    charges: ['Contact for pricing'],
    documents: [
      '1 Photo',
      'Aadhar Card',
      'Address Proof',
      'Email ID & Mobile Number',
      'Signature',
      'Nature of Business'
    ],
    faq: [
      {
        question: 'Who needs a Gumasta License?',
        answer: 'Every business, shop, or commercial establishment needs this license to operate legally within municipal limits.',
      },
    ],
  },
  {
    id: 'gazette-name-change',
    title: 'Gazette (Name Change)',
    shortDesc: 'Name change in official certificates',
    fullDesc:
      'Complete assistance with official name change procedures in the Gazette. This is legally required for updating names on certificates after marriage, spelling mistakes, or personal preference.',
    icon: <FiFileText />,
    image: '/gazzete.jpeg', // Placeholder
    processingTime: '15-30 days',
    charges: ['Contact for pricing'],
    documents: [
      '1 Photo',
      'Aadhar Card',
      'PAN Card',
      'Birth Certificate or Leaving Certificate',
      'Marriage Certificate or Marriage Card'
    ],
    faq: [
      {
        question: 'Why is a Gazette notification required?',
        answer: 'A Gazette notification is a legally recognized document for name change across all government and private institutions.',
      },
    ],
  },
  {
    id: 'pcc',
    title: 'PCC (Police Clearance)',
    shortDesc: 'Police Clearance Certificate for employment or travel',
    fullDesc:
      'Complete assistance with applying for a Police Clearance Certificate (PCC). Usually required for visa processing, immigration, or certain employment applications.',
    icon: <FiFileText />,
    image: '/pcc.jpg', // Placeholder
    processingTime: '15-20 days',
    charges: ['Contact for pricing'],
    documents: [
      'Photo',
      'PAN Card',
      'Aadhar Card',
      'Job NOC Letter',
      'Leaving or Birth Certificate',
      'Residence Proof',
      '2 Witness Name, Address & Mobile Number'
    ],
    faq: [
      {
        question: 'Why is a PCC needed?',
        answer: 'A Police Clearance Certificate is often required for immigration, foreign travel, or by some employers to verify you do not have a criminal record.',
      },
    ],
  },
  {
    id: 'food-licence',
    title: 'Food Licence (FSSAI)',
    shortDesc: 'FSSAI food registration for businesses',
    fullDesc:
      'Complete assistance with applying for an FSSAI Food Licence. This is a mandatory requirement for any business involved in the manufacturing, processing, storage, distribution, or sale of food products.',
    icon: <FiFileText />,
    image: '/food.jpg', // Placeholder
    processingTime: '7-15 days',
    charges: ['Contact for pricing'],
    documents: [
      'Aadhar Card',
      'PAN Card',
      '1 Photo',
      'Light Bill',
      'Rental Agreement or Owner NOC Letter'
    ],
    faq: [
      {
        question: 'Is a Food Licence mandatory?',
        answer: 'Yes, it is legally mandatory for any business involved with food to have an FSSAI registration/licence.',
      },
    ],
  },
  {
    id: 'credit-card-withdrawal',
    title: 'Credit Card Withdrawal',
    shortDesc: 'Cash withdrawal and bank transfer from Credit Card',
    fullDesc:
      'Conveniently withdraw cash or transfer money to your bank account directly from your Credit Card at nominal charges.',
    icon: <FiCreditCard />,
    image: '/card.webp', // Placeholder
    processingTime: 'Instant',
    charges: ['4% for Bank Transfer', '3% for Cash Withdrawal'],
    documents: [
      'Credit Card',
      'Bank Account Details (for transfer)',
      'ID Proof'
    ],
    offeredServices: [
      'Transfer to Bank Account',
      'Cash Withdrawal'
    ],
    faq: [
      {
        question: 'How long does the transfer take?',
        answer: 'The transaction is usually instant or completed within a few minutes.',
      },
    ],
  },
  {
    id: 'bill-payments',
    title: 'Electricity & Bill Payments',
    shortDesc: 'Pay Electricity, LIC, and Credit Card bills easily',
    fullDesc:
      'Fast and secure online bill payment services. Skip the long lines and pay your electricity bills, LIC premiums, and credit card bills directly with us.',
    icon: <FiFileText />,
    image: '/tor-maha.png',
    processingTime: 'Instant',
    charges: ['Nominal service charge applies'],
    documents: [
      'Bill Copy / Customer ID',
      'Policy Number (for LIC)'
    ],
    offeredServices: [
      'Electricity Bill Payment',
      'LIC Bill Payment Online',
      'Credit Card Bill Payment'
    ],
    faq: [
      {
        question: 'Will I get a receipt for the payment?',
        answer: 'Yes, an instant payment confirmation and receipt will be provided upon successful transaction.',
      },
    ],
  },
  {
    id: 'lost-documents',
    title: 'Duplicate / Lost Documents',
    shortDesc: 'Assistance for missing Driving Licence, RC & more',
    fullDesc:
      'Lost your Driving Licence, Vehicle RC, or other important documents? We provide complete assistance with applying for duplicate documents and registering FIRs for lost items.',
    icon: <FiFileText />,
    image: '/lost-licence.jpeg',
    processingTime: 'Varies by document',
    charges: ['Contact for pricing'],
    documents: [
      'Aadhar Card',
      'Details of the lost document',
      'FIR or Police NCR Copy'
    ],
    faq: [
      {
        question: 'Is an FIR required for a lost driving licence?',
        answer: 'Yes, an NCR (Non-Cognizable Report) or FIR is generally required to apply for a duplicate Driving Licence or RC.',
      },
      {
        question: 'Can you help file the missing report online?',
        answer: 'Yes, we can assist you with filing the necessary lost report online.',
      },
    ],
  },
  {
    id: 'india-passport',
    title: 'India Passport',
    shortDesc: 'New passport application and renewal services',
    fullDesc:
      'Complete assistance with Indian Passport applications, including new passports, renewals, and Tatkaal services. We guide you through form filling, document verification, and appointment scheduling.',
    icon: <FiGlobe />,
    image: '/passport12.jpg',
    processingTime: '15-30 days (Normal) / 3-5 days (Tatkaal)',
    charges: ['Contact for pricing'],
    documents: [
      'Aadhar Card',
      'PAN Card / Voter ID',
      'Birth Certificate or School Leaving Certificate',
      'Bank Passbook or Address Proof'
    ],
    offeredServices: [
      'Fresh Passport Application',
      'Passport Renewal / Re-issue',
      'Tatkaal Passport'
    ],
    faq: [
      {
        question: 'What is the difference between Normal and Tatkaal passport?',
        answer: 'Normal passports usually take 15-30 days for processing, while Tatkaal passports are expedited and typically issued within 3-5 days with an additional fee.',
      },
      {
        question: 'Is police verification mandatory?',
        answer: 'Yes, police verification is usually required for fresh passports and sometimes for renewals.',
      },
    ],
  },
]
