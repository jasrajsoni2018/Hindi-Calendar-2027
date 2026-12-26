राजस्थान सर्वधर्म कैलेंडर 2027 — संशोधित Android सोर्स

इस पैकेज में मौजूदा Android WebView प्रोजेक्ट, 12 मासिक कवर चित्र, कैलेंडर/त्योहार सूची, शहर चयन, पंचांग UI और चौघड़िया सेक्शन शामिल हैं।

चौघड़िया: तय स्थिर समय-पद्धति — दिन 06:00–18:00, रात 18:00–अगले दिन 06:00; प्रत्येक खंड 90 मिनट। दिन/रात के क्रम सातों वार के लिए अलग हैं।

तिथि: तारीख के नीचे तिथि/मास दिखाने के लिए पंचांग इंजन से दैनिक डेटा लेने की व्यवस्था जोड़ी गई है। तिथि-अंत, हिन्दू मास, विक्रम संवत और अधिकमास तभी वास्तविक रूप में दिखेंगे जब इंजन के आउटपुट में उनके फ़ील्ड उपलब्ध हों; अन्यथा UI स्पष्ट रूप से अनुपलब्ध बताता है।

सीमाएँ: इस वातावरण में npm install नेटवर्क टाइम-आउट हुआ। इसलिए esbuild bundle और Android APK/AAB यहाँ निर्मित/परीक्षित नहीं हुए। GitHub Actions workflow अब dependency install, adapter syntax check, JS bundle, debug APK और release AAB बनाने की कोशिश करेगा। Release AAB बिना keystore signing secrets के unsigned होगी और सीधे Play Console में अपलोड योग्य नहीं है।

Upstream README के उदाहरण में dailyPanchanga तिथि/पक्ष/वार/नक्षत्र/योग/करण तथा कुछ कालों के समर्थन का उल्लेख है; लेकिन तिथि-अंत, मास, विक्रम संवत, अधिकमास और सभी period end fields के सटीक आउटपुट नाम अभी upstream TypeScript declarations से सत्यापित नहीं हैं। इनका पूर्ण समर्थन दावा नहीं किया गया है।

Package: com.jasrajsoni.hindicalendar
App label: राजस्थान सर्वधर्म कैलेंडर 2027
Build: npm install && npm run check && npm run build; फिर Gradle 8.11.1 से Android build।
