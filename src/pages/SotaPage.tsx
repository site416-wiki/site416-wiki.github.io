import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import { usePageFlip } from '../components/DiagonalTransition';

const NOTCH_CLIP =
  'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)';
const NOTCH_INNER_CLIP =
  'polygon(9.5px 0, calc(100% - 9.5px) 0, 100% 9.5px, 100% calc(100% - 9.5px), calc(100% - 9.5px) 100%, 9.5px 100%, 0 calc(100% - 9.5px), 0 9.5px)';

const CHRONICLE_TABS = [
  {
    id: '1288',
    rune: 'ᚲ',
    label: '1288 AD',
    title: 'The Mountain Cove Shrine',
    paragraphs: [
      'In the late 1200s, centuries after the globally recognised age of Norse settlers at their highest prowess, there was a native village in the coastal boundaries of Denmark. The locals within the village were quaint and quiet, with no remembrance of the days of old. However, certain members sought more than simple, unruly village life.',
      'A member of the village, [NAME EXPUNGED], treks through a mountain trail near the village, attempting to scavenge for food during the harsh winter. While walking, they find a cove in the outer reaches of the mountains, bound by icicles and walls of stone, with only a narrow opening to enter through.',
      'Within is a shrine, similar to many found in the initial excavations made for the construction of village structures. However, the shrine contained an extensive cornerstone with multiple runic carvings. The villager, interested in runic literature, attempts to decipher it; a poem in Old Norse is displayed. The sounds are made of grunts and unusual patterns that the villager fails to understand, but manages to speak.',
      'The walls rumble, the eaves shatter, and the shrine burns with a black flame. Two ravens emerge from the fires. At a moment’s notice, the villager is consumed by the falling debris, unmoving. After days, the other villagers find no sign of their return, and give up any search.',
    ],
  },
  {
    id: '1300',
    rune: 'ᚹ',
    label: '1300 AD',
    title: 'The Cloaked Stranger, Thought & Memory',
    paragraphs: [
      'Years pass; villagers old die and village young enter adulthood, settling with their families and working hard to provide in another harsh winter. The events that transpired twelve years prior are not remembered. In the days to come, storms begin brewing and the villagers’ lives become even more difficult. Crops wither and shelters are weathered from relentless wind and hail. One such day, near the eve of winter, a cloaked man arrives from the village gates facing the mountainsides.',
      'He bears a staff and a single eye. His beard is shrivelled and grey, his cloak a black mist.',
      'He enters the village and requests food and drink. The villagers, although facing struggles, were not unkind, and gave the old man a portion of their rations. Throughout the days afterward, the cloaked man stayed with the villagers, speaking stories to the youths and advising the elders. They gave up work and schooling to attenuate themselves to his tales: poems of battles, creatures of old, nations conquered, and the Norse old gods, the Æsir and the Vanir, whom they only knew from fairy tales after the crusades tore paganism from Danish settlements decades before.',
      'Then he spoke of The Wanderer: “A brittle man walks the hearth of this world. He searches for trust, to which he may lend his treasures.” Two villagers come to the front, curious at the sound of treasure. The cloaked man offers them his hands, and both hold the left and the right. The skies turn black as the ground rumbles, and a black fire plumes from the man.',
      'The two villagers that stepped forward are leeched by two raven-shaped figures that fly into their mouths at speeding pace. They fall to the ground as the fire emanates a dark substance that latches onto every villager. The weak, children and elderly, are consumed; the stronger begin to change. Enshrouded in a cloak of mist, the cloaked man whispers to one: “Thou is Thought,” and to the other: “Thou is Memory.”',
      'The remaining villagers awake as knowledge they could never imagine enters their minds. Power surges through each and every one, granting them the ability to speak in tongues from far away nations, their inferior life force replaced with a might of the elder days that makes them live longer than any human soul.',
    ],
  },
  {
    id: '1301',
    rune: 'ᚱ',
    label: '1301 - Onwards',
    title: 'The Nomadic Cult & Arrival at Site-416',
    paragraphs: [
      'The cult of The Wanderer travels across the globe, searching for members in hiding under their leaders Thought and Memory, their minds developing and modernising with the nature of time. For centuries they remain dormant, living in nomadic settlements dedicated to worshipping The Wanderer, a mimic of the Norse Æsir god Odin originating from an alternate dimension that has breached into this reality. The creature possesses hyper-intelligence and has endowed the cult members with such power.',
      'Thought and Memory are the two ravens of Odin, and the village members entrusted all those centuries ago remain, their knowledge unbound. Throughout the years they have changed their form and name to fit their needs, obtaining soldiers and researchers at the request of The Wanderer.',
      'Soon, strange happenings occur in the remote base of Site-416, a facility controlled by the SCP Foundation storing multiple anomalies. It seems The Wanderer is searching for an anomaly, and the research division, Mímisbrunnr, is the key to finding it. Meanwhile, Mjölnir consists of an elite squadron trusted with protection and carrying out operations enforced by Thought and Memory.',
      'They arrive on-site. The Wanderer has placed his pawns.',
    ],
  },
  {
    id: 'life',
    rune: 'ᛟ',
    label: 'Cult Life',
    title: 'Daily Life & Indoctrination',
    paragraphs: [
      'In the daily life of a Sons of The Allfather member, they pray and make offerings to the Æsir pantheon in the morning, after dinner, and at other times throughout the day. Some hunt, farm, or fish.',
      'Members are most often recruited from Norse pagans in a state of vulnerability seeking a community like them. The cult advertises camaraderie, inclusivity, belonging, and purpose to those facing ostracization or stigmatization. Upon joining, new recruits are showered with praise and affection to instill loyalty and reliance. All love within SoTA is conditional and manipulative, disguised as a welcoming familial religious community.',
      'New members are pressured to isolate themselves from loved ones to focus on the cult. Earned income is utilized to fund the organization, and long hours of labor are assigned without sufficient compensation. Weekly mandatory sermons are hosted where verses from the Poetic Edda are recited and interpreted, accompanied by rituals enforcing obedience. Any questioning of the Allfather is immediately shut down, and members who exhibit doubt are subjected to conditioning lessons.',
      'When an enemy of SoTA is captured, they are inducted into the Children of Loki division and put through reeducation: memory wiping, coercion, and isolation designed to instill belief that they are tainted and must repent through service and sacrifice. Though initially greeted with warmth for their first few weeks, affection quickly becomes transactional, and escape attempts are met with execution or strenuous labor.',
    ],
  },
  {
    id: 'verse',
    rune: 'ᚦ',
    label: 'Elder Verse',
    title: 'The Runic Cornerstone Poem',
    paragraphs: [],
  },
] as const;

const ELDER_VERSE_LINES = [
  'Vágarinn gekk um sléttu',
  'Utan níu ríki var Eilífð dreifð í veröld sársóknar',
  'Þar til hann fann dyrnar Samtenging heima var opnuð',
  'Með bókum þekkingar innan Og þaðan fann Allfaðir',
  'Veg til Miðgarðs þar Land frost og hagl',
  'Mætti einauga ferðamaðurinn Og er hann gekk í níu daga',
  'Og níu taldar nætur Nafninn kom',
  'Opinberun ljós Þeir biðu til myndarinnar',
  'Málmað í tréinu Og fljótt sá hann',
  'Mál forvitni Runur veittur',
  'Hver í guðlegri myndun Merking til merkingar',
  'Þekking í sannleika Og þannig notaði hann samtenginguna',
  'Til að finna land myndarinnar Og hann gekk inn í ríkissvæði hins falska',
  'Guðirnir fyrir honum Og því var hann mættur af illmennsku þrumunni',
  'Sem hamurinn var eyðilagður Þegar þeytingar malms úr skálum',
  'Með dauða Þórs Og fyrir þetta hafði hinn húðaði',
  'Dregið verðmæti Asur Þar gekk hann',
  'Ómerkt af herjum þeirra Hann stígur inn í salinn',
  'Fyrrverandi föður Hinn falski',
  'Hin afneitaði Allfaðir Sem Vágarinn steypti',
  'Spjót sitt af svarta eldi í Og heimurinn klofnaði í sundur',
  'Þar sem hugsun og minni endurlifðu Fjöðrir þeirra í ferð',
  'Af hans svarta ljómi Og þannig tók einaugað myndina',
  'Af hins falska guð Og yfirgaf dyrnar í Valhall',
  'Í eldfima enda Og því hafði hann aflað',
  'Traust trúnaðarmanna Lítið vissu þeir',
  'Um dauða þess sem þeir tilbaddu Því var hann Óðinn nú',
  'Og með þessari mynd myndi hann Vágarinn af krafti og gull',
  'Finna merkingu runes sem mynda heimana Það sem hann þarf',
  'Til að framkvæma sannar Ragnarök Því hann þarf ekki skipun fyrir vald',
  'Þar sem hann segir þjónum sínum Allfaðirinn stjórnar',
  'Fjarri en Loki illmennsku Óðinn leitar skipunar',
  'Ekki til að ráða sem guð En til að koma lokum dagsins.',
];

const ALLFATHERS_LAW = [
  {
    rune: 'ᚹ',
    title: 'Weregilds / Blood Debts',
    body: 'If a comrade is killed in combat, it is a top priority to avenge them. Known as a blood debt or man-price (Weregild in Norse), vengeance is fulfilled by eliminating the perpetrator or an ally of the perpetrator.',
  },
  {
    rune: 'ᚺ',
    title: 'Hölmgangs / Duels',
    body: 'Disputes may be settled via Hölmgangs, ritual duels attended by cult members. To promote to an officer of The Allfather within the combat division, suitable applicants must also settle their promotion through a Hölmgang.',
  },
  {
    rune: 'ᚷ',
    title: 'Guest’s Rite',
    body: 'Always greet guests with compassion and respect, especially allies of the cult.',
  },
  {
    rune: 'ᚨ',
    title: 'Agreements',
    body: 'Any and all agreements settled with allies of the faction are to be respected by all members, regardless of rank, unless broken or ended by the ally.',
  },
  {
    rune: 'ᚢ',
    title: 'Unfaithfulness',
    body: 'None shall speak against the Allfather or his attaches (the Vessel and the Vessel’s Advisor).',
  },
  {
    rune: 'ᛏ',
    title: 'Traitors',
    body: 'If you betray the Allfather’s way, you must be willing to pay the price in full.',
  },
  {
    rune: 'ᛟ',
    title: 'Oath & Trust',
    body: 'The Sons of The Allfather operate on truth. You must speak the truth the first time you are asked; broken oaths will be dealt with.',
  },
  {
    rune: 'ᚦ',
    title: 'No Theft Within the Clan',
    body: 'Stealing from fellow members is a grave dishonor.',
  },
];

export default function SotaPage() {
  const { flipTo } = usePageFlip();
  const [activeTab, setActiveTab] = useState<(typeof CHRONICLE_TABS)[number]['id']>('1288');

  useEffect(() => {
    document.title = 'The Sons of The Allfather · Site-416 Wiki';
    const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (link) link.href = '/images/sota-logo.png';
  }, []);

  const currentChapter = CHRONICLE_TABS.find((t) => t.id === activeTab) ?? CHRONICLE_TABS[0];

  return (
    <div className="min-h-screen bg-[#080706] text-[#ebe4d6] selection:bg-[#d97c2b]/35 selection:text-[#fff6e5]">
      {/* Standard Centered Floating Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          <button
            type="button"
            onClick={() => flipTo('/subfactions/sota')}
            className="flex items-center gap-2.5 justify-self-start text-left focus-visible:ring-2 focus-visible:ring-[#e89b48] focus-visible:outline-none"
          >
            <img
              src="/images/sota-logo.png"
              alt="The Sons of The Allfather emblem"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-contain"
            />
            <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
              The Sons of The Allfather
            </span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 rounded-full border border-white/15 bg-[#0c0a09]/80 px-5 py-2 text-xs font-medium text-white/80 shadow-xl backdrop-blur-xl sm:gap-5"
          >
            <DepartmentsDropdown />
            <SubfactionsMenu currentPath="/subfactions/sota" />
            <a
              href="#sota-chronicle"
              className="hidden transition-colors hover:text-white md:inline"
            >
              Chronicle
            </a>
            <a
              href="#sota-divisions"
              className="hidden transition-colors hover:text-white md:inline"
            >
              Divisions
            </a>
            <a
              href="#sota-law"
              className="hidden transition-colors hover:text-white lg:inline"
            >
              Allfather’s Law
            </a>
          </nav>

          <div className="hidden items-center gap-2 justify-self-end md:flex">
            <a
              href="https://discord.gg/sQpc2bJdrA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d97c2b]/40 bg-[#d97c2b]/15 px-3.5 py-1.5 text-xs font-medium text-[#f4c083] transition hover:border-[#e89b48]/70 hover:bg-[#d97c2b]/25 hover:text-white"
            >
              Discord
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <img
                src="/images/ec-official-seal.png"
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 object-contain"
              />
              Site-416
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Full-Bleed Torchlit Pine Woods Hero */}
        <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
          <img
            src="/images/sota-hero.jpg"
            alt="Misty northern pine forest lit by ritual torches leading to a carved runic gate"
            width={1975}
            height={956}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#080706]/70 via-[#080706]/35 to-[#080706]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,124,43,0.12)_0%,rgba(8,7,6,0.55)_75%)]"
          />

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-20 text-center">
            <img
              src="/images/sota-logo.png"
              alt="Sons of The Allfather knotwork seal"
              width={88}
              height={88}
              className="mb-6 h-20 w-20 rounded-full opacity-95 drop-shadow-[0_0_24px_rgba(217,124,43,0.4)] sm:h-24 sm:w-24"
            />

            <h1
              className="bg-gradient-to-b from-[#fff5e2] via-[#e7c48f] to-[#b96b27] bg-clip-text text-4xl font-bold tracking-[0.14em] text-transparent uppercase sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              The Sons of The Allfather
            </h1>

            <div className="mt-5 flex items-center gap-4 text-xs tracking-[0.45em] text-[#d97c2b]/80">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d97c2b]/60" />
              <span aria-hidden="true">ᚹ · ᛟ · ᛏ · ᚨ</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d97c2b]/60" />
            </div>

            <p
              className="mt-6 max-w-2xl text-xl italic text-[#e5d9c3]/90 sm:text-2xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <span className="line-through decoration-[#d97c2b]/80 decoration-1">
                To return the elder days, to return him as a GOD.
              </span>
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#sota-chronicle"
                style={{ clipPath: NOTCH_CLIP }}
                className="inline-flex items-center gap-2.5 bg-[#d97c2b] px-7 py-3 text-xs font-bold tracking-[0.18em] text-[#080706] uppercase transition hover:bg-[#ea9242] focus-visible:ring-2 focus-visible:ring-[#f4c083] focus-visible:outline-none"
              >
                Read the Chronicle
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/sQpc2bJdrA"
                target="_blank"
                rel="noreferrer"
                style={{ clipPath: NOTCH_CLIP }}
                className="group inline-flex bg-[#d97c2b]/60 p-[1px] transition hover:bg-[#ea9242]"
              >
                <span
                  style={{ clipPath: NOTCH_INNER_CLIP }}
                  className="inline-flex items-center gap-2 bg-[#16120e] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#f0d8b2] uppercase transition group-hover:bg-[#221a13] group-hover:text-white"
                >
                  Valhöll Bíðr
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Overview & Purpose */}
        <section id="sota-overview" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <h2
                  className="text-3xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase sm:text-4xl"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Servants of The Wanderer
                </h2>
                <div className="mt-3 h-px w-24 bg-gradient-to-r from-[#d97c2b] to-transparent" />
              </div>

              <div className="space-y-5 text-[15px] leading-relaxed text-[#cfc4b2]">
                <p>
                  <strong className="font-semibold text-[#f5ead6]">The Sons of The Allfather</strong>{' '}
                  are a hostile/neutral cult operating within Site-416, dedicated to the mysterious
                  entity known as <em className="text-[#f0c78b]">The Wanderer</em>: an
                  inter-dimensional creature that mimics the form and abilities of the Norse god
                  Odin, The Allfather. Rooted solely in Norse mythology, these cultists stop at
                  nothing to please their pagan lord.
                </p>
                <p>
                  Carrying out his wishes without refusal lest they suffer his wrath, the cult
                  gathers intelligence across Site-416 and conducts out-of-site experiments on both
                  contained anomalies and anomalous personnel. They are willing to take personnel
                  hostage or seize anomalies in search of the vessel The Wanderer requires to bring
                  forth an ancient ritual hailing from the Norse lands.
                </p>
              </div>

              <div className="border-t border-[#d97c2b]/20 pt-7">
                <h3
                  className="text-lg font-semibold tracking-[0.1em] text-[#e8b46d] uppercase"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  What We Offer
                </h3>
                <ul className="mt-4 divide-y divide-[#d97c2b]/15 text-sm text-[#d8cdbc]">
                  <li className="flex items-center gap-3 py-2.5">
                    <span className="text-[#d97c2b]" aria-hidden="true">
                      ᛟ
                    </span>
                    <span>
                      <strong className="text-[#f5ead6]">Lore-oriented</strong> roleplay
                    </span>
                  </li>
                  <li className="flex items-center gap-3 py-2.5">
                    <span className="text-[#d97c2b]" aria-hidden="true">
                      ᛟ
                    </span>
                    <span>
                      <strong className="text-[#f5ead6]">Interactive</strong> R&amp;D opportunities
                    </span>
                  </li>
                  <li className="flex items-center gap-3 py-2.5">
                    <span className="text-[#d97c2b]" aria-hidden="true">
                      ᛟ
                    </span>
                    <span>
                      <strong className="text-[#f5ead6]">High-stake</strong> missions
                    </span>
                  </li>
                  <li className="flex items-center gap-3 py-2.5">
                    <span className="text-[#d97c2b]" aria-hidden="true">
                      ᛟ
                    </span>
                    <span>
                      <strong className="text-[#f5ead6]">Exclusivity</strong> within Site-416
                    </span>
                  </li>
                  <li className="flex items-center gap-3 py-2.5">
                    <span className="text-[#d97c2b]" aria-hidden="true">
                      ᛟ
                    </span>
                    <span className="text-[#a89b87] line-through decoration-[#d97c2b]/80">
                      A chance to meet thy lord
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden border border-[#d97c2b]/25 bg-[#100d0a]">
                <img
                  src="/images/sota-valholl.jpg"
                  alt="Sons of The Allfather operatives in Site-416 with Valhöll Welcomes His Servants"
                  width={1509}
                  height={768}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-[#d97c2b]/20 bg-[#100d0a]">
                <img
                  src="/images/sota-leaders.jpg"
                  alt="Three masked Sons of The Allfather cult figures standing together"
                  width={706}
                  height={522}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Carved Runestone Chronicle & Elder Verse */}
        <section
          id="sota-chronicle"
          className="border-y border-[#d97c2b]/20 bg-[#0c0a08] py-24"
        >
          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  className="text-3xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase sm:text-4xl"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  The Chronicle of The Wanderer
                </h2>
                <div className="mt-3 h-px w-24 bg-gradient-to-r from-[#d97c2b] to-transparent" />
              </div>
              <span className="text-xs tracking-[0.12em] text-[#9b8e7b] uppercase">
                Lore written by Batcat
              </span>
            </div>

            {/* Carved Notched Stone Tabs */}
            <div
              role="tablist"
              aria-label="Chronicle chapters"
              className="mt-10 flex flex-wrap gap-2.5"
            >
              {CHRONICLE_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    style={{ clipPath: NOTCH_CLIP }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition focus-visible:ring-2 focus-visible:ring-[#e89b48] focus-visible:outline-none ${
                      isActive
                        ? 'bg-[#d97c2b] text-[#080706]'
                        : 'bg-[#17130f] text-[#cbbca6] hover:bg-[#231c15] hover:text-white'
                    }`}
                  >
                    <span aria-hidden="true" className="text-sm leading-none">
                      {tab.rune}
                    </span>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Chapter Content */}
            <div className="mt-10 border-l-2 border-[#d97c2b]/60 pl-6 sm:pl-10">
              <h3
                className="text-2xl font-semibold tracking-[0.05em] text-[#f5ead6] sm:text-3xl"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                {currentChapter.title}
              </h3>

              {currentChapter.id === 'verse' ? (
                <div className="mt-6 space-y-2 border-t border-[#d97c2b]/20 pt-6">
                  {ELDER_VERSE_LINES.map((line, i) => (
                    <p
                      key={i}
                      className="text-lg leading-relaxed italic text-[#e7dbc6] sm:text-xl"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ) : (
                <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-[#d4c8b6]">
                  {currentChapter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Divisions */}
        <section id="sota-divisions" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <div>
            <h2
              className="text-3xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase sm:text-4xl"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Divisions of the Cult
            </h2>
            <div className="mt-3 h-px w-24 bg-gradient-to-r from-[#d97c2b] to-transparent" />
          </div>

          <div className="mt-12 divide-y divide-[#d97c2b]/20">
            {/* Mímisbrunnr & Mjölnir side by side */}
            <div className="grid gap-10 pb-14 md:grid-cols-2">
              <div className="border-l-2 border-[#d97c2b]/60 pl-6">
                <h3
                  className="text-2xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Mímisbrunnr
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#d97c2b] uppercase">
                  Research Division
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#cfc4b2]">
                  Named after the well of the wise god, Mímisbrunnr researches both personnel and
                  anomalies to find a secure vessel needed for The Wanderer’s ritual. They carry
                  out experiments changing the affinity of mind and body, striving to forge the
                  perfect vessel no matter the cost, even at humanity’s expense.
                </p>
              </div>

              <div className="border-l-2 border-[#d97c2b]/60 pl-6">
                <h3
                  className="text-2xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Mjölnir
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#d97c2b] uppercase">
                  Combat Division
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#cfc4b2]">
                  Named after Thor’s hammer, Mjölnir is the heavy enforcement crew of the cult.
                  Operating without mercy or disdain to fulfill the bidding of their lord under
                  Thought and Memory, they execute hostage missions, secure anomalous assets, and
                  protect Mímisbrunnr from external infiltration and interference.
                </p>
              </div>
            </div>

            {/* Children of Loki (Staggered with sota-col.jpg & sota-bjorn.jpg) */}
            <div className="py-14">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <h3
                      className="text-2xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase sm:text-3xl"
                      style={{ fontFamily: "'Cinzel', serif" }}
                    >
                      Children of Loki
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#d97c2b] uppercase">
                      Captured &amp; Reeducated Subdivision
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#cfc4b2]">
                    The Children of Loki are captured and corrupted enemies of the cult who now bear
                    the mark of Odin. Taken for their skills, they carry the burden of the shameful
                    name of Loki’s kin. Their high command is named after Loki’s three disastrous
                    offspring, each leading a dedicated unit within the subdivision:
                  </p>

                  <div className="divide-y divide-[#d97c2b]/15 border-t border-[#d97c2b]/20">
                    <div className="py-4">
                      <h4
                        className="text-base font-semibold tracking-[0.06em] text-[#f4c083] uppercase"
                        style={{ fontFamily: "'Cinzel', serif" }}
                      >
                        Fenrir (Björn)
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#cfc4b2]">
                        The largest force, focused on assault and capture missions such as raids,
                        anomaly obtainment, and heavy conflict against hostile parties.
                      </p>
                    </div>
                    <div className="py-4">
                      <h4
                        className="text-base font-semibold tracking-[0.06em] text-[#f4c083] uppercase"
                        style={{ fontFamily: "'Cinzel', serif" }}
                      >
                        Hel (Leíðr)
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#cfc4b2]">
                        The smallest force, focused on behind-the-scenes management and leadership
                        of the entire subdivision. They serve as secondary medics and covert
                        operatives while delegating tasks across the other units.
                      </p>
                    </div>
                    <div className="py-4">
                      <h4
                        className="text-base font-semibold tracking-[0.06em] text-[#f4c083] uppercase"
                        style={{ fontFamily: "'Cinzel', serif" }}
                      >
                        Jörmungandr (Ragnar)
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#cfc4b2]">
                        The protection and defensive unit, focused on stronghold defense,
                        withdrawal during attacks, and safeguarding high-ranking SoTA members.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-6">
                  <div className="overflow-hidden border border-[#d97c2b]/25 bg-[#100d0a]">
                    <img
                      src="/images/sota-bjorn.jpg"
                      alt="Björn of Fenrir division in runic heavy armor"
                      width={1000}
                      height={800}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden border border-[#d97c2b]/20 bg-[#100d0a]">
                    <img
                      src="/images/sota-col.jpg"
                      alt="Children of Loki and Dragonbane operatives lined up inside Site-416"
                      width={1259}
                      height={470}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Dragonbane */}
            <div className="pt-14">
              <div className="max-w-3xl border-l-2 border-[#d97c2b]/60 pl-6">
                <h3
                  className="text-2xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Dragonbane
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#d97c2b] uppercase">
                  Military Police
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#cfc4b2]">
                  Dragonbane is the military police division of The Sons of The Allfather, tasked
                  with enforcing Allfather’s Law, internal discipline, and order within the cult.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Allfather's Law */}
        <section
          id="sota-law"
          className="border-t border-[#d97c2b]/20 bg-[#0c0a08] py-24"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div>
              <h2
                className="text-3xl font-semibold tracking-[0.06em] text-[#f5ead6] uppercase sm:text-4xl"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Allfather’s Law
              </h2>
              <div className="mt-3 h-px w-24 bg-gradient-to-r from-[#d97c2b] to-transparent" />
              <p className="mt-4 max-w-2xl text-sm text-[#b3a692]">
                The Code of Conduct governing all members of The Sons of The Allfather.
              </p>
            </div>

            <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {ALLFATHERS_LAW.map((law) => (
                <div
                  key={law.title}
                  className="border-t border-[#d97c2b]/20 pt-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className="text-lg text-[#d97c2b]"
                      aria-hidden="true"
                    >
                      {law.rune}
                    </span>
                    <h3
                      className="text-lg font-semibold tracking-[0.05em] text-[#f5ead6] uppercase"
                      style={{ fontFamily: "'Cinzel', serif" }}
                    >
                      {law.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#c9bda9]">
                    {law.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to Join Footer */}
        <section
          id="sota-join"
          className="border-t border-[#d97c2b]/25 bg-[#080706] py-24"
        >
          <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
            <img
              src="/images/sota-logo.png"
              alt="Sons of The Allfather seal"
              width={64}
              height={64}
              className="mx-auto mb-6 h-16 w-16 rounded-full opacity-90"
            />
            <h2
              className="text-3xl font-semibold tracking-[0.12em] text-[#f5ead6] uppercase sm:text-5xl"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Valhöll Bíðr
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#c9bda9]">
              Entry into The Sons of The Allfather requires applicants to be 13+ with prior combat
              or roleplay experience. Full recruitment details are handled inside the official
              communications server.
            </p>

            <div className="mt-9 flex justify-center">
              <a
                href="https://discord.gg/sQpc2bJdrA"
                target="_blank"
                rel="noreferrer"
                style={{ clipPath: NOTCH_CLIP }}
                className="inline-flex items-center gap-2.5 bg-[#d97c2b] px-8 py-3.5 text-xs font-bold tracking-[0.18em] text-[#080706] uppercase transition hover:bg-[#ea9242] focus-visible:ring-2 focus-visible:ring-[#f4c083] focus-visible:outline-none"
              >
                Join Sons of The Allfather Discord
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
