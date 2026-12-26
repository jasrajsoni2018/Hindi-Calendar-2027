from pathlib import Path
import re, zipfile, sys
root=Path(__file__).resolve().parent
html=(root/'app/src/main/assets/index.html').read_text(encoding='utf-8')
js=(root/'src/panchang.js').read_text(encoding='utf-8')
checks=[]
checks.append(('Android package ID', 'com.jasrajsoni.hindicalendar' in (root/'app/build.gradle').read_text()))
checks.append(('Hindi app label', 'राजस्थान सर्वधर्म कैलेंडर 2027' in (root/'app/src/main/AndroidManifest.xml').read_text()))
checks.append(('Choghadiya day/night UI', 'data-chog="day"' in html and 'data-chog="night"' in html))
checks.append(('Fixed 06:00–18:00 / 18:00–06:00 rule', 'base=chogMode===\'day\'?6:18' in html and 'i*90' in html))
checks.append(('Tithi and month date-cell UI', 'tithi-mini' in html and 'masa-mini' in html))
checks.append(('Date detail fields', all(x in html for x in ['तिथि समाप्ति','हिन्दू मास','विक्रम संवत','अधिक मास'])))
checks.append(('Panchanga engine adapter', 'dailyPanchanga' in js and "tz:'Asia/Kolkata'" in js))
checks.append(('12 monthly photos', all((root/f'app/src/main/assets/assets/month-{i:02d}.jpg').is_file() for i in range(1,13))))
checks.append(('No accidental generated engine claim', 'npm run build' in (root/'README-HI-STATUS.txt').read_text()))
for name,ok in checks: print(('PASS' if ok else 'FAIL')+' | '+name)
if not all(ok for _,ok in checks): sys.exit(1)
# extract inline script for JS syntax check via node separately
scripts=[x for x in re.findall(r'<script(?:\s[^>]*)?>(.*?)</script>',html,re.S) if x.strip()]
Path('/tmp/calendar-inline-check.js').write_text('\n'.join(scripts),encoding='utf-8')
