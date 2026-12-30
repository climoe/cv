import { JSX, use } from 'react';
import { LanguageContext } from '@/lib/context/language-context';

export default function Consent({forCompany} : { forCompany: string}): JSX.Element {
	const context = use(LanguageContext);
	const consent = context?.value === 'en' ?
		`I consent to the processing by ${forCompany} my personal data included in my CV for the purposes of the recruitment process.`:
		`Wyrażam zgodę na przetwarzanie przez ${forCompany} moich danych osobowych zawartych w CV na potrzeby procesu rekrutacji.`;
	return (
		<section className={'flex content-center justify-center m-[1.5rem_1.5rem] text-[1.5rem] italic text-center text-grey'}>
			<span>
				{consent}
			</span>
		</section>
	);
}
