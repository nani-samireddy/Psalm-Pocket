import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Lokaana Eduru Choopulu."
}

export default function SongPage() {
  const teluguTitle = "లోకాన ఎదురు చూపులు"
  const englishTitle = "Lokaana Eduru Choopulu."
  const teluguLyrics = `
లోకాన ఎదురు చూపులు
శోకాన ఎద గాయములు
యేసులోన ఎదురు చూపులు
ఫలియించును ప్రభు వాగ్ధానములు (2)
ఎదురు చూడాలి యేసుకై
నిరీక్షణా ప్రేమతో (2)
||లోకాన||

నిండు నూరేళ్లు అబ్రహాము
ఎదురు చూసాడు విశ్వాసముతో (2)
కన్నాడు పండంటి కుమారుని
పొందాడు వాగ్ధాన పుత్రుని (2)
ఎదురు చూడాలి యేసుకై
నిరీక్షణా ప్రేమతో (2)
||లోకాన||

ఎనభై నాలుగేళ్ల ప్రవక్తిని
ఎదురు చూసెను ఉపవాసముతో (2)
చూసింది పరిశుద్ధ తనయుని
సాక్ష్యమిచ్చింది విశ్వాస విధేయులకు (2)
ఎదురు చూడాలి యేసుకై
నిరీక్షణా ప్రేమతో (2)
||లోకాన||



`
  const englishLyrics = `
Lokaana Eduru Choopulu
Shokaana Eda Gaayamulu
Yesulona Eduru Choopulu
Phaliyinchunu Prabhu Vaagdhaanamulu (2)
Eduru Choodaali Yesukai
Nireekshanaa Prematho (2)
||Lokaana||

Nindu Noorellu Abrahaamu
Eduru Choosaadu Vishwaasamutho (2)
Kannaadu Pandanti Kumaaruni
Pondaadu Vaagdhaana Puthruni (2)
Eduru Choodaali Yesukai
Nireekshanaa Prematho (2)
||Lokaana||

Enabhai Naalugella Pravakthini
Eduru Choosenu Upavaasamutho (2)
Choosindi Parishuddha Thanayuni
Saakshyamichchindi Vishwaasa Vidheyulaku (2)
Eduru Choodaali Yesukai
Nireekshanaa Prematho (2)
||Lokaana||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Lokaana Eduru Choopulu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Lokaana Eduru Choopulu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
