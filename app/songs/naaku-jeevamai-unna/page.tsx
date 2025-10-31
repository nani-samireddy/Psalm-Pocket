import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naaku Jeevamai Unna."
}

export default function SongPage() {
  const teluguTitle = "నాకు జీవమై ఉన్న"
  const englishTitle = "Naaku Jeevamai Unna."
  const teluguLyrics = `
నాకు జీవమై ఉన్న నా జీవమా
నాకు ప్రాణమై ఉన్న నా ప్రాణమా
నాకు బలమై ఉన్న నా బలమా
నాకు సర్వమై ఉన్న నా సర్వమా
నీ నామమే పాడెదన్ నా జీవిత కాలమంతా
నీ ధ్యానమే చేసెద నా ఊపిరి ఉన్నంత వరకు
||నాకు జీవమై||

పూజ్యుడవు… ఉన్నత దేవుడవు
యోగ్యుడవు… పరిశుద్ధ రాజువు (2)
నా ఆరాధన నా ఆలాపన
నా స్తుతి కీర్తన నీవే
నా ఆలోచన నా ఆకర్షణ
నా స్తోత్రార్పణ నీకే
||నాకు జీవమై||

నాయకుడా… నా మంచి స్నేహితుడా
రక్షకుడా… నా ప్రాణ నాథుడా (2)
నా ఆనందము నా ఆలంబన
నా అతిశయము నీవే
నా ఆదరణ నా ఆశ్రయము
నా పోషకుడవు నీవే
||నాకు జీవమై||



`
  const englishLyrics = `
Naaku Jeevamai Unna Naa Jeevamaa
Naaku Praanamai Unna Naa Praanamaa
Naaku Balamai Unna Naa Balamaa
Naaku Sarvamai Unna Naa Sarvamaa
Nee Naamame Paadedan Naa Jeevitha Kaalamanthaa
Nee Dhyaaname Cheseda Naa Oopiri Unnantha Varaku
||Naaku Jeevamai||

Poojyudavu… Unnatha Devudavu
Yogyudavu… Parishuddha Raajuvu (2)
Naa Aaraadhana Naa Aalaapana
Naa Sthuthi Keerthana Neeve
Naa Aalochana Naa Aakarshana
Naa Sthothraarpana Neeke
||Naaku Jeevamai||

Naayakudaa… Naa Manchi Snehithudaa
Rakshakudaa… Naa Praana Naathudaa (2)
Naa Aanandamu Naa Aalambana
Naa Athishayamu Neeve
Naa Aadarana Naa Aashrayamu
Naa Poshakudavu Neeve
||Naaku Jeevamai||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naaku Jeevamai Unna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naaku Jeevamai Unna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
