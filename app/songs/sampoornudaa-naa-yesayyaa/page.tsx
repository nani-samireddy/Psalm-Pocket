import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sampoornudaa Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "సంపూర్ణుడా నా యేసయ్యా"
  const englishTitle = "Sampoornudaa Naa Yesayyaa."
  const teluguLyrics = `సంపూర్ణుడా నా యేసయ్యా
సర్వ పరిపూర్ణత కలిగిన దేవా (2)
నా యందు పరిపూర్ణత కోరితివే (2)
నీ జీవ వాక్యమును నాకిచ్చితివే (2)
||సంపూర్ణుడా||

ఉపదేశించుటకు నను ఖండించుటకు
నీ జీవ వాక్యమును నాకిచ్చితివే (2)
నీతి యందు శిక్షణ చేయుటకు
తప్పులను దిద్ది నను సరిచేయుటకు (2)
నీ జీవ వాక్యమును నాకిచ్చితివే (2)
||సంపూర్ణుడా||

ప్రభుని యాత్రలో నే కొనసాగుటకు
నీ జీవ వాక్యమును నాకిచ్చితివే (2)
నీదు రాకడలో నీవలె ఉండాలని
మహిమ శరీరము నే పొందాలని (2)
నీ జీవ వాక్యమును నాకిచ్చితివే (2)
||సంపూర్ణుడా||


`
  const englishLyrics = `Sampoornudaa Naa Yesayyaa
Sarva Paripoornatha Kaligina Devaa (2)
Naa Yandu Paripoornatha Korithive (2)
Nee Jeeva Vaakyamunu Naakichchithive (2)
||Sampoornudaa||

Upadeshinchutaku Nanu Khandinchutaku
Nee Jeeva Vaakyamunu Naakichchithive (2)
Neethi Yandu Shikshana Cheyutaku
Thappulanu Diddi Nanu Saricheyutaku (2)
Nee Jeeva Vaakyamunu Naakichchithive (2)
||Sampoornudaa||

Prabhuni Yaathralo Ne Konasaagutaku
Nee Jeeva Vaakyamunu Naakichchithive (2)
Needu Raakadalo Neevale Undaalani
Mahima Shareeramu Ne Pondaalani (2)
Nee Jeeva Vaakyamunu Naakichchithive (2)
||Sampoornudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sampoornudaa Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sampoornudaa Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
