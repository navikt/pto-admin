import React, { useState } from 'react';
import { BodyLong, Button, DatePicker, HStack, LocalAlert, TextField, useRangeDatepicker } from '@navikt/ds-react';
import { DownloadIcon } from '@navikt/aksel-icons';
import { Card } from '../../component/card/card';
import { Fil, lastNedFil } from '../../api/innsyn';

interface InnsynCardMedPeriodeProps {
	tittel: string;
	beskrivelse: string;
	hentFil: (fnr: string, fraDato: string | null, tilDato: string | null) => Promise<Fil>;
}

function tilIsoDato(dato: Date | undefined): string | null {
	if (!dato) return null;
	const mnd = String(dato.getMonth() + 1).padStart(2, '0');
	const dag = String(dato.getDate()).padStart(2, '0');
	return `${dato.getFullYear()}-${mnd}-${dag}`;
}

export function InnsynCardMedPeriode({ tittel, beskrivelse, hentFil }: InnsynCardMedPeriodeProps) {
	const [fnr, setFnr] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [feilmelding, setFeilmelding] = useState<string | null>(null);
	const { datepickerProps, fromInputProps, toInputProps, selectedRange } = useRangeDatepicker();

	const hentInnsyn = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setFeilmelding(null);
		setIsLoading(true);
		try {
			lastNedFil(await hentFil(fnr.trim(), tilIsoDato(selectedRange?.from), tilIsoDato(selectedRange?.to)));
		} catch (error) {
			setFeilmelding(error instanceof Error ? error.message : 'Klarte ikke å hente innsynsdata');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Card title={tittel} className="small-card" innholdClassName="space-y-4">
			<BodyLong>{beskrivelse}</BodyLong>
			<form className="space-y-4" onSubmit={hentInnsyn}>
				<TextField label="Fnr / Dnr" value={fnr} onChange={e => setFnr(e.target.value)} autoComplete="off" />
				<DatePicker {...datepickerProps}>
					<HStack gap="space-16" wrap>
						<DatePicker.Input {...fromInputProps} label="Fra dato (valgfri)" />
						<DatePicker.Input {...toInputProps} label="Til dato (valgfri)" />
					</HStack>
				</DatePicker>
				<Button icon={<DownloadIcon aria-hidden />} loading={isLoading} disabled={!fnr.trim()}>
					Last ned innsynsdata
				</Button>
			</form>
			{feilmelding && <LocalAlert status="error">{feilmelding}</LocalAlert>}
		</Card>
	);
}
