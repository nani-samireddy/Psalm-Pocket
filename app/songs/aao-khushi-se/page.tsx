import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aao Khushi Se."
}

export default function SongPage() {
  const teluguTitle = "ఆవో ఖుషీ సే"
  const englishTitle = "Aao Khushi Se."
  const teluguLyrics = `ఆవో ఖుషీ సే హమ్ సబ్ గాయే – ఏక్ మధుర్థం గీత్
ప్రభు యేషు నే జనమ్ లియా – ఝుమ్ ఉఠా సంగీత్
ధర్తీ గాయే అంబర్ గాయే – ప్రభు ఈషూ కే గీత్
పాప్ మిఠానే ప్రేమ్ బడానే – ఆయా మన్ కా మీట్
హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా
స స ని ద ప – గ ప ద ని గ ప ద (2)
గ ప గ స ని ని స
స గ ప ని స స – స గ ప ని స స
స గ ప ని స స స స స స
శాంతి కా ఏక్ తారా ఆయా
శుభ్ సందేశ ఉస్ నే లాయా
బేతలెహెమ్ కీ పునీత్ ఘర్ పర్
ఈషూ ఆయా ఈషూ ఆయా
మా మరియా కే గోద్ మే సారే
విశ్వ కా పాలన్ హారా ఆయా
దేఖ్ గడరియే…
దేఖ్ గడరియే నాచ్ ఉఁటే సబ్ – ఈషూ ఆయా ఈషూ ఆయా
ఈషూ ఆయా ఈషూ ఆయా – (2)
స్వర్గ్ సే ఉత్ రా గోశాలే మే – విశ్వ హువా సుర్బీత్
ప్రభు ఈషూ కే రూప్ మే జన్మ – జీవన్ కా సంగీత్
ధర్తీ గాయే అంబర్ గాయే – ప్రభు యేషు కే గీత్
పాప్ మిఠానే ప్రేమ్ బడానే – ఆయా మన్ కా మీట్
హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా
స స ని ద ప – గ ప ద ని గ ప ద (2)
గ ప గ స ని ని స
స గ ప ని స స – స గ ప ని స స
స గ ప ని స స స స స స
జబ్ జబ్ విశ్వ మే ఝులుమ్ బడా థా
తబ్ తబ్ ఈషూ నే జనమ్ లియా హై
దుఖియో కా హర్ దుఖ్ హర్నే కో
ఈషూ ఆయా ఈషూ ఆయా
సత్య అహింస ఔర్ ధరమ్ హిత్
ప్రాణో కా బలిదాన్ కియా హై
మానవతా కా…
మానవతా కా జ్యోతి జలాకర్ – హమ్ కో యే వర్దాన్ దియా
హమ్ కో యే వర్దాన్ దియా – (2)
దానవతా కో చోడో అబ్ తో – కర్లో సబ్ సే ప్రీత్
ప్రభు ఈషూ కే రాహే పే చల్ కే – బన్ జావో జగ్జీత్
ధర్తీ గాయే అంబర్ గాయే – ప్రభు ఈషూ కే గీత్
పాప్ మిఠానే ప్రేమ్ బడానే – ఆయా మన్ కా మీట్
హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా హాల్లేలూయా
స స ని ద ప – గ ప ద ని గ ప ద (2)
గ ప గ స ని ని స
స గ ప ని స స – స గ ప ని స స
స గ ప ని స స స స స స

`
  const englishLyrics = `Aao Khushi Se Hum Sab Gaaye – Ek Madhurtham Geeth
Prabhu Yeshu Ne Janam Liyaa – Jhum Utaa Sangeeth
Dharthi Gaaye Ambar Gaaye – Prabhu Yeshu Ke Geeth
Paap Mitaane Prem Badaane – Aayaa Man Kaa Meet
Haallelujah Haallelujah Haallelujah Haallelujah
Sa Sa Ni Da Pa – Ga Pa Da Ni Ga Pa Da (2)
Ga Pa Ga Sa Ni Ni Sa
Sa Ga Pa Ni Sa Sa – Sa Ga Pa Ni Sa Sa
Sa Ga Pa Ni Sa Sa Sa Sa Sa Sa
Shaanthi Ka Ek Thaara Aayaa
Shubh Sandesha Usne Laayaa
Bethalehem Ki Puneeth Ghar Par
Yeshu Aayaa Yeshu Aayaa
Maa Mariyaa Ke Godh Me Saare
Vishwa Kaa Paalan Haaraa Aayaa
Dekh Gadariye…
Dekh Gadariye Naach Ute Sab – Yeshu Aayaa Yeshu Aayaa
Yeshu Aayaa Yeshu Aayaa – (2)
Swarg Se Uthraa Goshaale Me – Vishwa Huaa Surbeeth
Prabhu Yeshu Ke Roop Me Janma – Jeevan Kaa Sangeeth
Dharthi Gaaye Ambar Gaaye – Prabhu Yeshu Ke Geeth
Paap Mitaane Prem Badaane – Aayaa Man Kaa Meet
Haallelujah Haallelujah Haallelujah Haallelujah
Sa Sa Ni Da Pa – Ga Pa Da Ni Ga Pa Da (2)
Ga Pa Ga Sa Ni Ni Sa
Sa Ga Pa Ni Sa Sa – Sa Ga Pa Ni Sa Sa
Sa Ga Pa Ni Sa Sa Sa Sa Sa Sa
Jab Jab Vishwa Me Jhulum Badaa Thaa
Thab Thab Yeshu Ne Janam Liyaa Hai
Dukhiyo Kaa Har Dukh Harne Ko
Yeshu Aaayaa Yeshu Aayaa
Sathya Ahimsa Aur Dharam Hith
Praano Kaa Balidaan Kiyaa Hai
Manavathaa Ka…
Maanavathaa Ka Jyothi Jalaakar – Hum Ko Ye Vardaan Diyaa
Hum Ko Ye Vardaan Diyaa – (2)
Daanavathaa Ko Chodo Ab Tho – Karlo Sab Se Preeth
Prabhu Yeshu Ke Raahe Pe Chal Ke – Ban Jaao Jagjeeth
Dharthi Gaaye Ambar Gaaye – Prabhu Yeshu Ke Geeth
Paap Mitaane Prem Badaane – Aayaa Man Kaa Meet
Haallelujah Haallelujah Haallelujah Haallelujah
Sa Sa Ni Da Pa – Ga Pa Da Ni Ga Pa Da (2)
Ga Pa Ga Sa Ni Ni Sa
Sa Ga Pa Ni Sa Sa – Sa Ga Pa Ni Sa Sa
Sa Ga Pa Ni Sa Sa Sa Sa Sa Sa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aao Khushi Se."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aao Khushi Se."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
