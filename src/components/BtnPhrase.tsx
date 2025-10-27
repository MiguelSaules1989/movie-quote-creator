import type { Phrase as PhraseType } from '../App';
import getRandomNumber from '../utils/getRandomNumber';
import quotes from '../data/phrases.json';

interface BtnPhraseProps {
	setPhraseSelected: React.Dispatch<React.SetStateAction<PhraseType>>;
}
const BtnPhrase = ({ setPhraseSelected }: BtnPhraseProps) => {
	const changePhrase = (): void => {
		const indexRandomQuote = getRandomNumber(quotes.length);
		const phraseRandomQuote = quotes[indexRandomQuote];

		setPhraseSelected(phraseRandomQuote);
	};
	return (
		<button
			onClick={changePhrase}
			className="absolute bottom-20 cursor-pointer px-6 py-2 bg-violet-600 text-white font-medium rounded-xl mt-6 hover:bg-violet-500 transition"
		>
			Get Movie Quote
		</button>
	);
};
export default BtnPhrase;
