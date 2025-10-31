import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Neethi Neeve."
}

export default function SongPage() {
  const teluguTitle = "నా నీతి నీవే"
  const englishTitle = "Naa Neethi Neeve."
  const teluguLyrics = `నా నీతి నీవే నా ఖ్యాతి నీవే
నా దైవమా యేసయ్యా
నా క్రియలు కాదు నీ కృపయే దేవా
నా ప్రాణమా యేసయ్యా
నదులంత తైలం విస్తార బలులు
నీకిచ్చినా చాలవయ్యా
నీ జీవితాన్నే నాకిచ్చినావు
నీకే నా జీవమయ్యా
హల్లెలూయ ఆమెన్ హల్లెలూయ (4)
||నా నీతి||

నా దీన స్థితిని గమనించి నీవు
దాసునిగ వచ్చావుగా
నా దోష శిక్ష భరియించి నీవు
నను నీలో దాచావుగా
ఏమంత ప్రేమ నా మీద నీకు
నీ ప్రాణమిచ్చావుగా
నీ రక్తమిచ్చి కొన్నావు నన్ను
యజమానుడవు నీవేగా
||హల్లెలూయ||


నా ప్రియులే నన్ను వెలివేసినప్పుడు
నీవు చేరదీసావుగా
నా ప్రక్క నిలిచి నను ధైర్యపరచి
కన్నీరు తుడిచావుగా
నేనున్న నీకు భయమేలనంటూ
ఓదార్పునిచ్చావుగా
చాలయ్య దేవ నీ కృపయే నాకు
బ్రతుకంతయు పండుగా
||హల్లెలూయ||


ఆ ఊభిలోనా నే చిక్కినప్పుడు
నీవు నన్ను చూసావుగా
నీ చేయి చాపి నను పైకి లేపి
నీ వాక్కునిచ్చావుగా
నా సంకటములు నా ఋణపు గిరులు
అన్నిటిని తీర్చావుగా
నీలోన నాకు నవ జీవమిచ్చి
నీ సాక్షిగా నిలిపావుగా
||హల్లెలూయ||


`
  const englishLyrics = `Naa Neethi Neeve Naa Khyaathi Neeve
Naa Daivamaa Yesayyaa
Naa Kriyalu Kaadu Nee Krupaye Devaa
Naa Praanamaa Yesayyaa
Nadulantha Thailam Visthaara Balulu
Neekichchinaa Chaalavayyaa
Nee Jeevithaanne Naakichchinnaavu
Neeke Naa Jeevamayyaa
Hallelooya Amen Hallelooya (4)
||Naa Neethi||

Naa Deena Sthithini Gamaninchi Neevu
Daasuniga Vachchaavugaa
Naa Dosha Shiksha Bhariyinchi Neevu
Nanu Neelo Daachaavugaa
Emantha Prema Naa Meeda Neeku
Nee Praanamichchaavugaa
Nee Rakthamichchi Konnaavu Nannu
Yajamaanudavu Neevegaa
||Hallelooya||

Naa Priyule Nannu Velivesinappudu
Neevu Cheradeesaavugaa
Naa Prakka Nilichi Nanu Dhairyaparchi
Kanneeru Thudichaavugaa
Nenunna Neeku Bhayamelanantoo
Odaarpunichchaavugaa
Chaalayya Deva Nee Krupaye Naaku
Brathukanthayoo Pandugaa
||Hallelooya||

Aa Oobhilonaa Ne Chikkinappudu
Neevu Nannu Choosaavugaa
Nee Cheyi Chaapi Nanu Paiki Lepi
Nee Vaakkunichchaavugaa
Naa Sankatamulu Naa Runapu Girulu
Annitini Theerchaavugaa
Neelona Naaku Nava Jeevamichchi
Nee Saakshiga Nilipaavugaa
||Hallelooya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Neethi Neeve."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Neethi Neeve."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
