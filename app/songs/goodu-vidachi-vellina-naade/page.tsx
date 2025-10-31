import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Goodu Vidachi Vellina Naade."
}

export default function SongPage() {
  const teluguTitle = "గూడు విడచి వెళ్లిన నాడే"
  const englishTitle = "Goodu Vidachi Vellina Naade."
  const teluguLyrics = `గూడు విడచి వెళ్లిన నాడే
చేరెదనా ఇంటికి
పాడెదన్ జయగీతమే
నాకై శ్రమలు పొందిన యేసుకై
నిందలు పోవును బాధలు తీరును
ప్రాణప్రియతో ఎత్తబడగా
పావురము వలెనే ఎగురుచు
రూపాంతరము పొందెదనే
బంధువు మిత్రులంతా నన్ను విడచినను
ఏకమై కూడి రేగినను
చేయి పట్టిన నాధుడే నన్ను
తన చెంత చేర్చుకొనును
లోకము నాకు వద్దు లోకపు ఆశలు వద్దు
నడిచెద యేసుని అడుగులో
నాకున్న సమస్తమును నీకై
అర్పించెదను యేసువా

`
  const englishLyrics = `Goodu Vidachi Vellina Naade
Cheredhanaa Intiki
Paadedhan Jayageethame
Naakai Shramalu Pondhina Yesukai
Nindhalu Povunu Baadhalu Theerunu
Praanapriyatho Etthabadagaa
Paavuramu Valene Eguruchu
Roopaantharamu Pondhedhane
Bandhuvu Mithrulanthaa Nannu Vidachinanu
Ekamai Koodi Reginanu
Cheyi Pattina Naadhude Nannu
Thana Chentha Cherchukonunu
Lokamu Naaku Vaddu Lokapu Aashalu Vaddu
Nadichedha Yesuni Adugulo
Naakunna Samasthamunu Neekai
Arpinchedhanu Yesuvaa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Goodu Vidachi Vellina Naade."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Goodu Vidachi Vellina Naade."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
