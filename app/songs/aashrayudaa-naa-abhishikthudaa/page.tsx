import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aashrayudaa Naa Abhishikthudaa."
}

export default function SongPage() {
  const teluguTitle = "ఆశ్రయుడా నా అభిశక్తుడా"
  const englishTitle = "Aashrayudaa Naa Abhishikthudaa."
  const teluguLyrics = `ఆశ్రయుడా నా అభిశక్తుడా
నీ అభిష్టము చేత నను నడుపుచుండిన
అద్భుత నా నాయకా
యేసయ్య అద్భుత నా నాయకా
స్తోత్రములు నీకే స్తోత్రములు (2)
తేజోమయుడయిన ఆరాధ్యుడా (2)
నీ ఆలోచనలు అతి గంభీరములు
అవి ఎన్నటికీ క్షేమకరములే
మనోహరములే కృపాయుతమే (2)
శాంతి జలములే సీయోను త్రోవలు (2)
నీతి మార్గములో నన్ను నడుపుచుండగా
సూర్యుని వలె నే తేజరిల్లెదను
నీ రాజ్య మర్మములు ఎరిగిన వాడనై (2)
జీవించెదను నీ సముఖములో (2)
సువార్తకు నన్ను సాక్షిగా నిలిపితివి
ఆత్మల రక్షణ నా గురి చేసితివి
పరిశుద్ధతలో నే నడిచెదను (2)
భళా మంచి దాసుడనై నీ సేవలో (2)

`
  const englishLyrics = `Aashrayudaa Naa Abhishikthudaa
Nee Abheeshtamu Chetha Nanu Nadupuchundina
Adbhutha Naa Naayakaa
Yesayyaa Adbhutha Naa Naayakaa
Sthothramulu Neeke Sthothramulu (2)
Thejomayudaina Aaraadhyudaa (2)
Nee Aalochanalu Athi Ganbheeramulu
Avi Ennatikee Kshemakaramule
Manoharamule Krupaayuthame (2)
Shaanthi Jalamule Seeyonu Throvalu (2)
Neethi Maargamulo Nannu Nadupuchundagaa
Sooryuni Vale Ne Thejarilledanu
Nee Raajya Marmamulu Erigina Vaadanai (2)
Jeevinchedanu Nee Samukhamulo (2)
Suvaarthaku Nannu Saakshigaa Nilipithivi
Aathmala Rakshana Naa Guri Chesithivi
Parishuddhathalo Ne Nadichedanu (2)
Bhalaa Manchi Daasudanai Nee Sevalo (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aashrayudaa Naa Abhishikthudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aashrayudaa Naa Abhishikthudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
