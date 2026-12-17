import React from 'react';
import { useViewStore, ViewType } from '../store/view-store';
import { Hovedside } from '../view/hovedside/hovedside';
import { RepubliseringKafka } from '../view/republisering-kafka/republisering-kafka';
import { Veilarbportefolje } from '../view/veilarbportefolje/veilarbportefolje';
import { TeamDabOppfolgingView } from '../view/teamDab/TeamDabOppfolgingView';
import { Vedtaksstotte } from '../view/vedtaksstotte/vedtaksstotte';
import {Innsyn} from "../view/innsyn/Innsyn";
import { useAppStore } from '../store/app-store';

export function ViewController() {
	const { view } = useViewStore();
	const { loggedInUser } = useAppStore();

	if (!loggedInUser?.harFullTilgang) {
		return <Innsyn />;
	}

	switch (view) {
		case ViewType.VEDTAKSSTOTTE:
			return <Vedtaksstotte />;
		case ViewType.REPUBLISERING_KAFKA:
			return <RepubliseringKafka />;
		case ViewType.HOVEDSIDE:
			return <Hovedside />;
		case ViewType.VEILARBPORTEFOLJE:
			return <Veilarbportefolje />;
		case ViewType.TEAM_DAB:
			return <TeamDabOppfolgingView />;
		case ViewType.INNSYN:
			return <Innsyn />;
		default:
			return <Hovedside />;
	}
}
