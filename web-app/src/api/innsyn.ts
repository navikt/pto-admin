import { parseHttpError } from './index';

export interface Fil {
	blob: Blob;
	filnavn: string;
}

function filnavnFraHeader(contentDisposition: string | null): string | undefined {
	const match = contentDisposition?.match(/filename="?([^";]+)"?/);
	return match?.[1];
}

export async function hentInnsynsfilAoKontor(ident: string): Promise<Fil> {
	const response = await fetch('/api/innsyn/aokontor', {
		method: 'POST',
		credentials: 'include',
		headers: {
			'Nav-Consumer-Id': 'poao-admin',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ ident })
	});
	if (!response.ok) {
		throw await parseHttpError(response);
	}
	return {
		blob: await response.blob(),
		filnavn: filnavnFraHeader(response.headers.get('content-disposition')) ?? 'innsyn-ao-kontor.xlsx'
	};
}

export interface InnsynRequestMedPeriode {
	fnr: string;
	fraDato: string | null;
	tilDato: string | null;
}

export async function hentInnsynsfilVeilarboppfolging(
	fnr: string,
	fraDato: string | null,
	tilDato: string | null
): Promise<Fil> {
	const request: InnsynRequestMedPeriode = { fnr, fraDato, tilDato };
	const response = await fetch('/api/innsyn/veilarboppfolging', {
		method: 'POST',
		credentials: 'include',
		headers: {
			'Nav-Consumer-Id': 'poao-admin',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(request)
	});
	if (!response.ok) {
		throw await parseHttpError(response);
	}
	return {
		blob: await response.blob(),
		filnavn: filnavnFraHeader(response.headers.get('content-disposition')) ?? 'innsyn-veilarboppfolging.xlsx'
	};
}

export async function hentInnsynsfilVeilarbdialog(
	fnr: string,
	fraDato: string | null,
	tilDato: string | null
): Promise<Fil> {
	const request: InnsynRequestMedPeriode = { fnr, fraDato, tilDato };
	const response = await fetch('/api/innsyn/veilarbdialog', {
		method: 'POST',
		credentials: 'include',
		headers: {
			'Nav-Consumer-Id': 'poao-admin',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(request)
	});
	if (!response.ok) {
		throw await parseHttpError(response);
	}
	return {
		blob: await response.blob(),
		filnavn: filnavnFraHeader(response.headers.get('content-disposition')) ?? 'innsyn-veilarbdialog.xlsx'
	};
}

export async function hentInnsynsfilVeilarbaktivitet(
	fnr: string,
	fraDato: string | null,
	tilDato: string | null
): Promise<Fil> {
	const request: InnsynRequestMedPeriode = { fnr, fraDato, tilDato };
	const response = await fetch('/api/innsyn/veilarbaktivitet', {
		method: 'POST',
		credentials: 'include',
		headers: {
			'Nav-Consumer-Id': 'poao-admin',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(request)
	});
	if (!response.ok) {
		throw await parseHttpError(response);
	}
	return {
		blob: await response.blob(),
		filnavn: filnavnFraHeader(response.headers.get('content-disposition')) ?? 'innsyn-veilarbaktivitet.xlsx'
	};
}

export function lastNedFil({ blob, filnavn }: Fil) {
	const url = URL.createObjectURL(blob);
	const lenke = document.createElement('a');
	lenke.href = url;
	lenke.download = filnavn;
	document.body.appendChild(lenke);
	lenke.click();
	lenke.remove();
	URL.revokeObjectURL(url);
}
