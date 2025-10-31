import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Chethilo Rottenu Nenayya."
}

export default function SongPage() {
  const teluguTitle = "నీ చేతిలో రొట్టెను నేనయ్య"
  const englishTitle = "Nee Chethilo Rottenu Nenayya."
  const teluguLyrics = `నీ చేతిలో రొట్టెను నేనయ్య విరువు యేసయ్యా (2)
విరువు యేసయ్యా ఆశీర్వదించు యేసయ్యా (2)
||నీ చేతిలో||

తండ్రి ఇంటినుండి పిలిచితివి అబ్రామును
ఆశీర్వదించితివి అబ్రహాముగా మార్చితివి (2)
||నీ చేతిలో||

అల యాకోబును నీవు పిలిచితివి ఆనాడు
ఆశీర్వదించితివి ఇశ్రాయేలుగా మార్చితివి (2)
||నీ చేతిలో||

హింసకుడు దూషకుడు హానికరుడైన
సౌలును విరిచితివి పౌలుగా మార్చితివి (2)
||నీ చేతిలో||


`
  const englishLyrics = `Nee Chethilo Rottenu Nenayya
Viruvu Yesayyaa (2)
Viruvu Yesayyaa
Aasheervadinchu Yesayyaa (2)
||Nee Chethilo||

Thandri Intinundi Pilichithivi Abraamunu
Aasheervadinchithivi
Abrahaamuga Maarchithivi (2)
||Nee Chethilo||

Ala Yaakobunu Neevu Pilichithivi Aanaadu
Aasheervadinchithivi
Ishraayeluga Maarchithivi (2)
||Nee Chethilo||

Himsakudu Dooshakudu Haanikarudaina
Soulunu Virichithivi
Pouluga Maarchithivi (2)
||Nee Chethilo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Chethilo Rottenu Nenayya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Chethilo Rottenu Nenayya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
