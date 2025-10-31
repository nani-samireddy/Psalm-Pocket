import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jayam Jayam."
}

export default function SongPage() {
  const teluguTitle = "జయం జయం"
  const englishTitle = "Jayam Jayam."
  const teluguLyrics = `జయం జయం జయం జయం
యేసులో నాకు జయం జయం (2)
విశ్వాసముతో నేను సాగివెళ్ళెదా
ఆత్మ పరిపూర్ణుడై ముందుకెళ్ళెదా (2)
నీ వాక్యమే నా హృదయములో
నా నోటిలో నుండినా
||జయం జయం||

గొప్ప కొండలు కదిలిపోవును
సరిహద్దులు తొలగిపోవును (2)
అసాధ్యమైనది సాధించెదా
విశ్వాసముతో నేను
||జయం జయం||


`
  const englishLyrics = `Jayam Jayam Jayam Jayam
Yesulo Naaku Jayam Jayam (2)
Vishwaasamutho Nenu Saagivelledaa
Aathma Paripoornudai Mundukelledaa (2)
Nee Vaakyame Naa Hrudayamulo
Naa Notilo Nundinaa
||Jayam Jayam||

Goppa Kondalu Kadilipovunu
Sarihaddulu Tholagipovunu (2)
Asaadhyamainadi Saadhinchedaa
Vishwaasamutho Nenu
||Jayam Jayam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jayam Jayam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jayam Jayam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
