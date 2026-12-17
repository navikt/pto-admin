package no.nav.pto_admin.config

import org.springframework.boot.context.properties.ConfigurationProperties

@ConfigurationProperties(prefix = "app.env")
data class EnvironmentProperties (
    var allowedAdminUsers: String = "",
    var poaoTilgangUrl: String = "",
    var poaoTilgangScope: String = "",
    var naisAadDiscoveryUrl: String = "",
    var naisAadClientId: String = "",
    var aoKontorUrl: String = "",
    var aoKontorScope: String = "",
    var veilarboppfolgingUrl: String = "",
    var veilarbdialogUrl: String = "",
    var veilarbaktivitetUrl: String = "",
    var poaoAdminGruppeId: String = "",
    var innsynGruppeId: String = "",
)
