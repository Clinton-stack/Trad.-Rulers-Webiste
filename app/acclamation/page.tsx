import { LegacyLayout } from "../../components/LegacyLayout";
const quotes = [
  ["Late President Umaru Musa Yar'Adua", "The holding of this summit at this time is a clear testimony to your constancy, your abiding faith in Nigeria, and your patriotic resolve to be effective partners in our journey of national regeneration. (2008)"],
  ["DG NOA, Dr Garba Abari", "I will like to commend the organizers of this great gathering for this initiative as I urge us all to participate and be active and as well contribute generously to the discourse. (2016)"],
  ["Dr Chukwuemeka Ezeife, Former Governor of Anambra State", "I commend and congratulate everybody who has responded to this call for the development of Nigeria."],
  ["Former FCT Minister Aliyu Modibbo Umar, PHD", "It is our hope that this summit shall come up with ideas that would meaningfully reposition and strengthen the third-tier of government in the country for optimal service delivery."],
  ["Late H.R.H. Bello Asuku Ibrahim, Phd", "The National Development Summit of Traditional Rulers is a forum of giants. It is an avenue to collaborate with colleagues nation-wide in the task of nation building."]
];
export default function Acclamation(){return <LegacyLayout active="ACCLAMATION"><section className="legacy-page"><h2>ACCLAMATION</h2><div className="quote-grid">{quotes.map(([name, quote])=><article key={name}><div className="portrait-placeholder">PHOTO</div><p><b>- {name}</b> <em>— “{quote}”</em></p></article>)}</div></section></LegacyLayout>}
