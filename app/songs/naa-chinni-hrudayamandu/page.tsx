import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Chinni Hrudayamandu."
}

export default function SongPage() {
  const teluguTitle = "నా చిన్ని హృదయమందు"
  const englishTitle = "Naa Chinni Hrudayamandu."
  const teluguLyrics = `నా చిన్ని హృదయమందు యేసు ఉన్నాడు
నేను చేయు పనులన్ని చూస్తు ఉన్నాడు (2)
పాపము చేయను మోసము చేయను
ప్రార్థన మానను దేవుని బాధ పెట్టను (2)
||నా చిన్ని||

బడికి వెళ్లెద గుడికి వెళ్లెద
మంచి చేసెద దేవుని మహిమ పరచెద (2)
||నా చిన్ని||


`
  const englishLyrics = `Naa Chinni Hrudayamandu Yesu Unnaadu
Nenu Cheyu Panulanni Choosthu Unnaadu (2)
Paapamu Cheyanu Mosamu Cheyanu
Praarthana Maananu Devuni Baadha Pettanu (2)
||Naa Chinni||

Badiki Velleda Gudiki Velleda
Manchi Cheseda Devuni Mahima Paracheda (2)
||Naa Chinni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Chinni Hrudayamandu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Chinni Hrudayamandu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
