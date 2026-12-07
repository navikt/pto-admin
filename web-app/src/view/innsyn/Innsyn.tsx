import React from 'react';
import {BodyLong, Heading} from '@navikt/ds-react';
import { hentInnsynsfilAoKontor } from '../../api/innsyn';
import { InnsynCard } from './InnsynCard';

export function Innsyn() {
	return (
		<div className="p-4 space-y-4">
			<Heading size="medium" level="2">
				Innsyn
			</Heading>
			<BodyLong>Hent innsynsdata for en person som Excel-fil.</BodyLong>
			<div className="flex flex-row flex-wrap gap-4">
				<InnsynCard
					tittel="AO-oppfølgingskontor"
					beskrivelse="Last ned innsynsdata fra ao-oppfolgingskontor."
					hentFil={hentInnsynsfilAoKontor}
				/>
			</div>
		</div>
	);
}
