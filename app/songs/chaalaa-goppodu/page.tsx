import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chaalaa Goppodu."
}

export default function SongPage() {
  const teluguTitle = "చాలా గొప్పోడు"
  const englishTitle = "Chaalaa Goppodu."
  const teluguLyrics = `చాలా గొప్పోడు – చాలా చాలా గొప్పోడు
నేను నమ్మిన నా యేసుడు
చాలా గొప్పోడు – చాలా చాలా గొప్పోడు
నాకు దొరికిన నా యేసుడు (2)
మాటలలో చెప్పలేనంత
చేతలలో చూపలేనంత (2)
చాలా చాలా చాలా చాలా – చాలా గొప్పోడు
చాలా చాలా చాలా చాలా – చాలా మంచోడు (2)
||చాలా||

నా పాప శిక్షను తాను మోసెను
నా కొరకు కలువారిలో త్యాగమాయెను (2)
తన ప్రేమ వర్ణనాతీతం
తన జాలి వర్ణనాతీతం (2)
||మాటలలో||

యేసయ్యకు సాటి ఎవ్వరు లేరు
జగమంతా వెదకినా కానరారులే (2)
తన ప్రేమ వర్ణనాతీతం
తన జాలి వర్ణనాతీతం (2)
||మాటలలో||

ఈలాంటి ప్రేమ ఎక్కడ లేదు
వింతైన ప్రేమ అంతు చిక్కదు (2)
కలువరిలో చూపిన ప్రేమ
శాపమునే బాపిన ప్రేమ (2)
||మాటలలో||


`
  const englishLyrics = `Chaalaa Goppodu – Chaalaa Chaalaa Goppodu
Nenu Nammina Naa Yesudu
Chaalaa Goppodu – Chaalaa Chaalaa Goppodu
Naaku Dorikina Naa Yesudu (2)
Maatalalo Cheppalenantha
Chethalalo Choopalenantha (2)
Chaalaa Chaalaa Chaalaa Chaalaa – Chaalaa Goppodu
Chaalaa Chaalaa Chaalaa Chaalaa – Chaalaa Manchodu (2)
||Chaalaa||

Naa Paapa Shikshanu Thaanu Mosenu
Naa Koraku Kaluvarilo Thyaagamaayenu (2)
Thana Prema Varnanaatheetham
Thana Jaali Varnanaatheetham (2)
||Maatalalo||

Yesayyaku Saati Evvaru Leru
Jagamanthaa Vedakinaa Kaanaraarule (2)
Thana Prema Varnanaatheetham
Thana Jaali Varnanaatheetham (2)
||Maatalalo||

Eelaanti Prema Ekkada Ledu
Vinthaina Prema Anthu Chikkadu (2)
Kaluvarilo Choopina Prema
Shaapamune Baapina Prema (2)
||Maatalalo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chaalaa Goppodu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chaalaa Goppodu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
