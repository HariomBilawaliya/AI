import { useEffect, useRef, useState, type FormEvent } from 'react'

const paths = {
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21m-3 0h6"/></>,
  send: <path d="M12 19V5m-6 6 6-6 6 6"/>,
  sales: <path d="M4 5v15h16m-11-4v-4m5 4V8m5 8v-6"/>,
  trend: <path d="m3 17 6-6 4 4 7-8m-5 0h5v5"/>,
  news: <><rect x="5" y="4" width="15" height="16" rx="2"/><path d="M9 8h7m-7 4h7m-7 4h4"/></>,
  profit: <><circle cx="12" cy="12" r="8.5"/><path d="M9 8.5h6m-6 3h6m-5-3c4 0 4 5 0 5H9l5 3"/></>,
  arrow: <path d="M6 18 18 6M8 6h10v10"/>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  settings: <><path d="m10 3-.7 2.4-1.5.9-2.4-.6-2 3.4 1.7 1.8v2.2l-1.7 1.8 2 3.4 2.4-.6 1.5.9L10 21h4l.7-2.4 1.5-.9 2.4.6 2-3.4-1.7-1.8v-2.2l1.7-1.8-2-3.4-2.4.6-1.5-.9L14 3Z"/><circle cx="12" cy="12" r="2.7"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  stop: <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
}

function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}

function Spark({ small = false }: { small?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" className={small ? 'size-[21px]' : 'size-[50px]'}>
    <path fill={small ? 'white' : '#4285F4'} d="M21 5c2.4 10.1 6.9 14.6 17 17-10.1 2.4-14.6 6.9-17 17C18.6 28.9 14.1 24.4 4 22 14.1 19.6 18.6 15.1 21 5Z"/>
    <path fill={small ? 'white' : '#EA4335'} d="M38 3c.8 3.8 2.2 5.2 6 6-3.8.8-5.2 2.2-6 6-.8-3.8-2.2-5.2-6-6 3.8-.8 5.2-2.2 6-6Z"/>
    <path fill={small ? 'white' : '#34A853'} d="M39 28c1 4.5 2.5 6 7 7-4.5 1-6 2.5-7 7-1-4.5-2.5-6-7-7 4.5-1 6-2.5 7-7Z"/>
    <circle cx="10" cy="37" r="2.8" fill={small ? 'white' : '#FBBC05'}/>
  </svg>
}

function BusinessBackdrop() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_39%,#ffffff_13%,transparent_71%)]"/>
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="absolute top-0 left-1/2 hidden h-full w-full min-w-[1180px] -translate-x-1/2 lg:block">
      <defs>
        <linearGradient id="chart-wash" x2="0" y2="1"><stop stopColor="#4285F4" stopOpacity=".48"/><stop offset="1" stopColor="#4285F4" stopOpacity="0"/></linearGradient>
        <filter id="soften"><feGaussianBlur stdDeviation=".65"/></filter>
      </defs>
      <g filter="url(#soften)">
        <g opacity=".12" transform="translate(35 390) rotate(-9 115 68)">
          <rect width="235" height="145" rx="20" fill="white" stroke="#4285F4" strokeWidth="1.5"/>
          <path d="M21 103h193M21 76h193M21 49h193" stroke="#4285F4" strokeDasharray="3 5"/>
          <path d="M21 107 57 87 84 94 119 63 155 68 186 42 214 28v92H21Z" fill="url(#chart-wash)"/>
          <path d="m21 107 36-20 27 7 35-31 36 5 31-26 28-14" stroke="#4285F4" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M23 25h49m-49 9h29" stroke="#4285F4" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g opacity=".10" transform="translate(121 224) rotate(-9 68 33)">
          <rect width="137" height="72" rx="15" fill="white" stroke="#34A853" strokeWidth="1.5"/>
          <circle cx="25" cy="29" r="11" fill="#34A853"/>
          <path d="m20 31 4-5 3 2 4-5" stroke="white" strokeWidth="1.7" fill="none"/>
          <path d="M45 22h54m-54 27h36" stroke="#34A853" strokeWidth="3" strokeLinecap="round"/>
          <text x="45" y="42" fill="#276a38" fontSize="15" fontWeight="700">+12.8%</text>
        </g>
        <g opacity=".12" transform="translate(1190 232) rotate(10 102 77)">
          <rect width="206" height="151" rx="19" fill="white" stroke="#4285F4" strokeWidth="1.5"/>
          <path d="M19 117h166M19 86h166M19 55h166" stroke="#4285F4" strokeDasharray="3 5"/>
          <rect x="26" y="83" width="17" height="34" rx="4" fill="#4285F4"/>
          <rect x="54" y="70" width="17" height="47" rx="4" fill="#34A853"/>
          <rect x="82" y="79" width="17" height="38" rx="4" fill="#FBBC05"/>
          <rect x="110" y="52" width="17" height="65" rx="4" fill="#4285F4"/>
          <rect x="138" y="60" width="17" height="57" rx="4" fill="#EA4335"/>
          <rect x="166" y="43" width="17" height="74" rx="4" fill="#4285F4"/>
          <path d="M22 27h63m-63 10h36" stroke="#4285F4" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g opacity=".11" transform="translate(1194 462) rotate(8 78 40)">
          <rect width="156" height="82" rx="16" fill="white" stroke="#4285F4" strokeWidth="1.5"/>
          <circle cx="33" cy="40" r="17" stroke="#4285F4" strokeWidth="5" fill="none"/>
          <path d="M33 23a17 17 0 0 1 16 22" fill="none" stroke="#FBBC05" strokeWidth="5"/>
          <path d="M65 27h58m-58 27h40" stroke="#4285F4" strokeWidth="3" strokeLinecap="round"/>
          <text x="65" y="47" fill="#2259af" fontSize="15" fontWeight="700">₹48,250</text>
        </g>
        <g opacity=".11" fill="none" strokeWidth="2">
          <circle cx="94" cy="162" r="9" stroke="#4285F4"/><circle cx="1143" cy="174" r="8" stroke="#FBBC05"/>
          <circle cx="1156" cy="609" r="7" stroke="#4285F4"/><circle cx="312" cy="577" r="5" stroke="#34A853"/>
          <path d="M280 335v15m-7.5-7.5H288" stroke="#FBBC05"/><path d="M1343 600v15m-7.5-7.5h15" stroke="#34A853"/>
          <rect x="218" y="601" width="13" height="13" rx="3" transform="rotate(25 224 607)" stroke="#EA4335"/>
          <rect x="1326" y="165" width="11" height="11" rx="2" transform="rotate(25 1332 171)" stroke="#4285F4"/>
        </g>
      </g>
    </svg>
  </div>
}

const suggestions = [
  { title: 'आज की बिक्री का विश्लेषण', icon: 'sales', color: 'bg-[#eaf2ff] text-[#225cc4]', answer: 'आज की बिक्री को समझने के लिए कुल बिक्री, ऑर्डर की संख्या और प्रति ऑर्डर औसत बिक्री देखें। फिर इनकी तुलना पिछले कारोबारी दिन से करें।' },
  { title: 'बाजार के नए ट्रेंड', icon: 'trend', color: 'bg-[#e7f5ec] text-[#20723d]', answer: 'बाजार के रुझान पहचानने के लिए ग्राहक किन उत्पादों के बारे में पूछ रहे हैं, किनकी बिक्री बढ़ रही है और प्रतिस्पर्धी क्या पेश कर रहे हैं, इन तीन संकेतों को साथ देखें।' },
  { title: 'व्यापार की खबरें', icon: 'news', color: 'bg-[#fff5db] text-[#855602]', answer: 'इस डेमो में लाइव खबरें उपलब्ध नहीं हैं। अपने क्षेत्र की खबरें देखते समय कीमतों, नई नीतियों और आपूर्ति में बदलाव पर ध्यान दें।' },
  { title: 'मुनाफे की जानकारी', icon: 'profit', color: 'bg-[#fcece9] text-[#b33c30]', answer: 'शुद्ध मुनाफा निकालने के लिए कुल बिक्री में से माल की लागत, संचालन खर्च और कर घटाएँ। मुनाफे का प्रतिशत जानने के लिए शुद्ध मुनाफे को कुल बिक्री से भाग देकर 100 से गुणा करें।' },
] as const

type VoiceCapture = {
  lang: string
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((event: { error: string }) => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

export default function App() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<{ question: string; answer: string } | null>(null)
  const [listening, setListening] = useState(false)
  const [voiceNote, setVoiceNote] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [panel, setPanel] = useState<'settings' | 'profile' | null>(null)
  const capture = useRef<VoiceCapture | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => () => capture.current?.abort(), [])

  function openPanel(next: 'settings' | 'profile') {
    setPanel(next)
    dialog.current?.showModal()
  }

  function stopVoice() {
    capture.current?.stop()
    setListening(false)
    setVoiceNote('')
  }

  function toggleVoice() {
    if (listening) return stopVoice()
    setVoiceNote('')
    setListening(true)
    const browser = window as Window & { SpeechRecognition?: new () => VoiceCapture; webkitSpeechRecognition?: new () => VoiceCapture }
    const Recognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition
    if (!Recognition) {
      setVoiceNote('वॉइस इनपुट इस ब्राउज़र में उपलब्ध नहीं है। आप अपना सवाल टाइप कर सकते हैं।')
      return
    }
    const speech = new Recognition()
    speech.lang = 'hi-IN'
    speech.interimResults = true
    speech.onresult = ({ results }) => setQuery(Array.from(results, (item) => item[0].transcript).join(' '))
    speech.onend = () => {
      if (capture.current !== speech) return
      capture.current = null
      setListening(false)
    }
    speech.onerror = ({ error }) => {
      if (capture.current !== speech) return
      setListening(false)
      if (error !== 'aborted') setVoiceNote(error === 'not-allowed' ? 'माइक्रोफ़ोन की अनुमति दें या अपना सवाल टाइप करें।' : 'आवाज़ नहीं मिल सकी। फिर कोशिश करें या अपना सवाल टाइप करें।')
    }
    capture.current = speech
    try {
      speech.start()
    } catch {
      capture.current = null
      setListening(false)
      setVoiceNote('माइक्रोफ़ोन शुरू नहीं हो सका। आप अपना सवाल टाइप कर सकते हैं।')
    }
  }

  function search(question: string, answer?: string) {
    const value = question.trim()
    if (!value) {
      input.current?.focus()
      return
    }
    stopVoice()
    setQuery(value)
    setResult({
      question: value,
      answer: answer ?? suggestions.find((item) => item.title === value)?.answer ?? 'इस डेमो में लाइव व्यापार डेटा या AI जवाब उपलब्ध नहीं हैं। उदाहरण देखने के लिए नीचे दिए गए किसी सुझाव को चुनें।',
    })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    search(query)
  }

  function reset() {
    stopVoice()
    setQuery('')
    setResult(null)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="z-10 flex min-h-[74px] items-center justify-between gap-3 border-b border-[#e9edf4] bg-white px-4 sm:px-10 lg:px-12">
        <button type="button" onClick={reset} lang="en" aria-label="Vyapar AI home" className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl">
          <span className="grid size-[35px] place-items-center rounded-[11px] bg-[#336fdc] shadow-[0_3px_8px_#4285f438]"><Spark small /></span>
          <span className="text-[19px] font-bold tracking-[-0.055em] text-[#192437]">Vyapar <span className="text-[#2763cc]">AI</span></span>
        </button>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button type="button" onClick={() => openPanel('settings')} aria-label="सेटिंग्स" aria-haspopup="dialog" className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#e6ebf3] bg-white text-[#536178] hover:bg-[#eef4ff]"><Icon name="settings" /></button>
          <button type="button" onClick={() => openPanel('profile')} aria-label="प्रोफ़ाइल" aria-haspopup="dialog" className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#dbe8ff] bg-[#e8f1ff] text-[15px] font-semibold text-[#285ab3] hover:bg-[#dbeaff]"><span lang="en">A</span></button>
        </div>
      </header>

      <main className="relative isolate flex flex-1 flex-col items-center px-4 pb-14 pt-14 sm:px-8 sm:pb-[76px] sm:pt-[clamp(76px,12vh,114px)]">
        <BusinessBackdrop />
        <div className="relative z-[1] flex w-full max-w-[788px] flex-col items-center">
          <div className="grid size-[72px] place-items-center rounded-[22px] border border-[#e8eef9] bg-white shadow-[0_6px_24px_#3970ca16,0_2px_4px_#3b61a408] sm:size-[80px] sm:rounded-[24px]"><Spark /></div>
          <div className="mt-[22px] inline-flex items-center gap-2 rounded-full border border-[#dfeaff] bg-[#edf4ff] px-3.5 pt-[5px] pb-[3px] font-hindi text-[14px] font-semibold text-[#285cb5]"><span className="mb-0.5 size-1.5 rounded-full bg-[#4285F4]"/>AI बिज़नेस सर्च</div>
          <h1 className="mt-5 text-center font-hindi text-[clamp(29px,7.4vw,54px)] leading-[1.28] font-bold tracking-[-0.045em] text-[#182236] sm:mt-[22px]">आज क्या बिक्री हो रही है?</h1>
          <p className="mt-2 text-center font-hindi text-[16px] leading-7 text-[#57647a] sm:text-[18px]">आज के व्यापार की जानकारी बताइए।</p>

          <div className="mt-7 w-full max-w-[730px] sm:mt-8">
            <form onSubmit={submit} role="search" className="flex min-h-[66px] w-full items-center gap-2 rounded-[22px] border border-[#dce4f0] bg-white py-2 pr-2 pl-3.5 shadow-[0_8px_25px_#294a8110,0_2px_6px_#294a810a] transition-colors hover:border-[#4285F4] focus-within:border-[#4285F4] sm:min-h-[74px] sm:gap-3.5 sm:rounded-[25px] sm:pr-3 sm:pl-5">
              <Icon name="search" className="size-[22px] shrink-0 text-[#5e7190] sm:size-6"/>
              <input ref={input} value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => { if (listening) stopVoice() }} aria-label="आज क्या जानना चाहते हैं?" placeholder={listening ? 'सुन रहा हूँ...' : 'आज क्या जानना चाहते हैं?'} className="min-h-11 min-w-0 flex-1 rounded-md bg-transparent pt-1 font-hindi text-[15px] text-[#182236] placeholder:text-[#5e6e86] focus-visible:outline-[#4285F4] focus-visible:outline-offset-0 sm:text-[17px]"/>
              <button type="button" aria-label={listening ? 'माइक्रोफ़ोन बंद करें' : 'माइक्रोफ़ोन चालू करें'} aria-pressed={listening} onClick={toggleVoice} className={`relative isolate grid size-11 shrink-0 cursor-pointer place-items-center rounded-full ${listening ? 'bg-[#e2eeff] text-[#205cc2]' : 'text-[#50637f] hover:bg-[#edf4ff] hover:text-[#205cc2]'}`}>
                {listening && <span className="absolute inset-1 -z-10 animate-ping rounded-full bg-[#4285F4]/25 motion-reduce:animate-none"/>}
                <Icon name={listening ? 'stop' : 'mic'} className="size-[21px]"/>
              </button>
              <span aria-hidden="true" className="hidden h-6 w-px bg-[#e7ebf2] sm:block"/>
              <button type="submit" aria-label="खोजें" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-[14px] bg-[#2864ce] text-white shadow-[0_3px_8px_#2864ce36] hover:bg-[#204fa6] sm:size-12"><Icon name="send" className="size-[22px]"/></button>
            </form>
            <div aria-live="polite">
              {listening && <p className="mt-3 flex items-center justify-center gap-2 font-hindi text-sm font-semibold text-[#245bb7]"><span className="size-2 animate-pulse rounded-full bg-[#4285F4]"/>सुन रहा हूँ...</p>}
              {voiceNote && <p className="mt-2 text-center font-hindi text-sm text-[#57647a]">{voiceNote}</p>}
            </div>
          </div>

          {result && <section aria-label="खोज परिणाम" aria-live="polite" className="relative mt-5 w-full max-w-[730px] rounded-[20px] border border-[#dce7f8] bg-white p-5 pr-14 font-hindi shadow-sm">
            <span className="text-sm font-semibold text-[#285cb5]">डेमो जवाब</span>
            <h2 className="mt-2 text-lg font-bold">{result.question}</h2>
            <p className="mt-1 text-[15px] leading-7 text-[#536178]">{result.answer}</p>
            <button type="button" aria-label="जवाब बंद करें" onClick={() => { setResult(null); input.current?.focus() }} className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full text-[#536178] hover:bg-[#edf4ff]"><Icon name="close"/></button>
          </section>}

          {showSuggestions && <section aria-labelledby="suggestions-heading" className="mt-9 w-full sm:mt-[43px]">
            <h2 id="suggestions-heading" className="mb-4 flex items-center justify-center gap-2.5 text-center font-hindi text-sm font-medium text-[#516079]">
              <span className="h-px w-6 bg-[#dfe6f2]" aria-hidden="true"/>कुछ सुझाव<span className="h-px w-6 bg-[#dfe6f2]" aria-hidden="true"/>
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
              {suggestions.map((item) => (
                <button key={item.icon} type="button" onClick={() => search(item.title, item.answer)} className="group flex min-h-[106px] min-w-0 cursor-pointer flex-col items-start justify-between gap-3 rounded-[17px] border border-[#e5eaf3] bg-white p-3 text-left shadow-[0_3px_10px_#253c6307] transition-colors hover:border-[#a3c3f9] hover:bg-[#fbfdff] sm:min-h-[111px] sm:p-3.5">
                  <span className="flex w-full items-start justify-between gap-2">
                    <span className={`grid size-9 place-items-center rounded-[10px] ${item.color}`}><Icon name={item.icon}/></span>
                    <Icon name="arrow" className="mt-0.5 size-[15px] text-[#697a94] group-hover:text-[#2563c5]"/>
                  </span>
                  <span className="font-hindi text-[14px] leading-[1.4] font-semibold text-[#25334b]">{item.title}</span>
                </button>
              ))}
            </div>
          </section>}
        </div>
      </main>

      <footer className="flex min-h-[65px] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#e9edf4] bg-white/75 px-4 py-3 font-hindi text-sm text-[#536178] sm:px-10 lg:px-12">
        <div className="flex items-center gap-2"><span className="mb-0.5 size-[7px] shrink-0 rounded-full bg-[#34A853]"/>आपका AI व्यापार सहायक</div>
        <div className="flex items-center gap-2"><Icon name="globe" className="mb-0.5 size-[17px]"/>हिंदी</div>
      </footer>

      <dialog ref={dialog} onClose={() => setPanel(null)} aria-labelledby="panel-title" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-3xl border border-[#e5eaf3] bg-white p-6 font-hindi text-[#182236] shadow-xl backdrop:bg-[#172339]/30">
        <div className="flex items-center justify-between gap-4">
          <h2 id="panel-title" className="text-xl font-bold">{panel === 'settings' ? 'सेटिंग्स' : 'प्रोफ़ाइल'}</h2>
          <button type="button" aria-label="बंद करें" autoFocus onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full text-[#536178] hover:bg-[#edf4ff]"><Icon name="close"/></button>
        </div>
        {panel === 'settings' ? (
          <label className="mt-3 flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#f3f7ff] px-3 text-[15px]">
            होमपेज पर सुझाव दिखाएँ
            <input type="checkbox" checked={showSuggestions} onChange={(event) => setShowSuggestions(event.target.checked)} className="size-5 accent-[#2864ce]"/>
          </label>
        ) : <p className="mt-3 text-[15px] leading-7 text-[#536178]">आप अतिथि के रूप में यह डेमो इस्तेमाल कर रहे हैं। आपकी खोजें सेव नहीं होतीं।</p>}
      </dialog>
    </div>
  )
}
