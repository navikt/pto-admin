import React, { useState } from 'react';
import {BodyLong, Button, LocalAlert, TextField} from '@navikt/ds-react';
import { DownloadIcon } from '@navikt/aksel-icons';
import { Card } from '../../component/card/card';
import { Fil, lastNedFil } from '../../api/innsyn';

interface InnsynCardProps {
	tittel: string;
	beskrivelse: string;
	hentFil: (ident: string) => Promise<Fil>;
}

export function InnsynCard({ tittel, beskrivelse, hentFil }: InnsynCardProps) {
	const [ident, setIdent] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [feilmelding, setFeilmelding] = useState<string | null>(null);

	const hentInnsyn = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setFeilmelding(null);
		setIsLoading(true);
		try {
			lastNedFil(await hentFil(ident.trim()));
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
				<TextField
					label="Fnr / Dnr / NPID / AktørId"
					value={ident}
					onChange={e => setIdent(e.target.value)}
					autoComplete="off"
				/>
				<Button icon={<DownloadIcon aria-hidden />} loading={isLoading} disabled={!ident.trim()}>
					Last ned innsynsdata
				</Button>
			</form>
			{feilmelding && <LocalAlert status="error">{feilmelding}</LocalAlert>}
		</Card>
	);
}
