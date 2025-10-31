import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Entho Vintha."
}

export default function SongPage() {
  const teluguTitle = "ఎంతో వింత"
  const englishTitle = "Entho Vintha."
  const teluguLyrics = `ఎంతో వింత యెంతో చింత
యేసునాధు మరణ మంత (2)
పంతము తో జేసి రంత
సొంత ప్రజలు స్వామి నంత (2)
||ఎంతో||

పట్టి కట్టి నెట్టి కొట్టి
తిట్టి రేసు నాధు నకటా (2)
అట్టి శ్రమల నొంది పలుక
డాయె యేసు స్వామి నాడు (2)
||ఎంతో||

మొయ్యలేని మ్రాను నొకటి
మోపి రేసు వీపు పైని (2)
మొయ్యలేక మ్రాని తోడ
మూర్చబోయే నేసు తండ్రి (2)
||ఎంతో||

కొయ్యపై నేసయ్యన్ బెట్టి
కాలు సేతులలో జీలల్ (2)
కఠిను లంత గూడి కొట్టిరి
ఘోరముగ క్రీస్తేసున్ బట్టి (2)
||ఎంతో||

దాహము గొన చేదు చిరక
ద్రావ నిడిరి ద్రోహు లకటా (2)
ధాత్రి ప్రజల బాధ కోర్చి
ధన్యుడా దివి కేగె నహహా (2)
||ఎంతో||

బల్లెముతో బ్రక్కన్ బొడవన్
పారే నీరు రక్త మహహా (2)
ఏరై పారే యేసు రక్త
మెల్ల ప్రజల కెలమి నొసగు (2)
||ఎంతో| ||


`
  const englishLyrics = `Entho Vintha Yentho Chintha
Yesunaadhu Marana Mantha (2)
Panthamu Tho Jesi Rantha
Sontha Prajalu Swaami Nantha (2)
||Entho||

Patti Katti Netti Kotti
Thitti Resu Naadhu Nakataa (2)
Atti Shramala Nondi Paluka
Daaye Yesu Swaami Naadu (2)
||Entho||

Moyyaleni Mraanu Nokati
Mopi Resu Veepu Paini (2)
Moyyaleka Mraani Thoda
Moorchaboye Nesu Thandri (2)
||Entho||

Koyyapai Nesayyan Betti
Kaalu Sethulalo Jeelal (2)
Katinu Lantha Goodi Kottiri
Ghoramuga Kreesthesun Batti (2)
||Entho||

Daahamu Gona Chedu Chiraka
Draava Nidiri Drohu Lakataa (2)
Dhaathri Prajala Baadha Korchi
Dhanyudaa Divi Kege Nahahaa (2)
||Entho||

Ballemutho Brakkan Bodavan
Paare Neeru Raktha Mahahaa (2)
Erai Paare Yesu Raktha
Mella Prajala Kelami Nosagu (2)
||Entho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Entho Vintha."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Entho Vintha."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
