// Text for the table in the hero, in three languages.
// "who" is the partner's place in the partners list. null means the whole table.
// The match between papers and partners follows the profiles. Malhar must confirm it, and the translations, before launch.
export type Lang = "en" | "gu" | "hi";
type Text = Record<Lang, string>;
export const langs: [Lang, string][] = [["en", "English"], ["gu", "ગુજરાતી"], ["hi", "हिन्दी"]];

export const ui: Record<string, Text> = {
  title: { en: "Come, sit. Put your numbers on the table.", gu: "આવો, બેસો. તમારો હિસાબ ટેબલ પર મૂકો.", hi: "आइए, बैठिए। अपना हिसाब मेज़ पर रखिए।" },
  lead: {
    en: "We are Cost Accountants in Ahmedabad and Vadodara. Pick the paper that is on your mind and see which partner you would sit with.",
    gu: "અમે અમદાવાદ અને વડોદરાના કોસ્ટ એકાઉન્ટન્ટ છીએ. જે કાગળની ચિંતા હોય તે પસંદ કરો અને જુઓ કે તમે કયા પાર્ટનર સાથે બેસશો.",
    hi: "हम अहमदाबाद और वडोदरा के कॉस्ट अकाउंटेंट हैं। जिस काग़ज़ की चिंता हो उसे चुनिए और देखिए कि आप किस पार्टनर के साथ बैठेंगे।",
  },
  papers: { en: "What is on your mind?", gu: "તમારા મનમાં શું છે?", hi: "आपके मन में क्या है?" },
  drop: { en: "Put a paper here", gu: "કાગળ અહીં મૂકો", hi: "काग़ज़ यहाँ रखिए" },
  you: { en: "Your chair", gu: "તમારી ખુરશી", hi: "आपकी कुर्सी" },
  ready: { en: "The chai is ready. Pick a paper, or call either office.", gu: "ચા તૈયાર છે. કાગળ પસંદ કરો, અથવા કોઈ પણ ઓફિસમાં ફોન કરો.", hi: "चाय तैयार है। काग़ज़ चुनिए, या किसी भी ऑफ़िस में फ़ोन कीजिए।" },
  sit: { en: "You would sit with", gu: "તમારી સાથે બેસશે", hi: "आपके साथ बैठेंगे" },
  all: { en: "our partners", gu: "અમારા પાર્ટનર", hi: "हमारे पार्टनर" },
  Ahmedabad: { en: "Call Ahmedabad", gu: "અમદાવાદ ફોન કરો", hi: "अहमदाबाद फ़ोन करें" },
  Vadodara: { en: "Call Vadodara", gu: "વડોદરા ફોન કરો", hi: "वडोदरा फ़ोन करें" },
};

// Names as people say them in Gujarat. Same order as the partners list.
export const calledBy: Text[] = [
  { en: "Ashwinbhai", gu: "અશ્વિનભાઈ", hi: "अश्विनभाई" },
  { en: "Harenbhai", gu: "હરેનભાઈ", hi: "हरेनभाई" },
  { en: "Malaybhai", gu: "મલયભાઈ", hi: "मलयभाई" },
  { en: "Malharbhai", gu: "મલ્હારભાઈ", hi: "मल्हारभाई" },
];

export const papers: { id: string; who: number | null; name: Text; first: Text }[] = [
  { id: "audit", who: 0, name: { en: "Cost audit", gu: "કોસ્ટ ઓડિટ", hi: "कॉस्ट ऑडिट" }, first: {
    en: "We first check your products and turnover, to see whether cost audit applies to you.",
    gu: "પહેલાં તમારી પ્રોડક્ટ અને ટર્નઓવર જોઈએ, જેથી ખબર પડે કે કોસ્ટ ઓડિટ લાગુ પડે છે કે નહીં.",
    hi: "पहले आपके प्रोडक्ट और टर्नओवर देखते हैं, ताकि पता चले कि कॉस्ट ऑडिट लागू है या नहीं।" } },
  { id: "product", who: 1, name: { en: "Product cost", gu: "પ્રોડક્ટની કોસ્ટ", hi: "प्रोडक्ट की लागत" }, first: {
    en: "We start with one product: its materials, process, wastage and selling price.",
    gu: "એક પ્રોડક્ટથી શરૂ કરીએ: માલ, પ્રોસેસ, વેસ્ટેજ અને વેચાણ કિંમત.",
    hi: "एक प्रोडक्ट से शुरू करते हैं: माल, प्रोसेस, वेस्टेज और बिक्री मूल्य।" } },
  { id: "sap", who: 2, name: { en: "SAP and MIS", gu: "SAP અને MIS", hi: "SAP और MIS" }, first: {
    en: "We look at the report you get today and the decision you need it for.",
    gu: "આજે તમને કયો રિપોર્ટ મળે છે અને તમારે કયો નિર્ણય લેવો છે, તે જોઈએ.",
    hi: "देखते हैं कि आज आपको कौन सी रिपोर्ट मिलती है और आपको कौन सा फ़ैसला लेना है।" } },
  { id: "loan", who: 3, name: { en: "Bank loan", gu: "બેંક લોન", hi: "बैंक लोन" }, first: {
    en: "We go through the project, its cost and the report your bank has asked for.",
    gu: "પ્રોજેક્ટ, તેનો ખર્ચ અને બેંકે માંગેલો રિપોર્ટ સાથે બેસીને જોઈએ.",
    hi: "प्रोजेक्ट, उसकी लागत और बैंक की माँगी हुई रिपोर्ट साथ बैठकर देखते हैं।" } },
  { id: "pharma", who: 3, name: { en: "Medicine price", gu: "દવાની કિંમત", hi: "दवा की क़ीमत" }, first: {
    en: "We check whether the drug price order covers your product, and which papers you need.",
    gu: "તમારી પ્રોડક્ટ પર ડ્રગ પ્રાઇસ ઓર્ડર લાગુ પડે છે કે નહીં અને કયા કાગળ જોઈએ, તે તપાસીએ.",
    hi: "जाँचते हैं कि आपके प्रोडक्ट पर ड्रग प्राइस ऑर्डर लागू है या नहीं और कौन से काग़ज़ चाहिए।" } },
  { id: "gst", who: null, name: { en: "GST", gu: "GST", hi: "GST" }, first: {
    en: "Bring the notice or return. Call either office and we will fix a time with a partner.",
    gu: "નોટિસ કે રિટર્ન સાથે લાવો. કોઈ પણ ઓફિસમાં ફોન કરો, અમે પાર્ટનર સાથે સમય ગોઠવીશું.",
    hi: "नोटिस या रिटर्न साथ लाइए। किसी भी ऑफ़िस में फ़ोन कीजिए, हम पार्टनर के साथ समय तय करेंगे।" } },
];
