import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Puvvu Virisi Raalinaa."
}

export default function SongPage() {
  const teluguTitle = "పువ్వు విరిసి రాలినా"
  const englishTitle = "Puvvu Virisi Raalinaa."
  const teluguLyrics = `పువ్వు విరిసి రాలినా
పరిమళంబు మిగులును (2)
జీవ నీవే తెలుసుకో
నీ జీవితం ఏపాటిదో
||పువ్వు||

ధరలో కలిమి లేములు
దరి చేరగానే కరగిపోవును (2)
దూరపర్చుమా లౌకికం
చేరు యేసును శీఘ్రమే
||పువ్వు||

పుడమిలో ఫలియించుమా
ఫలమిచ్చు ద్రాక్షా వల్లిలా (2)
నేల రాలిన పువ్వులా
తేలిపోకుమా గాలిలోన
||పువ్వు||

భువిలో బ్రతుకుట కన్నను
భగవంత సన్నిధి పెన్నిధి (2)
భారమనక పిలువవే
కోరుకో నువ్వు క్రైస్తవా
||పువ్వు||


`
  const englishLyrics = `Puvvu Virisi Raalinaa
Parimalambu Migulunu (2)
Jeeva Neeve Thelusuko
Nee Jeevitham Epaatido
||Puvvu||

Dharalo Kalimi Lemulu
Dari Cheragaane Karagipovunu (2)
Dooraparchumaa Loukikam
Cheru Yesunu Sheeghrame
||Puvvu||

Pudamilo Phaliyinchumaa
Phalamichchu Draakshaa Vallilaa (2)
Nela Raalina Puvvulaa
Thelipokumaa Gaalilona
||Puvvu||

Bhuvilo Brathukuta Kannanu
Bhagavantha Sannidhi Pennidhi (2)
Bhaaramanaka Piluvave
Koruko Nuvvu Kraisthavaa
||Puvvu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Puvvu Virisi Raalinaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Puvvu Virisi Raalinaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
