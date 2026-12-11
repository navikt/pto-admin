import React from 'react';
import {BodyLong, Heading} from '@navikt/ds-react';
import {
	hentInnsynsfilAoKontor,
	hentInnsynsfilVeilarbaktivitet, hentInnsynsfilVeilarbdialog, hentInnsynsfilVeilarboppfolging
} from '../../api/innsyn';
import { InnsynCard } from './InnsynCard';
import { InnsynCardMedPeriode } from './InnsynCardMedPeriode';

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
				<InnsynCardMedPeriode
					tittel="Veilarboppfølging"
					beskrivelse="Last ned innsynsdata fra veilarboppfølging."
					hentFil={hentInnsynsfilVeilarboppfolging}
				/>
				<InnsynCardMedPeriode
					tittel="Veilarbdialog"
					beskrivelse="Last ned innsynsdata fra veilarbdialog."
					hentFil={hentInnsynsfilVeilarbdialog}
				/>
				<InnsynCardMedPeriode
					tittel="Veilarbaktivitet"
					beskrivelse="Last ned innsynsdata fra veilarbaktivitet."
					hentFil={hentInnsynsfilVeilarbaktivitet}
				/>
			</div>
		</div>
	);
}
