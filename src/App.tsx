import { useState } from 'react';
import getRandomNumber from './utils/getRandomNumber';
import quotes from './data/phrases.json';
import Phrase from './components/Phrase';
import BtnPhrase from './components/BtnPhrase';
export interface Phrase {
	phrase: string;
	author?: string;
	image?: string;
}
function App() {
	const indexRandomQuotes = getRandomNumber(quotes.length);
	const [phraseSelected, setPhraseSelected] = useState<Phrase>(
		quotes[indexRandomQuotes],
	);
	const objStyles = {
		backgroundImage: `url(${phraseSelected.image})`,
	};

	return (
		<main
			style={objStyles}
			className="relative min-h-screen flex flex-col items-center justify-center bg-slate-800 px-4 bg-center bg-no-repeat bg-cover"
		>
			<h1 className="stroke absolute top-20 text-3xl uppercase font-bold text-center text-white drop-shadow-lg">
				Movie Quote Creator
			</h1>
			<Phrase phraseSelected={phraseSelected} />
			<BtnPhrase setPhraseSelected={setPhraseSelected} />
		</main>
	);
}
export default App;
