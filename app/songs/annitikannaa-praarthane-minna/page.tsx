import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Annitikannaa Praarthane Minna."
}

export default function SongPage() {
  const teluguTitle = "అన్నిటి కన్నా ప్రార్థనే మిన్న"
  const englishTitle = "Annitikannaa Praarthane Minna."
  const teluguLyrics = `అన్నిటి కన్నా ప్రార్థనే మిన్న
అన్న బైబిల్ మాట ఉన్నదా జ్ఞాపకం
ఉన్నదా జ్ఞాపకం
||అన్నిటి||

శోధనలోనికి మీరు జారిపడకుండాలంటే (2)
మెండుగా ప్రార్థన ఉండాలి గుండెలో (2)
||అన్నిటి||

శాంతి లోపల మీకు సుఖము లోకములోన (2)
కలిగి బ్రతకాలంటే కావాలి ప్రార్థన (2)
||అన్నిటి||


`
  const englishLyrics = `Anniti Kannaa Praarthane Minna
Anna Bible Maata Unnadaa Gnaapakam
Unnadaa Gnaapakam
||Anniti||

Shodhanaloniki Meeru Jaaripadakundaalante (2)
Mendugaa Praarthana Undaali Gundelo (2)
||Anniti||

Shaanthi Lopala Meeku Sukhamu Lokamulona (2)
Kaligi Brathakaalante Kaavaali Praarthana (2)
||Anniti||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Annitikannaa Praarthane Minna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Annitikannaa Praarthane Minna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
