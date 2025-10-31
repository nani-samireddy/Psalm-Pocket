import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Tharamulu Maaruchunnavi."
}

export default function SongPage() {
  const teluguTitle = "తరములు మారుచున్నవి"
  const englishTitle = "Tharamulu Maaruchunnavi."
  const teluguLyrics = `తరములు మారుచున్నవి.. దినములు మారుచున్నవి..
క్షణములు మారుచున్నాను.. గుణములు మారవెందుకు?
వస్త్రములు మారుచున్నవి.. వృత్తులు మారుచున్నవి..
భాషలు మారుచున్ననూ.. బ్రతుకులు మారవెందుకు?
దేహములు మారుచున్నవి.. ఆహారం మారుతున్నది..
అంతా మారినా గాని.. ఆలోచన మారదెందుకు?
మార్పు చెందరెందుకు?
||తరములు||

సంద్రంలో ఉన్న రాళ్లను చూడు
అలల తాకిడికి కరిగిపోవును
శిఖరముపై ఉన్న మంచును చూడు
సూర్యుని వేడిమికి కరిగిపోవును (2)
ప్రభువును నమ్మిన ప్రజలను చూడు (2)
దేవుని మాటలకు కరగరెందుకు?
బ్రతుకులు దిద్దుకొని బ్రతకరెందుకు?
సంఘముకు వెళ్తూ ఉన్నా.. సత్యము వినుచూ ఉన్నా..
నిత్యము తెలుసుకున్ననూ.. నీతిగా ఉండరెందుకు?
పాపము చేయుటెందుకు?
||తరములు||

క్రీస్తుతో ఉన్న శిష్యుల చూడు
ప్రభు మాటలకు వారు మార్పు చెందిరి
పాపములో ఉన్న స్త్రీలను చూడు
వాక్యం విని పాపం మానివేసిరి (2)
దేవుని ఎరిగిన పిల్లల చూడు (2)
భయభక్తులు కలిగి బ్రతకరెందుకు?
దైవ వాక్యమును ఆచరించరెందుకు ?
దేవుని ఎరిగి ఉండిన.. దైవముగ మహిమపరచిన..
కన్న తండ్రి మనస్సు తెలిసిన.. ప్రియమైన పిల్లలు కావాలి
మనసులు మార్చుకోవాలి
||తరములు||


`
  const englishLyrics = `Tharamulu Maaruchunnavi.. Dinamulu Maaruchunnavi..
Kshanamulu Maaruchunnanu.. Gunamulu Maaravenduku?
Vasthramulu Maaruchunnavi.. Vrutthulu Maaruchunnavi..
Bhaashalu Maaruchunannu.. Brathukulu Maaravenduku?
Dehamulu Maaruchunnavi.. Aahaaram Maaruthunnadi..
Anthaa Maarinaa Gaani.. Aalochana Maaradenduku?
Maarpu Chendarenduku?
||Tharamulu||

Sandramlo Unna Raallanu Choodu
Alala Thaakidiki Karigipovunu
Shikharampai Unna Manchunu Choodu
Sooryuni Vedimiki Karigipovunu (2)
Prabhuvunu Nammina Prajalanu Choodu (2)
Devuni Maatalaku Karagarenduku?
Brathukulu Diddukoni Brathakarenduku?
Sanghamuku Velthu Unnaa.. Sathyamu Vinuchu Unnaa..
Nithyamu Thelusukunnanu.. Neethiga Undarenduku?
Paapamu Cheyutenduku?
||Tharamulu||

Kreesthutho Unna Shishyula Choodu
Prabhu Maatalaku Vaaru Maarpu Chendiri
Paapamulo Unna Sthreelanu Choodu
Vaakyam Vini Paapam Maanivesiri (2)
Devuni Erigina Pillala Choodu (2)
Bhayabhakthulu Kaligi Brathakarenduku?
Daiva Vaakyamunu Aacharincharenduku?
Devuni Erigi Undina.. Daivamuga Mahimaparachina..
Kanna Thandri Manassu Thelisina.. Priyamaina Pillalu Kaavaali
Manasulu Maarchukovaali
||Tharamulu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Tharamulu Maaruchunnavi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Tharamulu Maaruchunnavi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
