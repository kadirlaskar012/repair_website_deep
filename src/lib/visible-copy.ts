/**
 * Display-only text cleanup for visible frontend copy.
 * Applied at render time only, so metadata, JSON-LD and data sources stay unchanged.
 */

type Rep = string | ((m: string, ...args: string[]) => string);
const REPLACEMENTS: [RegExp, Rep][] = [
  // Business identity
  [/Home Appliance Care India/gi, 'Applianceseva'],
  [/হোম অ্যাপ্লায়েন্স কেয়ার ইন্ডিয়া/g, 'Applianceseva'],
  [/হোম অ্যাপ্লায়েন্স কেয়ার ইন্ডিয়া/g, 'Applianceseva'],

  // Warranty -> 90 days everywhere visible
  [/official written 30-day to 90-day/gi, 'written 90-day'],
  [/30-day to 90-day/gi, '90-day'],
  [/\b30([- ])day\b/gi, (_m: string, sep: string) => '90' + sep + 'day'],
  [/৩০([- ])দিন/g, (_m: string, sep: string) => '৯০' + sep + 'দিন'],

  // "Official" claims
  [/\bour official\b/gi, 'our'],
  [/\bofficial\b/gi, ''],

  // 24x7 claims
  [/call our 24x7 desk/gi, 'call us (8 AM–9 PM, all 7 days)'],
  [/\b24x7\b/gi, '8 AM–9 PM, all 7 days'],
  [/\b24\/7\b/g, '8 AM–9 PM, all 7 days'],

  // OEM / genuine parts claims
  [/genuine OEM-grade replacement parts/gi, 'quality replacement parts'],
  [/(100% )?genuine OEM(-grade)? spare parts/gi, 'quality spare parts'],
  [/100% OEM spare parts/gi, 'quality spare parts'],
  [/OEM-grade\s*/gi, 'quality '],
  [/\bOEM\b\s*/g, 'quality '],

  // Rating claims inside sentences
  [/\s*with 4\.9★ verified customer reviews/gi, ''],
  [/4\.9★ verified customer reviews/gi, 'customer reviews'],
  [/1,280\+ verified homeowner reviews/gi, 'customer reviews'],
  [/১২৮০\+ যাচাইকৃত গ্রাহক রিভিউ/g, 'গ্রাহক রিভিউ'],
  [/৪\.৯★ রেটিং ও গ্রাহক রিভিউ \(reviews\) সহ/g, 'গ্রাহক রিভিউ (reviews) সহ'],

  // Hubs described as offices
  [/across 9 (dedicated )?regional hubs/gi, 'across Kolkata & Howrah'],
  [/9 dedicated service hubs/gi, 'several service areas'],
  [/factory-trained/gi, 'experienced'],
  [/Through our dedicated (.+?) service hub, /g, 'In $1, '],
  [/From our dedicated (.+?) hub, /g, 'In $1, '],
  [/dedicated (.+?) service hub/gi, '$1 service area'],
  [/service hubs?/gi, 'service area'],
  [/আমাদের ডেডিকেটেড (.+?) সার্ভিস হাব থেকে /g, '$1 এলাকায় '],
  [/সার্ভিস হাব/g, 'সার্ভিস এলাকা'],

  // Brand FAQ questions that read like a brand's own customer-care line
  [/^What is the (.+?) appliance repair customer number in Kolkata\?$/i, 'How can I book Applianceseva for $1 appliance repair in Kolkata?'],
  [/^What is the (.+?) customer (?:service booking|support service|care)?\s*(?:number|helpline)\??$/i, 'How can I book Applianceseva for $1 repair?'],
  [/^How to contact (.+?) (?:customer )?repair support in Kolkata\?$/i, 'How can I book Applianceseva for $1 repair in Kolkata?'],
  [/\bour customer helpline\b/gi, 'our helpline'],


  // Remaining visible "genuine" parts claims -> quality parts
  [/genuine replacement parts/gi, 'quality replacement parts'],
  [/genuine spare parts/gi, 'quality spare parts'],
  [/genuine quality parts/gi, 'quality parts'],
  [/genuine parts/gi, 'quality parts'],
  [/genuine manufacturer spare parts/gi, 'quality spare parts'],
  [/১০০% জেনুইন পার্টসের নিশ্চয়তা/g, 'মানসম্পন্ন পার্টস'],
  [/জেনুইন পার্টসের/g, 'পার্টসের'],
  [/জেনুইন পার্টস/g, 'মানসম্পন্ন পার্টস'],
  [/জেনুইন যন্ত্রাংশ/g, 'মানসম্পন্ন যন্ত্রাংশ'],

  // Blog hub / branch claims
  [/9 fully-equipped regional branch hubs/gi, 'doorstep service across Kolkata & Howrah'],
  [/our 9 active hubs/gi, 'our service areas in Kolkata & Howrah'],
  [/9 dedicated hubs/gi, 'service areas'],
  [/\b(Barrackpur|Behala|Barasat|Habra|Garia|New Town|Dumdum|Park Street|Howrah) Hub\b/g, '$1'],
  [/across Kolkata and West Bengal hubs/gi, 'across Kolkata & Howrah'],
  [/regional hub coverage/gi, 'service area coverage'],

  // Blog affiliation-style wording
  [/manufacturer-authorized protocols/gi, 'standard repair procedures'],
  [/Authorized quality Brand Service Centers:/g, 'Brand service centres:'],
  [/Verified Doorstep Technicians:/g, 'Doorstep Technicians:'],
  [/police-verified technicians/gi, 'experienced technicians'],
  [/background-verified technicians/gi, 'experienced technicians'],
  [/A verified technician/g, 'An experienced technician'],
  [/Read Verified Reviews:/g, 'Read Customer Reviews:'],
  [/\[500\+ Customer Reviews\]/g, '[Customer Reviews]'],
  [/\[1,280\+ Customer Reviews\]/g, '[Customer Reviews]'],
  [/ব্যাকগ্রাউন্ড-ভেরিফাইড এবং /g, ''],


  // Broader visible "genuine <part>" wording -> quality
  [/\bgenuine (?=(?:[\w-]+ ){0,2}(?:spare|replacement|parts?|components?|sensors?|bearings?|filters?|filter|magnetrons?|kits?|gas|spares)\b)/gi, 'quality '],
  [/genuine spare parts warranty/gi, 'quality spare parts warranty'],
  [/জেনুইন /g, 'মানসম্পন্ন '],
  [/across Kolkata and West Bengal hubs/gi, 'across Kolkata & Howrah'],
  [/Service Category & Hub:/g, 'Service Category & Area:'],

  // Blog review-count claims
  [/1,280\+ Verified Customer Ratings/gi, 'customer reviews'],
  [/500\+ genuine customer reviews/gi, 'customer reviews']
];

export function cleanVisibleText(input: string | undefined | null): string {
  if (!input) return input ?? '';
  let s = input;
  for (const [re, rep] of REPLACEMENTS) {
    s = typeof rep === 'string' ? s.replace(re, rep) : s.replace(re, rep);
  }
  s = s.replace(/ {2,}/g, ' ');
  return s;
}

/** Visible H1 on brand pages: drop "Service Centre Support" wording. */
export function cleanBrandHeadline(input: string): string {
  let s = input;
  s = s.replace(/\s*&\s*Service Cent(?:re|er) Support/gi, '');
  s = s.replace(/Service Cent(?:re|er) Support\s*&\s*/gi, '');
  s = s.replace(/\s*Service Cent(?:re|er) Support/gi, ' Repair');
  s = s.replace(/\s*ও\s*(?:ডোরস্টেপ\s+)?সার্ভিস সেন্টার সাপোর্ট/g, '');
  s = s.replace(/(?:ডোরস্টেপ\s+)?সার্ভিস সেন্টার সাপোর্ট\s*ও\s*/g, '');
  s = s.replace(/\s*(?:ডোরস্টেপ\s+)?সার্ভিস সেন্টার সাপোর্ট/g, '');
  s = s.replace(/ {2,}/g, ' ').trim();
  return cleanVisibleText(s);
}

export const BUSINESS = {
  name: 'Applianceseva',
  proprietor: 'Dipshon Mollah',
  addressEn: 'Molla & Sekhapara, Kantaberia, Uluberia, Howrah, West Bengal 711316',
  addressBn: 'মোল্লা ও শেখপাড়া, কান্তাবেড়িয়া, উলুবেড়িয়া, হাওড়া, পশ্চিমবঙ্গ ৭১১৩১৬',
  phone: '6291674186'
};
