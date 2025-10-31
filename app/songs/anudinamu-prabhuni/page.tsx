import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Anudinamu Prabhuni."
}

export default function SongPage() {
  const teluguTitle = "అనుదినము ప్రభుని"
  const englishTitle = "Anudinamu Prabhuni."
  const teluguLyrics = `అనుదినము ప్రభుని స్తుతియించెదము
అనుక్షణము ప్రభుని అనంత ప్రేమను
అల్లుకుపోయేది ఆర్పజాలనిది
అలుపెరగనిది ప్రభు ప్రేమ (2)
||అనుదినము||

ప్రతి పాపమును పరిహరించి
శాశ్వత ప్రేమతో క్షమియించునది
నా అడుగులను సుస్థిరపరచి
ఉన్నత స్థలమున నింపునది (2)
||అల్లుకుపోయేది||

ప్రతి రేపటిలో తోడై నిలిచి
సిలువ నీడలో బ్రతికించినది
స్వర్గ ద్వారము చేరు వరకు
మాకు ఆశ్రయమిచ్చునది (2)
||అల్లుకుపోయేది||


`
  const englishLyrics = `Anudinamu Prabhuni Sthuthiyinchedamu
Anukshanamu Prabhuni Anantha Premanu
Allukupoyedi Aarpajaalanidi
Aluperaganidi Prabhu Prema (2)
||Anudinamu||

Prathi Paapamunu Pariharinchi
Shaashwatha Prematho Kshamiyinchunadi
Naa Adugulanu Susthiraparachi
Unnatha Sthalamuna Nimpunadi (2)
||Allukupoyedi||

Prathi Repatilo Thodai Nilichi
Siluva Needalo Brathikinchinadi
Swarga Dwaaramu Cheru Varaku
Maaku Aashrayamichchunadi (2)
||Allukupoyedi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Anudinamu Prabhuni."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Anudinamu Prabhuni."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
